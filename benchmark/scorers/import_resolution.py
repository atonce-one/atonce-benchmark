from benchmark.catalog import DesignSystem
from benchmark.resolve import ImportKind, ResolvedImport, resolve_imports
from benchmark.scorers.base import Score, ScreenScorer, ratio
from benchmark.screen import Screen


class ImportResolutionScorer(ScreenScorer):
    name = "import_resolution"

    def score_screen(self, screen: Screen, ds: DesignSystem) -> Score:
        resolved = resolve_imports(screen, ds)
        details = [detail for item in resolved if (detail := _detail(item)) is not None]
        return Score(ratio(len(resolved) - len(details), len(resolved)), details)


def _detail(item: ResolvedImport) -> str | None:
    if item.kind is not ImportKind.OUTSIDE:
        return None
    if item.component is not None:
        return f"L{item.line}: {item.component} is not a component of the design system"
    return f"L{item.line}: {item.source} is outside the design system"
