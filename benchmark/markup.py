"""Reads a Claude Design artboard (`.dc.html`) into the Screen that the TSX parser yields.

An artboard mounts a design-system component as `<x-import component-from-global-scope="Ivi.Button">`
and one of its own as `<dc-import name="Card">`. Both become an element with an import, so every
scorer that reads a Screen reads an artboard the same way.
"""

import re
from collections.abc import Iterator
from dataclasses import dataclass, field
from html.parser import HTMLParser
from pathlib import Path

from benchmark.catalog import COMPONENTS_DIR, DC_SUFFIX
from benchmark.screen import FRAGMENT_TAG, HOLE, IMAGE_NAME, STYLE_ATTRIBUTE, Element, Import, Screen, ScreenParser

ARTBOARD = "x-dc"
MOUNT = "x-import"
MOUNT_ATTRIBUTE = "component-from-global-scope"
OWN = "dc-import"
OWN_ATTRIBUTE = "name"
SCRIPT = "script"
LOGIC_TYPE = "text/x-dc"
# why: a loop or a condition draws nothing itself, so its children stand where it stands
TRANSPARENT = frozenset({"sc-for", "sc-if"})
SKIPPED = frozenset({"helmet", SCRIPT, "style"})
VOID = frozenset({"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"})
# why: a canvas needs every artboard inside one sized box, `<div style="width: 390px; …">`. That box is
# the canvas's frame, not a choice of the designer, so it is not an element of the screen
FRAME = frozenset({"div", "main", "section"})
CLASS_ATTRIBUTES = frozenset({"class", "class-name"})
DS_ALIAS = "@ds/components/"
SLOT = re.compile(r"\{\{.*?\}\}")


@dataclass
class _Node:
    tag: str
    attributes: dict[str, str]
    line: int
    children: list["_Node"] = field(default_factory=list)


class _Tree(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.root = _Node("", {}, 0)
        self.logic: list[str] = []
        self._open = [self.root]

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        node = self._add(tag, attrs)
        if tag not in VOID:
            self._open.append(node)

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        self._add(tag, attrs)

    def handle_endtag(self, tag: str) -> None:
        if any(node.tag == tag for node in self._open[1:]):
            while self._open.pop().tag != tag:
                pass

    def handle_data(self, data: str) -> None:
        top = self._open[-1]
        if top.tag == SCRIPT and top.attributes.get("type") == LOGIC_TYPE:
            self.logic.append(data)

    def _add(self, tag: str, attrs: list[tuple[str, str | None]]) -> _Node:
        node = _Node(tag, {name: value or "" for name, value in attrs}, self.getpos()[0])
        self._open[-1].children.append(node)
        return node


def parse_screen(path: Path, parser: ScreenParser) -> Screen:
    """Any screen the benchmark reads: an artboard, or a TSX file."""
    return parse_artboard(path, parser) if path.name.endswith(DC_SUFFIX) else parser.parse(path)


def parse_artboard(path: Path, parser: ScreenParser) -> Screen:
    tree = _Tree()
    tree.feed(path.read_text())
    artboard = next((node for node in _descendants(tree.root) if node.tag == ARTBOARD), None)
    top = [] if artboard is None else list(_drawn(artboard.children))
    frame = top[0] if len(top) == 1 and top[0].tag in FRAME else None
    children = top if frame is None else list(_drawn(frame.children))
    nodes = [node for child in children for node in _descendants(child) if node.tag not in TRANSPARENT | SKIPPED]
    values = [(name, _with_holes(value)) for node in nodes for name, value in node.attributes.items()]
    strings, pictures = parser.literals("".join(tree.logic).encode())
    return Screen(
        path=path,
        imports=_imports(nodes, path),
        elements=tuple(_element(node) for node in nodes),
        root_tag=None if artboard is None else FRAGMENT_TAG,
        root_children=tuple(_tag(node) for node in children),
        named_exports=(),
        default_export=False,
        strings=tuple(value for _, value in values if value) + strings,
        image_sources=frozenset(value for name, value in values if value and IMAGE_NAME.search(name)) | pictures,
        markup=True,
    )


def _descendants(node: _Node) -> Iterator[_Node]:
    yield node
    if node.tag not in SKIPPED:
        for child in node.children:
            yield from _descendants(child)


def _drawn(children: list[_Node]) -> Iterator[_Node]:
    for child in children:
        if child.tag in TRANSPARENT:
            yield from _drawn(child.children)
        elif child.tag not in SKIPPED:
            yield child


# why: `Ivi.Button` is the component Button of the design system whose bundle sets window.Ivi
def _tag(node: _Node) -> str:
    if node.tag == MOUNT:
        return node.attributes.get(MOUNT_ATTRIBUTE, "").partition(".")[2] or node.attributes.get(MOUNT_ATTRIBUTE, "")
    return node.attributes.get(OWN_ATTRIBUTE, "") if node.tag == OWN else node.tag


def _element(node: _Node) -> Element:
    classes = [name for key in CLASS_ATTRIBUTES for name in node.attributes.get(key, "").split()]
    return Element(
        _tag(node),
        node.line,
        tuple(name for name in classes if not SLOT.search(name)),
        STYLE_ATTRIBUTE in node.attributes,
    )


def _imports(nodes: list[_Node], path: Path) -> tuple[Import, ...]:
    imports: dict[str, Import] = {}
    for node in nodes:
        head = _tag(node).split(".")[0]
        if node.tag not in (MOUNT, OWN) or not head or head in imports:
            continue
        source = f"{DS_ALIAS}{head}" if node.tag == MOUNT else _own_source(path, head)
        imports[head] = Import(source, (head,), node.line)
    return tuple(imports.values())


# why: an artboard's own component is a sibling `.dc.html`; a collected trial keeps it under components/
def _own_source(path: Path, name: str) -> str:
    file = f"{name}{DC_SUFFIX}"
    return f"./{file}" if (path.parent / file).is_file() else f"./{COMPONENTS_DIR}/{file}"


# why: a value that is one slot holds nothing to read; a value with a slot in it is built at run time
def _with_holes(value: str) -> str:
    return "" if SLOT.fullmatch(value.strip()) else SLOT.sub(HOLE, value)
