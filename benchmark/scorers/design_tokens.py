from benchmark.catalog import DesignSystem
from benchmark.scorers.base import Score, ScreenScorer, ratio
from benchmark.screen import Screen


class DesignTokensScorer(ScreenScorer):
    name = "design_tokens"

    def score_screen(self, screen: Screen, ds: DesignSystem) -> Score:
        classes = [name for element in screen.elements for name in element.classes]
        unknown = [name for name in classes if name not in ds.css_classes]
        details = [f"not in the compiled design system CSS: {name}" for name in sorted(set(unknown))]
        return Score(ratio(len(classes) - len(unknown), len(classes)), details)
