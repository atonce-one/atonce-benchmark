from benchmark.catalog import DesignSystem
from benchmark.resolve import ImportKind, resolve_imports
from benchmark.scorers.base import Score, ScreenScorer, ratio
from benchmark.screen import Screen

NO_CUSTOM_COMPONENTS = 1.0


class CustomComponentsScorer(ScreenScorer):
    name = "custom_components"

    def score_screen(self, screen: Screen, ds: DesignSystem) -> Score:
        customs = [item for item in resolve_imports(screen, ds) if item.is_custom]
        details: list[str] = []
        not_applicable = False
        for item in customs:
            if item.component is not None and ds.has_component(item.component):
                details.append(f"{item.component} duplicates a design system component")
            elif item.kind is ImportKind.MISSING:
                not_applicable = True
                details.append(f"{item.component}: source was not exported, so it cannot be judged")
        if not_applicable:
            return Score(None, details)
        return Score(NO_CUSTOM_COMPONENTS if not customs else ratio(len(customs) - len(details), len(customs)), details)
