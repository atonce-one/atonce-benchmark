from pathlib import Path

from benchmark.catalog import ROLE_PART, ROLE_SECTION, DesignSystem
from benchmark.screen import Screen, ScreenParser


def test_the_catalog_reads_roles_and_compiled_classes(ds: DesignSystem):
    assert ds.role("Navbar") == ROLE_SECTION
    assert ds.role("Button") == ROLE_PART
    assert ds.descriptions["Button"] == "Part, not a section. A wide button."
    assert ds.css_classes == {"flex", "mt-2", "hover:bg-x"}


def test_a_screen_is_read_into_imports_elements_and_exports(good: Screen, bad: Screen):
    assert [item.source for item in good.imports] == [
        "react",
        "@ds/components/Navbar",
        "@ds/components/PosterShelf",
        "@ds/components/Sticky",
    ]
    assert good.component_source("Navbar") == "@ds/components/Navbar"
    assert good.root_tag == ""
    assert good.root_children == ("Sticky", "PosterShelf")
    assert (good.named_exports, good.default_export) == (("GoodScreen",), False)
    assert "/asset-manager/ivi/ios/files/a.jpg" in good.strings

    assert bad.root_tag == "div"
    assert bad.root_children == ("Button", "Card", "Missing", "img")
    assert [element.classes for element in bad.elements if element.tag == "div"] == [("flex", "mt-2", "p-[13px]")]
    assert [element.classes for element in bad.elements if element.tag == "img"] == [("flex",)]
    assert any(element.styled for element in bad.elements)
    assert (bad.named_exports, bad.default_export) == (("BadScreen",), True)
    assert next(item for item in bad.imports if item.source == "clsx").names == ("clsx",)


def test_a_style_prop_is_not_inline_css(tmp_path: Path):
    source = """import { Cell } from '@ds/components/Cell';
import { Card } from './components/Card';

export function Styles() {
    const variant = 'primary';
    return (
        <>
            <Cell style="primary" />
            <Cell style={variant} />
            <div style="color: red" />
            <Card style={{ padding: 4 }} />
        </>
    );
}
"""
    path = tmp_path / "styles.tsx"
    path.write_text(source)
    styled = [element.tag for element in ScreenParser().parse(path).elements if element.styled]
    assert styled == ["div", "Card"]


def _parse(tmp_path: Path, source: str) -> Screen:
    path = tmp_path / "screen.tsx"
    path.write_text(source)
    return ScreenParser().parse(path)


def test_each_string_of_a_class_expression_is_its_own_class(tmp_path: Path):
    source = """export function Classes({ open, tab }: { open: boolean; tab: string }) {
    return (
        <>
            <div className={open ? 'flex' : 'mt-2'} />
            <span className={clsx('flex', tab === 'home' && 'mt-2')} />
            <p className={`flex w-${tab} ${open ? 'mt-2' : ''} gap-${tab}-x`} />
        </>
    );
}
"""
    elements = _parse(tmp_path, source).elements
    assert [element.classes for element in elements if element.tag in ("div", "span", "p")] == [("flex", "mt-2")] * 3


def test_an_arrow_function_that_returns_jsx_directly_is_a_page(tmp_path: Path):
    source = """import { Navbar } from '@ds/components/Navbar';

export const Arrow = () => (
    <>
        <Navbar title="Hi" />
    </>
);
"""
    screen = _parse(tmp_path, source)
    assert (screen.root_tag, screen.root_children) == ("", ("Navbar",))


def test_a_default_import_keeps_its_name_beside_named_ones(tmp_path: Path):
    source = """import Card, { CardHeader as Header } from './components/Card';
import * as Icons from './components/Icons';

export function Imports() {
    return <Card />;
}
"""
    screen = _parse(tmp_path, source)
    assert [item.names for item in screen.imports] == [("Card", "Header"), ("Icons",)]
    assert screen.component_source("Card") == "./components/Card"


def test_an_exported_type_is_not_a_named_export(tmp_path: Path):
    source = """export interface Props { title: string }
export type Variant = 'a' | 'b';

export function Typed({ title }: Props) {
    return <>{title}</>;
}
"""
    assert _parse(tmp_path, source).named_exports == ("Typed",)


def test_a_class_inside_a_selector_function_is_known(tmp_path: Path):
    css = ":where(.space-y-4>:not(:last-child)){margin:calc(.5rem*2)}.group:is(.dark *){top:.25rem}"
    (tmp_path / "components").mkdir()
    (tmp_path / "styles").mkdir()
    (tmp_path / "styles" / "build.css").write_text(css)
    assert DesignSystem.load(tmp_path).css_classes == {"space-y-4", "group", "dark"}


def test_the_page_is_the_exported_component_not_its_largest_helper(tmp_path: Path):
    source = """import { Navbar } from '@ds/components/Navbar';

const renderRow = (item: string) => (
    <div>
        <img src={item} />
        <span>{item}</span>
        <span>{item}</span>
        <button>{item}</button>
    </div>
);

function Page() {
    const empty = <p>none</p>;
    if (!renderRow) return <i />;
    return (
        <>
            <Navbar title="Hi" />
        </>
    );
}

export { Page };
"""
    screen = _parse(tmp_path, source)
    assert (screen.root_tag, screen.root_children) == ("", ("Navbar",))


def test_a_string_that_only_picks_a_class_is_not_a_class(tmp_path: Path):
    source = """export function Picks({ on, tab }: { on: boolean; tab: string }) {
    return (
        <>
            <div className={STATE[on ? 'selected' : 'idle']} />
            <span className={['a', 'b'].includes(tab) ? 'flex' : 'mt-2'} />
            <p className={tab.startsWith('ho') ? 'flex' : 'mt-2'} />
            <i className={[on && 'flex', 'mt-2'].filter(Boolean).join(' ')} />
        </>
    );
}
"""
    classes = {element.tag: element.classes for element in _parse(tmp_path, source).elements}
    assert classes["div"] == ()
    assert classes["span"] == classes["p"] == classes["i"] == ("flex", "mt-2")


def test_export_clauses_name_what_the_file_exports(tmp_path: Path):
    source = """function Page() {
    return <></>;
}
type Foo = string;
export type { Foo };
export { type Foo as Bar, Page as default };
"""
    screen = _parse(tmp_path, source)
    assert (screen.named_exports, screen.default_export) == ((), True)


def test_a_template_is_one_string_and_a_picture_is_known_by_its_prop(tmp_path: Path):
    source = """export { Tile } from './components';

const cards = [{ imageSrc: 'https://images.example.com/photo-1?w=400', href: 'https://example.com/help' }];

export function Strings({ id }: { id: string }) {
    return <img src={`https://picsum.example/${id}/400`} alt={`Poster ${id}`} />;
}
"""
    screen = _parse(tmp_path, source)
    assert [item.source for item in screen.imports] == ["./components"]
    assert "https://picsum.example/${}/400" in screen.strings
    assert screen.image_sources == {"https://images.example.com/photo-1?w=400", "https://picsum.example/${}/400"}
