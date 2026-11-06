from dataclasses import dataclass
from enum import Enum
from pathlib import Path

from benchmark.catalog import COMPONENTS_DIR, TSX_SUFFIX, DesignSystem, sha256_of
from benchmark.screen import Import, Screen

REACT = "react"
RELATIVE_PREFIXES = ("./", "../")
SOURCE_SUFFIXES = (TSX_SUFFIX, ".ts")
COMPONENTS_SEGMENT = f"{COMPONENTS_DIR}/"


class ImportKind(str, Enum):
    REACT = "react"
    DESIGN_SYSTEM = "design system"
    CUSTOM_COMPONENT = "custom component"
    MISSING = "missing"
    OUTSIDE = "outside"


@dataclass(frozen=True)
class ResolvedImport:
    source: str
    kind: ImportKind
    component: str | None
    line: int

    @property
    def is_custom(self) -> bool:
        return self.kind in (ImportKind.CUSTOM_COMPONENT, ImportKind.MISSING)

    @property
    def alias(self) -> str | None:
        if self.source.startswith(RELATIVE_PREFIXES) or self.kind is not ImportKind.DESIGN_SYSTEM:
            return None
        parts = alias_parts(self.source)
        return None if parts is None else parts[0]


def resolve_imports(screen: Screen, ds: DesignSystem) -> tuple[ResolvedImport, ...]:
    return tuple(_resolve(item, screen.path, ds) for item in screen.imports)


def resolved_for_tag(screen: Screen, resolved: tuple[ResolvedImport, ...], tag: str) -> ResolvedImport | None:
    source = screen.component_source(tag)
    return next((item for item in resolved if item.source == source), None)


def alias_parts(source: str) -> tuple[str, str] | None:
    """Split `<alias>components/<path>` into the alias and the path under the components folder."""
    alias, separator, path = source.partition(COMPONENTS_SEGMENT)
    if not separator or not path or (alias and not alias.endswith("/")):
        return None
    return alias, path


def _resolve(item: Import, screen_path: Path, ds: DesignSystem) -> ResolvedImport:
    if item.source == REACT:
        return ResolvedImport(item.source, ImportKind.REACT, None, item.line)
    if item.source.startswith(RELATIVE_PREFIXES):
        return _resolve_relative(item, screen_path, ds)
    parts = alias_parts(item.source)
    if parts is None:
        return ResolvedImport(item.source, ImportKind.OUTSIDE, None, item.line)
    target = ds.components_dir / parts[1]
    kind = ImportKind.DESIGN_SYSTEM if _existing_source(target) is not None else ImportKind.OUTSIDE
    return ResolvedImport(item.source, kind, target.name, item.line)


def _resolve_relative(item: Import, screen_path: Path, ds: DesignSystem) -> ResolvedImport:
    target = (screen_path.parent / item.source).resolve()
    file = _existing_source(target)
    name = target.name
    if target.is_relative_to(ds.components_dir.resolve()):
        kind = ImportKind.DESIGN_SYSTEM if file is not None else ImportKind.OUTSIDE
        return ResolvedImport(item.source, kind, name, item.line)
    if file is None:
        return ResolvedImport(item.source, ImportKind.MISSING, name, item.line)
    copied = ds.component_hashes.get(sha256_of(file))
    if copied is not None:
        return ResolvedImport(item.source, ImportKind.DESIGN_SYSTEM, copied, item.line)
    return ResolvedImport(item.source, ImportKind.CUSTOM_COMPONENT, name, item.line)


def _existing_source(target: Path) -> Path | None:
    candidates = [target] if target.suffix else [target.with_suffix(suffix) for suffix in SOURCE_SUFFIXES]
    return next((path for path in candidates if path.is_file()), None)
