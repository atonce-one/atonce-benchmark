from pathlib import Path

from benchmark.catalog import TSX_SUFFIX, DesignSystem
from benchmark.scorers.judge import Block, Judge, source_block
from benchmark.screen import Screen
from benchmark.tasks import Task

BACKTICK = "`"


class TaskCompletionJudge(Judge):
    name = "task_completion"
    failed = "not met"
    instructions = """List as items every requirement the brief states, in the brief's order: each screen or state \
it asks for, each element it names on a screen, and each explicit constraint. One item per requirement, in the \
brief's own words, so that another grader reading the same brief would write the same list. Do not add \
requirements the brief does not state, and do not grade visual taste.

An item passes when the code as written renders or does what the brief asks. A comment, a placeholder, an empty \
section or a value that is never shown does not count. When the brief allows a choice, such as "5 to 6 screens" or \
"a banner or card", any allowed option passes. When a <reference_page> block is present, the brief builds on that \
page of the design system: judge requirements such as "keep its layout" against it."""

    def not_applicable(self, members: list[Screen], ds: DesignSystem) -> str | None:
        return None

    def reference(self, task: Task, ds: DesignSystem) -> list[Block]:
        return [source_block("reference_page", page, ds.root) for page in _reference_pages(task.prompt, ds)]


# why: a refill brief names the page it starts from in backticks, and "keep its layout" cannot be judged
# without that page
def _reference_pages(prompt: str, ds: DesignSystem) -> list[Path]:
    names = [name for name in dict.fromkeys(prompt.split(BACKTICK)[1::2]) if name.isidentifier()]
    return [page for name in names if (page := ds.root / f"{name}{TSX_SUFFIX}").is_file()]
