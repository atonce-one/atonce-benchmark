import re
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
ARROW_FUNCTION = "arrow_function"
STATEMENT_BLOCK = "statement_block"
BINARY_EXPRESSION = "binary_expression"
TERNARY_EXPRESSION = "ternary_expression"
SUBSCRIPT_EXPRESSION = "subscript_expression"
ARGUMENTS = "arguments"
MEMBER_EXPRESSION = "member_expression"
TEMPLATE_STRING = "template_string"
VARIABLE_DECLARATOR = "variable_declarator"
TYPE_KEYWORD = "type"
FUNCTION_TYPES = frozenset(
    {"function_declaration", "arrow_function", "function_expression", "generator_function_declaration"}
)
DECLARATIONS = frozenset({"lexical_declaration", "variable_declaration"})
HOLE = "${}"
# why: an image is known by the prop, key or constant that holds it, as in `imageSrc`, `poster`, `avatarUrl`
IMAGE_NAME = re.compile(
    r"src|image|img|poster|photo|picture|avatar|logo|backdrop|cover|thumb|banner|background", re.IGNORECASE
)
COMPARISONS = frozenset({"===", "!==", "==", "!="})
TYPE_DECLARATIONS = frozenset({"interface_declaration", "type_alias_declaration"})
PARENTHESIZED = "parenthesized_expression"
STRING_FRAGMENT = "string_fragment"
STRING = "string"
TEMPLATE_SUBSTITUTION = "template_substitution"
JSX_ATTRIBUTE = "jsx_attribute"
NAMED_CONTEXTS = frozenset({JSX_ATTRIBUTE, "pair", "variable_declarator"})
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
FIELD_BODY = "body"
FIELD_OPERATOR = "operator"
FIELD_VALUE = "value"
FIELD_CONDITION = "condition"
FIELD_INDEX = "index"
FIELD_FUNCTION = "function"
FIELD_KEY = "key"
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
    image_sources: frozenset[str]
    # a Claude Design artboard: it has no exports and is not TypeScript
    markup: bool = False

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
        page_root = _page_root(root, nodes, exports)
        strings, pictures = _literals(nodes)
        return Screen(
            path=path,
            imports=tuple(_import(node) for node in nodes if node.type == IMPORT_STATEMENT or _is_reexport(node)),
            elements=tuple(_element(node) for node in nodes if node.type in JSX_TYPES),
            root_tag=None if page_root is None else _tag(page_root),
            root_children=tuple(_tag(child) for child in _direct_children(page_root)) if page_root else (),
            named_exports=tuple(name for node in exports for name in _exported_names(node)),
            default_export=any(_exports_default(node) for node in exports),
            strings=strings,
            image_sources=pictures,
        )

    def literals(self, source: bytes) -> tuple[tuple[str, ...], frozenset[str]]:
        """The string literals of a script, and those held by a name that says picture."""
        return _literals(list(_walk(self._parser.parse(source).root_node)))


def _literals(nodes: list[Node]) -> tuple[tuple[str, ...], frozenset[str]]:
    literals = [node for node in nodes if _is_literal(node)]
    pictures = frozenset(_literal_text(node) for node in literals if _holds_a_picture(node))
    return tuple(_literal_text(node) for node in literals), pictures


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


def _is_piece(fragment: Node) -> bool:
    return fragment.parent is not None and _has_child_type(fragment.parent, TEMPLATE_SUBSTITUTION)


# why: a template with `${…}` in it is one value that only exists at run time, so it is kept whole with a
# hole for each expression; its pieces alone would read as strings of their own
def _is_literal(node: Node) -> bool:
    if node.type == TEMPLATE_STRING:
        return _has_child_type(node, TEMPLATE_SUBSTITUTION)
    return node.type == STRING_FRAGMENT and not _is_piece(node)


def _literal_text(node: Node) -> str:
    if node.type != TEMPLATE_STRING:
        return _text(node)
    parts = [child for child in node.children if child.type in (STRING_FRAGMENT, TEMPLATE_SUBSTITUTION)]
    return "".join(_text(part) if part.type == STRING_FRAGMENT else HOLE for part in parts)


