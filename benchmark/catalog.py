import hashlib
import re
from dataclasses import dataclass
from pathlib import Path

COMPONENTS_DIR = "components"
ASSETS_DIR = "assets"
COMPILED_CSS_PATH = "styles/build.css"
TSX_SUFFIX = ".tsx"
ROLE_SECTION = "section"
ROLE_PART = "part"
ROLE_UNKNOWN = "unknown"
STICKY = "Sticky"
SECTION_WORD = "Section"
PART_WORD = "Part"
DESCRIPTION_LINE = re.compile(r"^\s*\*\s+((?:Section|Part)\b.*)$", re.MULTILINE)
# why: a class selector follows a separator and never a digit, so decimals inside values stay out
CSS_CLASS_SELECTOR = re.compile(r"(?:^|[{},\s>+~)])\.((?:\\.|[A-Za-z0-9_-])+)")
CSS_ESCAPE = re.compile(r"\\(.)")


@dataclass(frozen=True)
class DesignSystem:
    root: Path
    descriptions: dict[str, str]
    roles: dict[str, str]
    css_classes: frozenset[str]
    component_hashes: dict[str, str]
    asset_hashes: dict[str, str]

    @classmethod
    def load(cls, root: Path) -> "DesignSystem":
        components = sorted((root / COMPONENTS_DIR).glob(f"*{TSX_SUFFIX}"))
        descriptions = {path.stem: _description(path.read_text()) for path in components}
        css = root / COMPILED_CSS_PATH
        classes = frozenset(_css_classes(css.read_text())) if css.exists() else frozenset()
        assets = sorted(path for path in (root / ASSETS_DIR).rglob("*") if path.is_file())
        return cls(
            root,
            descriptions,
            {name: _role(description) for name, description in descriptions.items()},
            classes,
            {sha256_of(path): path.stem for path in components},
            {sha256_of(path): path.relative_to(root / ASSETS_DIR).as_posix() for path in assets},
        )

    @property
    def components_dir(self) -> Path:
        return self.root / COMPONENTS_DIR

    @property
    def assets_dir(self) -> Path:
        return self.root / ASSETS_DIR

    def has_component(self, name: str) -> bool:
        return name in self.roles

    def role(self, name: str) -> str:
        return self.roles.get(name, ROLE_UNKNOWN)


def screen_paths(screens_dir: Path) -> list[Path]:
    return sorted(path for path in screens_dir.rglob(f"*{TSX_SUFFIX}") if COMPONENTS_DIR not in path.parts)


# why: the first doc line that opens with a role is the one line a generator reads when it picks a component
def _description(source: str) -> str:
    match = DESCRIPTION_LINE.search(source)
    return "" if match is None else match.group(1).strip()


def _role(description: str) -> str:
    if description.startswith(SECTION_WORD):
        return ROLE_SECTION
    return ROLE_PART if description.startswith(PART_WORD) else ROLE_UNKNOWN


def sha256_of(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def _css_classes(css: str) -> set[str]:
    return {CSS_ESCAPE.sub(r"\1", selector) for selector in CSS_CLASS_SELECTOR.findall(css)}
