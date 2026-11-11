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
