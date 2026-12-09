from pathlib import Path

from benchmark.catalog import TSX_SUFFIX, DesignSystem
from benchmark.scorers.judge import Block, Judge, source_block, text_block
from benchmark.screen import Screen
from benchmark.tasks import Task

BACKTICK = "`"
REQUIREMENTS_TAG = "requirements"


class TaskCompletionJudge(Judge):
    name = "task_completion"
    failed = "not met"
    instructions = """The <requirements> block lists what the brief asks for, one numbered requirement per line. \
The list is fixed for this brief and is the same for every tool. Return exactly one item per requirement, in the \
listed order, with the requirement's text as the item. Do not add, merge, split or drop requirements, and do not \
grade visual taste.

An item passes when the code as written renders or does what the requirement asks, on whichever screen it appears. \
A comment, a placeholder, an empty section or a value that is never shown does not count. When the requirement \
allows a choice, such as "5 to 6 screens" or "a banner or card", any allowed option passes. A requirement that a \
picture is an asset of the design system passes when the screen shows it by an asset URL or asset path of the \
design system, and fails for an external link, a placeholder or a drawing of the tool's own; whether that asset \
exists is scored by another metric. When a <reference_page> block is present, the brief builds on that page of the \
design system: judge requirements such as "the same sections in the same order" against it."""

    def not_applicable(self, members: list[Screen], ds: DesignSystem) -> str | None:
        return None

    def reference(self, task: Task, ds: DesignSystem) -> list[Block]:
        lines = [f"{number}. {text}" for number, text in enumerate(task.requirements, start=1)]
        requirements = text_block("\n".join([f"<{REQUIREMENTS_TAG}>", *lines, f"</{REQUIREMENTS_TAG}>"]))
        return [
            requirements,
            *(source_block("reference_page", page, ds.root) for page in _reference_pages(task.prompt, ds)),
        ]

    def expected_checks(self, task: Task) -> int | None:
        return len(task.requirements)


# why: a refill brief names the page it starts from in backticks, and "keep its layout" cannot be judged
# without that page
def _reference_pages(prompt: str, ds: DesignSystem) -> list[Path]:
    names = [name for name in dict.fromkeys(prompt.split(BACKTICK)[1::2]) if name.isidentifier()]
    return [page for name in names if (page := ds.root / f"{name}{TSX_SUFFIX}").is_file()]