def _holds_a_picture(node: Node) -> bool:
    context = node.parent
    while context is not None and context.type not in NAMED_CONTEXTS:
        context = context.parent
    if context is None:
        return False
    name = context.children[0] if context.type == JSX_ATTRIBUTE else context.child_by_field_name(FIELD_KEY)
    name = name or context.child_by_field_name(FIELD_NAME)
    return name is not None and IMAGE_NAME.search(_text(name)) is not None


def _string_value(node: Node | None) -> str:
    if node is None:
        return ""
    return "".join(_text(child) for child in _walk(node) if child.type == STRING_FRAGMENT)


def _is_reexport(node: Node) -> bool:
    return node.type == EXPORT_STATEMENT and node.child_by_field_name(FIELD_SOURCE) is not None


def _import(node: Node) -> Import:
    # why: `export * from './Tile'` pulls a module in like an import, and binds no name in this file
    if node.type == EXPORT_STATEMENT:
        return Import(_string_value(node.child_by_field_name(FIELD_SOURCE)), (), _line(node))
    specifiers = [child for child in _walk(node) if child.type == IMPORT_SPECIFIER]
    local = [
        _text(spec.child_by_field_name(FIELD_ALIAS) or spec.child_by_field_name(FIELD_NAME) or spec)
        for spec in specifiers
    ]
    # why: a default or namespace binding is the identifier that sits outside every specifier
    bound = [
        _text(child)
        for child in _walk(node)
        if child.type == IDENTIFIER and (child.parent is None or child.parent.type != IMPORT_SPECIFIER)
    ]
    return Import(_string_value(node.child_by_field_name(FIELD_SOURCE)), tuple(bound + local), _line(node))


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
            classes.extend(_class_names(attribute.children[-1]))
        if name == STYLE_ATTRIBUTE and _inline_css(tag, attribute):
            styled = True
    return Element(tag, _line(node), tuple(classes), styled)


# why: a class expression holds several strings (a ternary, clsx), each its own list of classes; a string
# that only decides which class applies, as in `tab === 'home'`, names no class
def _class_names(value: Node) -> list[str]:
    fragments = [node for node in _walk(value) if node.type == STRING_FRAGMENT and not _decides(node, value)]
    return [name for fragment in fragments for name in _whole_names(fragment)]


# why: in `w-${size} flex` the `w-` glued to the expression is half a class name, and `flex` is a whole one
def _whole_names(fragment: Node) -> list[str]:
    text = _text(fragment)
    names = text.split()
    if names and not text[-1].isspace() and _is_substitution(fragment.next_sibling):
        names.pop()
    if names and not text[0].isspace() and _is_substitution(fragment.prev_sibling):
        names.pop(0)
    return names


def _is_substitution(node: Node | None) -> bool:
    return node is not None and node.type == TEMPLATE_SUBSTITUTION


def _decides(fragment: Node, value: Node) -> bool:
    node = fragment
    while node.id != value.id and node.parent is not None:
        if _is_deciding_position(node, node.parent):
            return True
        node = node.parent
    return False


# the condition of a ternary, an operand of a comparison, the key of a lookup, an argument of a method
# such as `tab.startsWith('ho')`; an argument of a plain call such as `clsx('flex')` is a class
def _is_deciding_position(node: Node, parent: Node) -> bool:
    if parent.type == TERNARY_EXPRESSION:
        return _is_field(parent, FIELD_CONDITION, node)
    if parent.type == SUBSCRIPT_EXPRESSION:
        return _is_field(parent, FIELD_INDEX, node)
    if parent.type == BINARY_EXPRESSION:
        operator = parent.child_by_field_name(FIELD_OPERATOR)
        return operator is not None and _text(operator) in COMPARISONS
    if parent.type == ARGUMENTS and parent.parent is not None:
        function = parent.parent.child_by_field_name(FIELD_FUNCTION)
        return function is not None and function.type == MEMBER_EXPRESSION
    return False


def _is_field(parent: Node, field: str, node: Node) -> bool:
    child = parent.child_by_field_name(field)
    return child is not None and child.id == node.id


