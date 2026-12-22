import hashlib
import re
import unicodedata
from dataclasses import dataclass
from pathlib import Path
from urllib.parse import unquote

COMPONENTS_DIR = "components"
ASSETS_DIR = "assets"
ASSET_LIST_PATH = "assets.tsv"
ASSET_ID = re.compile(r"gid_asset_[0-9a-f]{32}")
ASSET_FILES_SEGMENT = "/files/"
COMMENT = "#"
COMPILED_CSS_PATH = "styles/build.css"
TSX_SUFFIX = ".tsx"
# a Claude Design artboard: markup that mounts components, read by benchmark/markup.py
DC_SUFFIX = ".dc.html"
SCREEN_SUFFIXES = (TSX_SUFFIX, DC_SUFFIX)
ROLE_SECTION = "section"
ROLE_PART = "part"
ROLE_UNKNOWN = "unknown"
STICKY = "Sticky"
SECTION_WORD = "Section"
PART_WORD = "Part"
DESCRIPTION_LINE = re.compile(r"^\s*\*\s+((?:Section|Part)\b.*)$", re.MULTILINE)
# why: a class selector follows a separator, `:where(` and `:is(` included, and never opens with a bare
# digit, so decimals inside values such as `calc(.5rem)` stay out
CSS_CLASS_SELECTOR = re.compile(r"(?:^|[{},\s>+~()])\.((?:\\.|[A-Za-z_-])(?:\\.|[A-Za-z0-9_-])*)")
CSS_ESCAPE = re.compile(r"\\(.)")


@dataclass(frozen=True)
class DesignSystem:
    root: Path
    descriptions: dict[str, str]
    roles: dict[str, str]
    css_classes: frozenset[str]
    component_hashes: dict[str, str]
    asset_hashes: dict[str, str]
    # None when the design system ships no asset list; an asset-manager URL is then accepted as written
    asset_keys: frozenset[str] | None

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
            _asset_keys(root / ASSET_LIST_PATH),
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
    return sorted(
        path
        for suffix in SCREEN_SUFFIXES
        for path in screens_dir.rglob(f"*{suffix}")
        if COMPONENTS_DIR not in path.relative_to(screens_dir).parts
    )


# why: the first doc line that opens with a role is the one line a generator reads when it picks a component
def _description(source: str) -> str:
    match = DESCRIPTION_LINE.search(source)
    return "" if match is None else match.group(1).strip()


def _role(description: str) -> str:
    if description.startswith(SECTION_WORD):
        return ROLE_SECTION
    return ROLE_PART if description.startswith(PART_WORD) else ROLE_UNKNOWN


# why: the asset manager serves one asset under several URL forms (by id, by version, by scope, by file
# path), so an asset is known by its id, or by its path below files/. A path with a space or a Cyrillic
# letter is written encoded in one place and raw in another, so the key is the decoded, composed form
def asset_key(url: str) -> str:
    match = ASSET_ID.search(url)
    path = unicodedata.normalize("NFC", unquote(url.partition("?")[0]))
    return match.group() if match is not None else path.partition(ASSET_FILES_SEGMENT)[2] or path


def _asset_keys(path: Path) -> frozenset[str] | None:
    if not path.is_file():
        return None
    lines = [line for line in path.read_text().splitlines() if line.strip() and not line.startswith(COMMENT)]
    return frozenset(asset_key(line.split("\t")[0].strip()) for line in lines)


def sha256_of(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def _css_classes(css: str) -> set[str]:
    return {CSS_ESCAPE.sub(r"\1", selector) for selector in CSS_CLASS_SELECTOR.findall(css)}
