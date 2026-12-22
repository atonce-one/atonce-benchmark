from benchmark.catalog import ROLE_SECTION, STICKY, DesignSystem
from benchmark.resolve import ResolvedImport, resolve_imports, resolved_for_tag
from benchmark.scorers.base import Score, ScreenScorer, ratio
from benchmark.screen import FRAGMENT_TAGS, Screen

FIXED_CHECKS = 3


class PageContractScorer(ScreenScorer):
    name = "page_contract"

    def score_screen(self, screen: Screen, ds: DesignSystem) -> Score:
        details: list[str] = []
        if screen.root_tag not in FRAGMENT_TAGS:
            details.append(f"the page returns <{screen.root_tag}> instead of a flat fragment")
        resolved = resolve_imports(screen, ds)
        # why: a custom component carries no catalog role, so its placement is the custom_components metric's business
        children = [tag for tag in screen.root_children if not _is_custom_component(tag, screen, resolved)]
        for tag in children:
            if tag != STICKY and ds.role(tag) != ROLE_SECTION:
                details.append(f"<{tag}> is a direct child of the page but is not a section")
        # why: an artboard is markup and exports nothing, so the export rule is not one of its checks
        if not screen.markup and (screen.default_export or len(screen.named_exports) != 1):
            details.append(
                f"exports: {len(screen.named_exports)} named, default={screen.default_export}; one named export expected"
            )
        styled = [element for element in screen.elements if element.styled]
        if styled:
            details.append(f"inline style on {len(styled)} element(s), first at L{styled[0].line}")
        total = FIXED_CHECKS - screen.markup + len(children)
        return Score(ratio(total - len(details), total), details)


def _is_custom_component(tag: str, screen: Screen, resolved: tuple[ResolvedImport, ...]) -> bool:
    item = resolved_for_tag(screen, resolved, tag)
    return item is not None and item.is_custom
