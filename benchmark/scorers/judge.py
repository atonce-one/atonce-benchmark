import base64
import hashlib
import json
from dataclasses import dataclass
from pathlib import Path

from anthropic import Anthropic, transform_schema
from anthropic.types import ImageBlockParam, Message
from pydantic import BaseModel

from benchmark.catalog import SCREEN_SUFFIXES, DesignSystem
from benchmark.scorers.base import Score, Scorer, Scores, ratio
from benchmark.scorers.judge_config import (
    APPLIES_TO,
    ITEMS_REQUIREMENTS,
    REFERENCES,
    Block,
    JudgeConfig,
    MetricConfig,
    requirements_block,
    source_block,
    text_block,
)
from benchmark.screen import Screen
from benchmark.tasks import IMAGE_MEDIA_TYPES, Task, trial_of

END_TURN = "end_turn"
JSON_SUFFIX = ".json"
FILE_TAG = "file"
NOTHING_TO_CHECK = "the judge found nothing to check"


@dataclass(frozen=True)
class JudgeContext:
    tasks: dict[str, Task]
    screens_dir: Path
    judgments_dir: Path
    client: Anthropic


class Check(BaseModel):
    item: str
    passed: bool
    evidence: str


class Verdict(BaseModel):
    checks: list[Check]


class Judgment(BaseModel):
    key: str
    model: str
    input_tokens: int
    output_tokens: int
    checks: list[Check]


class Judge(Scorer):
    def __init__(self, name: str, config: JudgeConfig, context: JudgeContext) -> None:
        self.name = name
        self._metric: MetricConfig = config.metrics[name]
        self._config = config
        self._context = context

    def score(self, screens: list[Screen], ds: DesignSystem) -> Scores:
        trials: dict[tuple[str, str], list[Screen]] = {}
        for screen in screens:
            trial = trial_of(screen.path.relative_to(self._context.screens_dir), self._context.tasks)
            trials.setdefault(trial, []).append(screen)
        scores: Scores = {}
        for (task, trial), members in trials.items():
            score = self._judge(self._context.tasks[task], trial, members, ds)
            scores.update({screen.path: score for screen in members})
        return scores

    def _judge(self, task: Task, trial: str, members: list[Screen], ds: DesignSystem) -> Score:
        reason = APPLIES_TO[self._metric.applies_to](members, ds)
        if reason is not None:
            return Score(None, [reason])
        system = self._config.system_prompt(self._metric)
        fixed = self._metric.items == ITEMS_REQUIREMENTS
        reference = [requirements_block(task)] if fixed else []
        reference += [block for name in self._metric.reference for block in REFERENCES[name](task, ds)]
        content = _content(task, self._context.screens_dir / task.id / trial, reference)
        key = _key(self._config, system, content)
        path = self._context.judgments_dir / self.name / task.id / f"{trial}{JSON_SUFFIX}"
        stored = _stored(path, key)
        if stored is not None:
            return self._score(stored)
        response = self._ask(system, content)
        if response.stop_reason != END_TURN:
            return Score(None, [f"the judge gave no verdict: {response.stop_reason}"])
        judgment = _judgment(response, key)
        if fixed and len(judgment.checks) != len(task.requirements):
            found, expected = len(judgment.checks), len(task.requirements)
            return Score(None, [f"the judge returned {found} checks for {expected} requirements"])
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(judgment.model_dump_json(indent=2))
        return self._score(judgment)

    def _ask(self, system: str, content: list[Block]) -> Message:
        response = self._context.client.messages.create(
            model=self._config.model,
            max_tokens=self._config.max_tokens,
            system=system,
            output_config={
                "effort": self._config.effort,
                "format": {"type": "json_schema", "schema": transform_schema(Verdict)},
            },
            messages=[{"role": "user", "content": content}],
        )
        # why: scores are compared across systems, so a trial judged by another model than the one named in
        # the report would be a different metric under the same name
        if not response.model.startswith(self._config.model):
            raise ValueError(f"the judge was served by {response.model}, not {self._config.model}")
        return response

    def _score(self, judgment: Judgment) -> Score:
        if not judgment.checks:
            return Score(None, [NOTHING_TO_CHECK])
        failed = [check for check in judgment.checks if not check.passed]
        details = [f"{self._metric.failed_label}: {check.item} ({check.evidence})" for check in failed]
        return Score(ratio(len(judgment.checks) - len(failed), len(judgment.checks)), details)


def _judgment(response: Message, key: str) -> Judgment:
    verdict = Verdict.model_validate_json(next(block.text for block in response.content if block.type == "text"))
    return Judgment(
        key=key,
        model=response.model,
        input_tokens=response.usage.input_tokens,
        output_tokens=response.usage.output_tokens,
        checks=verdict.checks,
    )


# why: the model cannot be pinned by sampling parameters, so a judgment is kept and reused for as long as
# everything the judge was given is unchanged; that also lets an interrupted run resume
def _stored(path: Path, key: str) -> Judgment | None:
    if not path.is_file():
        return None
    judgment = Judgment.model_validate_json(path.read_text())
    return judgment if judgment.key == key else None


def _key(config: JudgeConfig, system: str, content: list[Block]) -> str:
    payload = json.dumps([config.model, config.effort, system, content], sort_keys=True)
    return hashlib.sha256(payload.encode()).hexdigest()


def _content(task: Task, trial_dir: Path, reference: list[Block]) -> list[Block]:
    files = sorted(path for suffix in SCREEN_SUFFIXES for path in trial_dir.rglob(f"*{suffix}"))
    return [
        text_block(f"<brief>\n{task.prompt}\n</brief>"),
        *(_image(path) for path in task.attachments),
        *reference,
        *(source_block(FILE_TAG, path, trial_dir) for path in files),
    ]


def _image(path: Path) -> ImageBlockParam:
    data = base64.standard_b64encode(path.read_bytes()).decode()
    return {
        "type": "image",
        "source": {"type": "base64", "media_type": IMAGE_MEDIA_TYPES[path.suffix.lower()], "data": data},
    }
