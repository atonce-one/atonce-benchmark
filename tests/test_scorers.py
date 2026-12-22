import inspect
from dataclasses import replace
from pathlib import Path
from types import SimpleNamespace

import pytest

from benchmark.catalog import DesignSystem, asset_key
from benchmark.markup import parse_screen
from benchmark.scorers import SCORERS, Score, Scorer, compile_rate
from benchmark.scorers.asset_correctness import AssetCorrectnessScorer
from benchmark.scorers.compile_rate import CompileRateScorer, compile_score
from benchmark.scorers.component_reuse import ComponentReuseScorer
from benchmark.scorers.custom_components import CustomComponentsScorer
from benchmark.scorers.design_tokens import DesignTokensScorer
from benchmark.scorers.import_resolution import ImportResolutionScorer
from benchmark.scorers.judge import Judge
from benchmark.scorers.page_contract import PageContractScorer
from benchmark.screen import Screen, ScreenParser
from tests.test_screen import ARTBOARD


def test_imports_count_the_ones_the_design_system_resolves(good: Screen, bad: Screen, ds: DesignSystem):
    assert ImportResolutionScorer().score_screen(good, ds).value == 1.0
    score = ImportResolutionScorer().score_screen(bad, ds)
    assert score.value == 0.5
    assert score.details == [
        "L2: Missing is not a component of the design system",
        "L4: clsx is outside the design system",
    ]


def test_reuse_is_the_share_of_design_system_instances(good: Screen, bad: Screen, ds: DesignSystem):
    assert ComponentReuseScorer().score_screen(good, ds).value == 1.0
    score = ComponentReuseScorer().score_screen(bad, ds)
    assert score.value == 0.2
    assert score.details == ["custom component: 1", "design system: 1", "raw html: 2", "unknown: 1"]


def test_the_page_contract_wants_a_fragment_of_sections_with_one_named_export(
    good: Screen, bad: Screen, ds: DesignSystem
):
    assert PageContractScorer().score_screen(good, ds).value == 1.0
    score = PageContractScorer().score_screen(bad, ds)
    assert score.value == 0.0
    assert score.details[0] == "the page returns <div> instead of a flat fragment"
    assert "<Button> is a direct child of the page but is not a section" in score.details
    assert score.details[-1].startswith("inline style on 1 element(s)")


def test_tokens_are_the_classes_the_compiled_css_knows(good: Screen, bad: Screen, ds: DesignSystem):
    assert DesignTokensScorer().score_screen(good, ds).value is None
    score = DesignTokensScorer().score_screen(bad, ds)
    assert score.value == 0.75
    assert score.details == ["not in the compiled design system CSS: p-[13px]"]


def test_assets_must_come_from_the_asset_manager(good: Screen, bad: Screen, ds: DesignSystem):
    assert AssetCorrectnessScorer().score_screen(good, ds).value == 1.0
    score = AssetCorrectnessScorer().score_screen(bad, ds)
    assert score.value == 0.0
    assert score.details == ["not a design system asset: https://example.com/a.png"]


def test_an_asset_path_matches_encoded_or_raw():
    listed = asset_key("/asset-manager/ivi/ios/files/Rich%20Titles/%D0%B9.jpg")
    assert listed == asset_key("/api/v0/base/ivi-ios/asset-content/ivi/ios/files/Rich Titles/\u0438\u0306.jpg?w=2")


def test_an_asset_is_a_file_of_the_design_system_by_path_or_by_content(assets_screen: Screen, ds: DesignSystem):
    score = AssetCorrectnessScorer().score_screen(assets_screen, ds)
    assert score.value == 5 / 10
    assert score.details == [
        "not a design system asset: ./assets/own.jpg",
        "built at run time, so it cannot be looked up: /asset-manager/ivi/ios/files/flags/flag_${}.svg",
        "not in the design system's asset list: /asset-manager/ivi/ios/files/x.jpg",
        "not a design system asset: https://example.com/b.png",
        "not found: posters/missing.jpg",
    ]
    unlisted = replace(ds, asset_keys=None)
    assert AssetCorrectnessScorer().score_screen(assets_screen, unlisted).value == 7 / 10


def test_a_custom_component_without_exported_source_is_not_applicable(good: Screen, bad: Screen, ds: DesignSystem):
    assert CustomComponentsScorer().score_screen(good, ds).value == 1.0
    score = CustomComponentsScorer().score_screen(bad, ds)
    assert score.value is None
    assert score.details == ["Card: source was not exported, so it cannot be judged"]


def test_a_screen_failing_only_on_an_unexported_custom_component_is_not_applicable():
    missing = "L3:22 TS2307: Cannot find module './components/Card' or its corresponding type declarations."
    other = "L2:25 TS2307: Cannot find module '@ds/components/Missing' or its corresponding type declarations."
    unexported = frozenset({"./components/Card"})
    assert compile_score([], unexported).value == 1.0
    assert compile_score([missing], unexported).value is None
    assert compile_score([missing, other], unexported).value == 0.0
    assert compile_score([missing, other], unexported).details == [other]
    assert compile_score([missing]).value == 0.0


