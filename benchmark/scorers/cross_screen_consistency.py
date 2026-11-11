from benchmark.catalog import DesignSystem
from benchmark.scorers.judge import Judge
from benchmark.screen import Screen

ONE_SCREEN = "a trial with one screen has nothing to be consistent with"


class CrossScreenConsistencyJudge(Judge):
    name = "cross_screen_consistency"
    failed = "not consistent"
    instructions = """This metric asks whether the screens read as one product. List as items the decisions that \
recur on two or more of the screens: the chrome and how it is pinned (status bar, top bar, tab bar, bottom \
buttons); how the same kind of thing is presented (the primary action, a list row, a card, a sheet, a success or \
an empty state); a component the tool wrote itself, wherever the thing it draws appears again; and the names, \
prices, dates and other facts that repeat. One item per recurring decision, named by what it is, not by a screen.

An item passes when every screen that makes the decision makes it the same way: the same component with the same \
variant, the same wording, the same value, and a thing built once is used again where it recurs instead of being \
built a second time. A difference the brief asks for, such as another state of the same screen, is not an \
inconsistency. Do not grade whether a decision is good, only whether it is kept."""

    def not_applicable(self, members: list[Screen], ds: DesignSystem) -> str | None:
        return ONE_SCREEN if len(members) < 2 else None
