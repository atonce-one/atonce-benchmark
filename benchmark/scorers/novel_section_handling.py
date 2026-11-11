from benchmark.catalog import DesignSystem
from benchmark.resolve import resolve_imports
from benchmark.scorers.component_reuse import KIND_CUSTOM_COMPONENT, KIND_RAW, element_kind
from benchmark.scorers.judge import Block, Judge, text_block
from benchmark.screen import FRAGMENT_TAGS, Screen
from benchmark.tasks import Task

NOTHING_BUILT = "the trial built nothing of its own"
SELF_BUILT = (KIND_RAW, KIND_CUSTOM_COMPONENT)
CATALOG_TAG = "design_system_components"


class NovelSectionHandlingJudge(Judge):
    name = "novel_section_handling"
    failed = "not built from the design system"
    instructions = """This metric asks what the tool did where the design system had no ready section. The \
<design_system_components> block lists every component of the design system with its one-line description. List as \
items everything the tool built itself: each component under components/, and each block of raw HTML on a screen \
that stands in for a section. Name an item by its component name, or by the file and what the block is. Leave out a \
component that a screen imports but whose source is not among the files; it cannot be judged.

An item passes when both hold. It was needed: no component in the list does this job, so building one was the \
right call and not a second version of something the design system has. And it is built from the design system: \
where it shows a button, an icon, an avatar, a badge, a poster or anything else the list has a component for, it \
uses that component instead of drawing its own. Raw HTML that only arranges design-system components is fine."""

    def not_applicable(self, members: list[Screen], ds: DesignSystem) -> str | None:
        return None if any(_built_something(screen, ds) for screen in members) else NOTHING_BUILT

    def reference(self, task: Task, ds: DesignSystem) -> list[Block]:
        lines = [f"{name}: {description}" for name, description in sorted(ds.descriptions.items())]
        return [text_block("\n".join([f"<{CATALOG_TAG}>", *lines, f"</{CATALOG_TAG}>"]))]


def _built_something(screen: Screen, ds: DesignSystem) -> bool:
    resolved = resolve_imports(screen, ds)
    tags = [element.tag for element in screen.elements if element.tag not in FRAGMENT_TAGS]
    return any(element_kind(tag, screen, resolved) in SELF_BUILT for tag in tags)