def test_relative_imports_resolve_against_the_design_system_root(root_screen: Screen, ds: DesignSystem):
    assert ImportResolutionScorer().score_screen(root_screen, ds).value == 1.0
    assert ComponentReuseScorer().score_screen(root_screen, ds).details == ["design system: 3"]


def test_an_alias_resolves_by_its_components_suffix(aliased: Screen, ds: DesignSystem):
    assert ImportResolutionScorer().score_screen(aliased, ds).value == 1.0
    assert ComponentReuseScorer().score_screen(aliased, ds).details == ["design system: 1"]


def test_a_byte_identical_copy_of_a_component_is_the_design_system(copied: Screen, ds: DesignSystem):
    assert ImportResolutionScorer().score_screen(copied, ds).value == 1.0
    assert ComponentReuseScorer().score_screen(copied, ds).details == ["custom component: 1", "design system: 2"]
    assert CustomComponentsScorer().score_screen(copied, ds) == Score(1.0, [])


def test_compiles_runs_the_real_type_check_once_for_all_screens(
    good: Screen, bad: Screen, root_screen: Screen, aliased: Screen, copied: Screen, ds: DesignSystem
):
    scores = CompileRateScorer().score([good, bad, root_screen, aliased, copied], ds)
    assert scores[good.path].value == 1.0
    assert scores[bad.path].value == 0.0
    assert any("TS2307" in line for line in scores[bad.path].details)
    assert [scores[screen.path] for screen in (root_screen, aliased, copied)] == [Score(1.0)] * 3


def test_compile_rate_refuses_to_run_without_the_compiler(
    good: Screen, ds: DesignSystem, monkeypatch: pytest.MonkeyPatch
):
    monkeypatch.setattr(compile_rate, "TSC_PATH", ds.root / "no-tsc.js")
    with pytest.raises(ValueError, match="npm ci"):
        CompileRateScorer().score([good], ds)


def _file_not_found(root: object) -> str:
    return "error TS6053: File 'screens/1/c.tsx' not found."


def test_a_compiler_error_without_a_file_stops_the_run(good: Screen, ds: DesignSystem, monkeypatch: pytest.MonkeyPatch):
    monkeypatch.setattr(compile_rate, "_run_tsc", _file_not_found)
    with pytest.raises(ValueError, match="could not check the screens: error TS6053"):
        CompileRateScorer().score([good], ds)


def _concrete_scorers(base: type) -> list[type]:
    found: list[type] = []
    for sub in base.__subclasses__():
        if not inspect.isabstract(sub):
            found.append(sub)
        found.extend(_concrete_scorers(sub))
    return found


def test_every_scorer_is_registered_once_under_its_module_name():
    registered = [type(scorer) for scorer in SCORERS]
    assert sorted(cls.__name__ for cls in _concrete_scorers(Scorer)) == sorted(
        cls.__name__ for cls in [*registered, Judge]
    )
    assert len({cls.name for cls in registered}) == len(registered)
    for cls in registered:
        assert cls.name == cls.__module__.rsplit(".", 1)[-1]


OWN_FLOW = {
    "aliased.tsx": "import { Promo } from '@/components/Promo';\n\nexport function Aliased() {\n"
    "    return (\n        <>\n            <Promo />\n        </>\n    );\n}\n",
    "direct.tsx": "import { Broken } from './components/Broken';\n\nexport function Direct() {\n"
    "    return (\n        <>\n            <Broken />\n        </>\n    );\n}\n",
    "nested.tsx": "import { Outer } from './components/Outer';\n\nexport function Nested() {\n"
    "    return (\n        <>\n            <Outer />\n        </>\n    );\n}\n",
    "components/Promo.tsx": "import { Button } from '@/components/Button';\nimport { Plain } from '@/components/Plain';\n"
    'export const Promo = () => <div><Button label="x" /><Plain /></div>;\n',
    "components/Plain.tsx": "export const Plain = () => <p>plain</p>;\n",
    "components/Broken.tsx": "export const Broken = () => {\n    const count: number = 'three';\n"
    "    return <p>{count}</p>;\n};\n",
    "components/Outer.tsx": "import { Broken } from './Broken';\nexport const Outer = () => <Broken />;\n",
}


@pytest.fixture
def own_flow(tmp_path: Path) -> dict[str, Screen]:
    trial = tmp_path / "(runs)" / "flow" / "1"
    for name, source in OWN_FLOW.items():
        (trial / name).parent.mkdir(parents=True, exist_ok=True)
        (trial / name).write_text(source)
    return {name: ScreenParser().parse(trial / name) for name in OWN_FLOW if "/" not in name}


def test_a_trials_own_component_may_be_imported_through_an_alias(own_flow: dict[str, Screen], ds: DesignSystem):
    aliased = own_flow["aliased.tsx"]
    assert ImportResolutionScorer().score_screen(aliased, ds).value == 1.0
    assert ComponentReuseScorer().score_screen(aliased, ds).details == ["custom component: 1"]
    assert CustomComponentsScorer().score_screen(aliased, ds) == Score(1.0, [])
    assert PageContractScorer().score_screen(aliased, ds).value == 1.0