# why: a component's `style` is a prop (Cell takes 'primary' or 'transparent'), so only raw HTML
# carrying it, or an object literal handed to any element, is inline CSS
def _inline_css(tag: str, attribute: Node) -> bool:
    if tag and tag[0].islower():
        return True
    value = attribute.children[-1]
    return value.type == JSX_EXPRESSION and _has_child_type(value, OBJECT)


# why: the page is the component the file exports, and a helper beside it may return a larger tree; a file
# that exports no function falls back to the largest tree any function returns
def _page_root(root: Node, nodes: list[Node], exports: list[Node]) -> Node | None:
    names = {name for node in exports for name in _exported_locals(node)}
    scopes = exports + [node for name, node in _declared(root) if name in names]
    functions = [function for scope in scopes if (function := _first_function(scope)) is not None]
    roots = [jsx for function in functions for jsx in _own_roots(function)]
    if not roots:
        roots = [jsx for node in nodes if (returned := _returned(node)) is not None for jsx in _jsx_roots(returned)]
    return max(roots, key=lambda jsx: jsx.descendant_count, default=None)


def _exported_locals(node: Node) -> list[str]:
    specifiers = [child for child in _walk(node) if child.type == EXPORT_SPECIFIER]
    value = node.child_by_field_name(FIELD_VALUE)
    names = [_text(spec.child_by_field_name(FIELD_NAME) or spec) for spec in specifiers]
    return names + ([_text(value)] if value is not None and value.type == IDENTIFIER else [])


def _declared(root: Node) -> list[tuple[str, Node]]:
    declared: list[tuple[str, Node]] = []
    for statement in root.children:
        owners = statement.children if statement.type in DECLARATIONS else [statement]
        for owner in owners:
            name = owner.child_by_field_name(FIELD_NAME)
            if name is not None and (owner.type in FUNCTION_TYPES or owner.type == VARIABLE_DECLARATOR):
                declared.append((_text(name), owner))
    return declared


def _first_function(scope: Node) -> Node | None:
    return next((node for node in _walk(scope) if node.type in FUNCTION_TYPES), None)


def _own_roots(function: Node) -> list[Node]:
    body = function.child_by_field_name(FIELD_BODY)
    if body is None:
        return []
    if body.type != STATEMENT_BLOCK:
        return _jsx_roots(body)
    return [jsx for node in _own_nodes(body) if node.type == RETURN_STATEMENT for jsx in _jsx_roots(node)]


# the statements of a function, without those of the functions nested in it
def _own_nodes(node: Node) -> Iterator[Node]:
    for child in node.children:
        if child.type not in FUNCTION_TYPES:
            yield child
            yield from _own_nodes(child)


# why: `const Page = () => (<>…</>)` returns its tree with no return statement
def _returned(node: Node) -> Node | None:
    if node.type == RETURN_STATEMENT:
        return node
    if node.type != ARROW_FUNCTION:
        return None
    body = node.child_by_field_name(FIELD_BODY)
    return None if body is None or body.type == STATEMENT_BLOCK else body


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


def _is_default(specifier: Node) -> bool:
    alias = specifier.child_by_field_name(FIELD_ALIAS)
    return alias is not None and _text(alias) == DEFAULT_KEYWORD


def _exports_default(node: Node) -> bool:
    specifiers = [child for child in _walk(node) if child.type == EXPORT_SPECIFIER]
    return _has_child_type(node, DEFAULT_KEYWORD) or any(_is_default(spec) for spec in specifiers)


def _exported_names(node: Node) -> list[str]:
    if _has_child_type(node, TYPE_KEYWORD):
        return []
    specifiers = [child for child in _walk(node) if child.type == EXPORT_SPECIFIER]
    if specifiers:
        values = [spec for spec in specifiers if not _has_child_type(spec, TYPE_KEYWORD) and not _is_default(spec)]
        return [_text(spec.child_by_field_name(FIELD_NAME) or spec) for spec in values]
    if _has_child_type(node, DEFAULT_KEYWORD):
        return []
    declaration = node.child_by_field_name(FIELD_DECLARATION)
    if declaration is None or declaration.type in TYPE_DECLARATIONS:
        return []
    name = declaration.child_by_field_name(FIELD_NAME)
    if name is not None:
        return [_text(name)]
    return [_text(child) for child in _walk(declaration) if child.type == IDENTIFIER][:1]
