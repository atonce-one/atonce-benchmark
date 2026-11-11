import abc
from dataclasses import dataclass, field
from pathlib import Path

from anthropic import Anthropic

from benchmark.catalog import DesignSystem
from benchmark.screen import Screen
from benchmark.tasks import Task


@dataclass
class Score:
    value: float | None
    details: list[str] = field(default_factory=list)


Scores = dict[Path, Score]


class Scorer(abc.ABC):
    name: str

    @abc.abstractmethod
    def score(self, screens: list[Screen], ds: DesignSystem) -> Scores: ...


class ScreenScorer(Scorer):
    def score(self, screens: list[Screen], ds: DesignSystem) -> Scores:
        return {screen.path: self.score_screen(screen, ds) for screen in screens}

    @abc.abstractmethod
    def score_screen(self, screen: Screen, ds: DesignSystem) -> Score: ...


@dataclass(frozen=True)
class JudgeContext:
    tasks: dict[str, Task]
    screens_dir: Path
    judgments_dir: Path
    client: Anthropic
    model: str


def ratio(good: int, total: int) -> float | None:
    return None if total == 0 else good / total