def test_a_screen_fails_with_the_own_components_it_pulls_in(own_flow: dict[str, Screen], ds: DesignSystem):
    scores = CompileRateScorer().score(list(own_flow.values()), ds)
    aliased, direct, nested = (scores[own_flow[name].path] for name in ("aliased.tsx", "direct.tsx", "nested.tsx"))
    assert aliased == Score(1.0)
    assert direct.value == nested.value == 0.0
    assert direct.details == nested.details
    assert direct.details[0].startswith("components/Broken.tsx L2:11 TS2322")


def test_a_broken_own_component_behind_an_index_file_still_fails_the_screen(tmp_path: Path, ds: DesignSystem):
    trial = tmp_path / "flow" / "1"
    (trial / "components").mkdir(parents=True)
    (trial / "hero.png").write_bytes(b"\x89PNG\xff\xfe")
    (trial / "components" / "index.ts").write_text("export * from './Tile';\n")
    (trial / "components" / "Tile.tsx").write_text(
        "export const Tile = () => {\n    const n: number = 'x';\n    return <p>{n}</p>;\n};\n"
    )
    (trial / "barrel.tsx").write_text(
        "import hero from './hero.png';\nimport { Tile } from './components';\n\n"
        "export function Barrel() {\n    return (\n        <>\n            <Tile />\n            <img src={hero} />\n        </>\n    );\n}\n"
    )
    screen = ScreenParser().parse(trial / "barrel.tsx")
    score = CompileRateScorer().score([screen], ds)[screen.path]
    assert score.value == 0.0
    assert score.details == ["components/Tile.tsx L2:11 TS2322: Type 'string' is not assignable to type 'number'."]


def test_a_changed_copy_of_a_design_system_component_is_the_trials_own(tmp_path: Path, ds: DesignSystem):
    trial = tmp_path / "flow" / "1"
    (trial / "components").mkdir(parents=True)
    (trial / "components" / "Button.tsx").write_text(
        "type Props = { label: string; tone?: string };\nexport const Button = ({ label }: Props) => <b>{label}</b>;\n"
    )
    (trial / "own.tsx").write_text(
        "import { Button } from '@/components/Button';\n\nexport function Own() {\n    return (\n        <>\n"
        '            <Button label="x" tone="loud" />\n        </>\n    );\n}\n'
    )
    screen = ScreenParser().parse(trial / "own.tsx")
    assert ComponentReuseScorer().score_screen(screen, ds).details == ["custom component: 1"]
    assert CustomComponentsScorer().score_screen(screen, ds).details == ["Button duplicates a design system component"]
    assert CompileRateScorer().score([screen], ds)[screen.path] == Score(1.0)


def test_a_picture_from_elsewhere_fails_however_its_url_is_written(tmp_path: Path, ds: DesignSystem):
    path = tmp_path / "pictures.tsx"
    path.write_text(
        "const cards = [\n    { imageSrc: 'https://images.example.com/photo-1?w=400', href: 'https://example.com/help' },\n"
        "    { imageSrc: '/asset-manager/ivi/ios/files/a.jpg?w=2' },\n];\n"
        "export function Pictures({ id }: { id: string }) {\n"
        "    return <img src={`/asset-manager/ivi/ios/files/made/${id}.jpg`} alt={`https://picsum.example/${id}.jpg`} />;\n}\n"
    )
    score = AssetCorrectnessScorer().score_screen(ScreenParser().parse(path), ds)
    assert score.value == 0.25
    assert score.details == [
        "built at run time, so it cannot be looked up: /asset-manager/ivi/ios/files/made/${}.jpg",
        "not a design system asset: https://images.example.com/photo-1?w=400",
        "not a design system asset: https://picsum.example/${}.jpg",
    ]


def _crashed(*args: object, **kwargs: object) -> SimpleNamespace:
    return SimpleNamespace(returncode=134, stdout="", stderr="FATAL ERROR: heap out of memory")


def test_a_compiler_that_dies_stops_the_run(good: Screen, ds: DesignSystem, monkeypatch: pytest.MonkeyPatch):
    monkeypatch.setattr(compile_rate.subprocess, "run", _crashed)
    with pytest.raises(ValueError, match="exit code 134"):
        CompileRateScorer().score([good], ds)


def test_an_artboard_is_scored_by_the_rules_that_apply_to_markup(ds: DesignSystem, tmp_path: Path):
    path = tmp_path / "home.dc.html"
    path.write_text(ARTBOARD)
    screen = parse_screen(path, ScreenParser())

    # no export rule: root, style, and the four children the design system has a role for
    contract = PageContractScorer().score_screen(screen, ds)
    assert contract.details == [
        "<div> is a direct child of the page but is not a section",
        "<Missing> is a direct child of the page but is not a section",
        "inline style on 1 element(s), first at L13",
    ]
    assert contract.value == pytest.approx(3 / 6)
    assert ComponentReuseScorer().score_screen(screen, ds).details == [
        "custom component: 1", "design system: 3", "raw html: 2", "unknown: 1",
    ]  # fmt: skip
    assert CompileRateScorer().score([screen], ds)[path].value is None
