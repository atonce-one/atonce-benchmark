import inspect

import pytest

from benchmark.catalog import DesignSystem
from benchmark.scorers import SCORERS, Score, Scorer, compile_rate
from benchmark.scorers.asset_correctness import AssetCorrectnessScorer
from benchmark.scorers.compile_rate import CompileRateScorer, compile_score
from benchmark.scorers.component_reuse import ComponentReuseScorer
from benchmark.scorers.custom_components import CustomComponentsScorer
from benchmark.scorers.design_tokens import DesignTokensScorer
from benchmark.scorers.import_resolution import ImportResolutionScorer
from benchmark.scorers.judge import Judge
from benchmark.scorers.page_contract import PageContractScorer
from benchmark.screen import Screen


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


def test_an_asset_is_a_file_of_the_design_system_by_path_or_by_content(assets_screen: Screen, ds: DesignSystem):
    score = AssetCorrectnessScorer().score_screen(assets_screen, ds)
    assert score.value == 4 / 7
    assert score.details == [
        "not a design system asset: ./assets/own.jpg",
        "not a design system asset: https://example.com/b.png",
        "not found: posters/missing.jpg",
    ]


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
    return "error TS6053: File 'generations/1/c.tsx' not found."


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
