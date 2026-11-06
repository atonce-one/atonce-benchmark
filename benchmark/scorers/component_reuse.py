from collections import Counter

from benchmark.catalog import DesignSystem
from benchmark.resolve import ImportKind, ResolvedImport, resolve_imports, resolved_for_tag
from benchmark.scorers.base import Score, ScreenScorer, ratio
from benchmark.screen import FRAGMENT_TAGS, Screen

KIND_DS = ImportKind.DESIGN_SYSTEM.value
KIND_CUSTOM_COMPONENT = ImportKind.CUSTOM_COMPONENT.value
KIND_RAW = "raw html"
KIND_UNKNOWN = "unknown"


def element_kind(tag: str, screen: Screen, resolved: tuple[ResolvedImport, ...]) -> str:
    if not tag[0].isupper():
        return KIND_RAW
    item = resolved_for_tag(screen, resolved, tag)
    if item is None:
        return KIND_UNKNOWN
    if item.kind is ImportKind.DESIGN_SYSTEM:
        return KIND_DS
    if item.is_custom:
        return KIND_CUSTOM_COMPONENT
    return KIND_UNKNOWN


class ComponentReuseScorer(ScreenScorer):
    name = "component_reuse"

    def score_screen(self, screen: Screen, ds: DesignSystem) -> Score:
        resolved = resolve_imports(screen, ds)
        counts = Counter(
            element_kind(element.tag, screen, resolved)
            for element in screen.elements
            if element.tag not in FRAGMENT_TAGS
        )
        total = sum(counts.values())
        return Score(ratio(counts[KIND_DS], total), [f"{kind}: {count}" for kind, count in sorted(counts.items())])
