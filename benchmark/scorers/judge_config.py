from collections.abc import Callable, Mapping
from pathlib import Path
from typing import Literal

import yaml
from anthropic.types import ImageBlockParam, TextBlockParam
from pydantic import BaseModel, ValidationError, field_validator

from benchmark.catalog import TSX_SUFFIX, DesignSystem
from benchmark.resolve import resolve_imports
from benchmark.scorers.component_reuse import KIND_CUSTOM_COMPONENT, KIND_RAW, element_kind
from benchmark.screen import FRAGMENT_TAGS, Screen
from benchmark.tasks import Task

JUDGE_CONFIG = Path(__file__).resolve().parents[2] / "judge.yaml"
BACKTICK = "`"
ONE_SCREEN = "a trial with one screen has nothing to be consistent with"
NOTHING_BUILT = "the trial built nothing of its own"
SELF_BUILT = (KIND_RAW, KIND_CUSTOM_COMPONENT)
REFERENCE_PAGE_TAG = "reference_page"
CATALOG_TAG = "design_system_components"
REQUIREMENTS_TAG = "requirements"
ITEMS_REQUIREMENTS = "requirements"

Block = TextBlockParam | ImageBlockParam


def text_block(text: str) -> TextBlockParam:
    return {"type": "text", "text": text}


def source_block(tag: str, path: Path, root: Path) -> TextBlockParam:
    return text_block(f'<{tag} path="{path.relative_to(root).as_posix()}">\n{path.read_text()}\n</{tag}>')


def _every_trial(members: list[Screen], ds: DesignSystem) -> str | None:
    return None


def _several_screens(members: list[Screen], ds: DesignSystem) -> str | None:
    return ONE_SCREEN if len(members) < 2 else None


def _self_built_parts(members: list[Screen], ds: DesignSystem) -> str | None:
    return None if any(_built_something(screen, ds) for screen in members) else NOTHING_BUILT


def _built_something(screen: Screen, ds: DesignSystem) -> bool:
    resolved = resolve_imports(screen, ds)
    tags = [element.tag for element in screen.elements if element.tag not in FRAGMENT_TAGS]
    return any(element_kind(tag, screen, resolved) in SELF_BUILT for tag in tags)


# why: a refill brief names the page it starts from in backticks, and "keep its layout" cannot be judged
# without that page
def _pages_named_in_the_brief(task: Task, ds: DesignSystem) -> list[Block]:
    names = [name for name in dict.fromkeys(task.prompt.split(BACKTICK)[1::2]) if name.isidentifier()]
    pages = [page for name in names if (page := ds.root / f"{name}{TSX_SUFFIX}").is_file()]
    return [source_block(REFERENCE_PAGE_TAG, page, ds.root) for page in pages]


def requirements_block(task: Task) -> Block:
    lines = [f"{number}. {text}" for number, text in enumerate(task.requirements, start=1)]
    return text_block("\n".join([f"<{REQUIREMENTS_TAG}>", *lines, f"</{REQUIREMENTS_TAG}>"]))


def _design_system_components(task: Task, ds: DesignSystem) -> list[Block]:
    lines = [f"{name}: {description}" for name, description in sorted(ds.descriptions.items())]
    return [text_block("\n".join([f"<{CATALOG_TAG}>", *lines, f"</{CATALOG_TAG}>"]))]


# why: judge.yaml picks these by name; each answers with the reason a trial is not judged, or None
APPLIES_TO: dict[str, Callable[[list[Screen], DesignSystem], str | None]] = {
    "every_trial": _every_trial,
    "trials_with_several_screens": _several_screens,
    "trials_with_self_built_parts": _self_built_parts,
}
REFERENCES: dict[str, Callable[[Task, DesignSystem], list[Block]]] = {
    "pages_named_in_the_brief": _pages_named_in_the_brief,
    "design_system_components": _design_system_components,
}


class MetricConfig(BaseModel, extra="forbid"):
    rubric: str
    failed_label: str
    applies_to: str
    reference: list[str]
    # why: with "requirements" the items are the task's requirements.md, the same for every tool: the judge
    # gets the list, must answer one check per line, and a trial without a screen met none of them
    items: Literal["listed_by_the_judge", "requirements"] = "listed_by_the_judge"

    @field_validator("applies_to")
    @classmethod
    def _known_rule(cls, value: str) -> str:
        return _one_of(value, APPLIES_TO)

    @field_validator("reference")
    @classmethod
    def _known_references(cls, value: list[str]) -> list[str]:
        return [_one_of(name, REFERENCES) for name in value]


class JudgeConfig(BaseModel, extra="forbid"):
    model: str
    effort: Literal["low", "medium", "high", "xhigh", "max"]
    max_tokens: int
    preamble: str
    closing: str
    metrics: dict[str, MetricConfig]

    def metrics_of_requirements(self) -> tuple[str, ...]:
        return tuple(name for name, metric in self.metrics.items() if metric.items == ITEMS_REQUIREMENTS)

    def system_prompt(self, metric: MetricConfig) -> str:
        return "\n\n".join(part.strip() for part in (self.preamble, metric.rubric, self.closing))


def load_judge_config(path: Path = JUDGE_CONFIG) -> JudgeConfig:
    try:
        return JudgeConfig.model_validate(yaml.safe_load(path.read_text()))
    except (OSError, yaml.YAMLError, ValidationError) as error:
        raise ValueError(f"{path}: {error}") from error


def _one_of(name: str, table: Mapping[str, object]) -> str:
    if name not in table:
        raise ValueError(f"{name!r} is not one of: {', '.join(table)}")
    return name
