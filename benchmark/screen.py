from collections.abc import Iterator
from dataclasses import dataclass
from pathlib import Path

import tree_sitter_typescript
from tree_sitter import Language, Node, Parser

CLASS_ATTRIBUTE = "className"
STYLE_ATTRIBUTE = "style"
FRAGMENT_TAG = ""
FRAGMENT_TAGS = frozenset({FRAGMENT_TAG, "Fragment", "React.Fragment"})
JSX_ELEMENT_TYPES = frozenset({"jsx_element", "jsx_self_closing_element"})
JSX_TYPES = JSX_ELEMENT_TYPES | {"jsx_fragment"}
IMPORT_STATEMENT = "import_statement"
EXPORT_STATEMENT = "export_statement"
RETURN_STATEMENT = "return_statement"
PARENTHESIZED = "parenthesized_expression"
STRING_FRAGMENT = "string_fragment"
STRING = "string"
JSX_ATTRIBUTE = "jsx_attribute"
JSX_EXPRESSION = "jsx_expression"
OBJECT = "object"
EXPORT_SPECIFIER = "export_specifier"
IMPORT_SPECIFIER = "import_specifier"
IDENTIFIER = "identifier"
DEFAULT_KEYWORD = "default"
FIELD_SOURCE = "source"
FIELD_NAME = "name"
FIELD_ALIAS = "alias"
FIELD_OPEN_TAG = "open_tag"
FIELD_DECLARATION = "declaration"
TSX_LANGUAGE = Language(tree_sitter_typescript.language_tsx())


@dataclass(frozen=True)
class Import:
    source: str
    names: tuple[str, ...]
    line: int


@dataclass(frozen=True)
class Element:
    tag: str
    line: int
    classes: tuple[str, ...]
    styled: bool


@dataclass(frozen=True)
class Screen:
    path: Path
    imports: tuple[Import, ...]
    elements: tuple[Element, ...]
    root_tag: str | None
    root_children: tuple[str, ...]
    named_exports: tuple[str, ...]
    default_export: bool
    strings: tuple[str, ...]

    @property
    def name(self) -> str:
        return self.path.stem

    def component_source(self, tag: str) -> str | None:
        head = tag.split(".")[0]
        return next((item.source for item in self.imports if head in item.names), None)


class ScreenParser:
    def __init__(self) -> None:
        self._parser = Parser(TSX_LANGUAGE)

    def parse(self, path: Path) -> Screen:
        root = self._parser.parse(path.read_bytes()).root_node
        nodes = list(_walk(root))
        exports = [node for node in nodes if node.type == EXPORT_STATEMENT]
        page_root = _page_root(nodes)
        return Screen(
            path=path,
            imports=tuple(_import(node) for node in nodes if node.type == IMPORT_STATEMENT),
            elements=tuple(_element(node) for node in nodes if node.type in JSX_TYPES),
            root_tag=None if page_root is None else _tag(page_root),
            root_children=tuple(_tag(child) for child in _direct_children(page_root)) if page_root else (),
            named_exports=tuple(name for node in exports for name in _exported_names(node)),
            default_export=any(_has_child_type(node, DEFAULT_KEYWORD) for node in exports),
            strings=tuple(_text(node) for node in nodes if node.type == STRING_FRAGMENT),
        )


def _walk(node: Node) -> Iterator[Node]:
    yield node
    for child in node.children:
        yield from _walk(child)


def _text(node: Node) -> str:
    return (node.text or b"").decode()


def _line(node: Node) -> int:
    return node.start_point.row + 1


def _has_child_type(node: Node, node_type: str) -> bool:
    return any(child.type == node_type for child in node.children)


def _string_value(node: Node | None) -> str:
    if node is None:
        return ""
    return "".join(_text(child) for child in _walk(node) if child.type == STRING_FRAGMENT)


def _import(node: Node) -> Import:
    names = [_text(child) for child in _walk(node) if child.type == IDENTIFIER and child.parent is not None]
    specifiers = [child for child in _walk(node) if child.type == IMPORT_SPECIFIER]
    local = [
        _text(spec.child_by_field_name(FIELD_ALIAS) or spec.child_by_field_name(FIELD_NAME) or spec)
        for spec in specifiers
    ]
    default = [name for name in names if not any(name == _text(spec) or name in _text(spec) for spec in specifiers)]
    return Import(_string_value(node.child_by_field_name(FIELD_SOURCE)), tuple(default + local), _line(node))


def _opening(node: Node) -> Node:
    return node.child_by_field_name(FIELD_OPEN_TAG) or node


def _tag(node: Node) -> str:
    name = _opening(node).child_by_field_name(FIELD_NAME)
    return FRAGMENT_TAG if name is None else _text(name)


def _element(node: Node) -> Element:
    tag = _tag(node)
    attributes = [child for child in _opening(node).children if child.type == JSX_ATTRIBUTE]
    classes: list[str] = []
    styled = False
    for attribute in attributes:
        name = _text(attribute.children[0])
        if name == CLASS_ATTRIBUTE and len(attribute.children) > 1:
            classes.extend(_string_value(attribute.children[-1]).split())
        if name == STYLE_ATTRIBUTE and _inline_css(tag, attribute):
            styled = True
    return Element(tag, _line(node), tuple(classes), styled)


# why: a component's `style` is a prop (Cell takes 'primary' or 'transparent'), so only raw HTML
# carrying it, or an object literal handed to any element, is inline CSS
def _inline_css(tag: str, attribute: Node) -> bool:
    if tag and tag[0].islower():
        return True
    value = attribute.children[-1]
    return value.type == JSX_EXPRESSION and _has_child_type(value, OBJECT)


def _page_root(nodes: list[Node]) -> Node | None:
    roots = [jsx for node in nodes if node.type == RETURN_STATEMENT for jsx in _jsx_roots(node)]
    # why: the page function is the one that returns the largest tree; helpers return fragments of it
    return max(roots, key=lambda jsx: jsx.descendant_count, default=None)


def _jsx_roots(node: Node) -> list[Node]:
    if node.type in JSX_TYPES:
        return [node]
    return [jsx for child in node.children for jsx in _jsx_roots(child)]


def _direct_children(node: Node) -> list[Node]:
    return [
        jsx
        for child in node.children
        if child.type not in {FIELD_OPEN_TAG, "jsx_opening_element", "jsx_closing_element"}
        for jsx in _jsx_roots(child)
    ]


def _exported_names(node: Node) -> list[str]:
    specifiers = [child for child in _walk(node) if child.type == EXPORT_SPECIFIER]
    if specifiers:
        return [_text(spec.child_by_field_name(FIELD_NAME) or spec) for spec in specifiers]
    if _has_child_type(node, DEFAULT_KEYWORD):
        return []
    declaration = node.child_by_field_name(FIELD_DECLARATION)
    if declaration is None:
        return []
    name = declaration.child_by_field_name(FIELD_NAME)
    if name is not None:
        return [_text(name)]
    return [_text(child) for child in _walk(declaration) if child.type == IDENTIFIER][:1]
