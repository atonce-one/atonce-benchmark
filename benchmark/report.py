from dataclasses import asdict, dataclass
from pathlib import Path
from statistics import mean

from benchmark.scorers import Score
from benchmark.tasks import TRIAL_DEPTH, Task, trial_of

MEAN = "mean"
COVERAGE = "coverage"
SCORED = "scored"
NOT_APPLICABLE = "not_applicable"
NA = "n/a"
TRIAL_SUCCESS = "trial_success"
NO_SCREEN = "(no screen)"
NO_SCREEN_DETAIL = "the trial produced no screen"
PRODUCED = 1.0
FAILED = 0.0

Summary = dict[str, dict[str, float | int | None]]


@dataclass
class ScreenReport:
    screen: str
    scores: dict[str, Score]

    def as_dict(self) -> dict[str, object]:
        return {"screen": self.screen, "scores": {name: asdict(score) for name, score in self.scores.items()}}


@dataclass(frozen=True)
class TaskSummary:
    category: str
    trials: int
    metrics: dict[str, float | None]


def screen_reports(screens_dir: Path, scores_by_metric: dict[str, dict[Path, Score]]) -> list[ScreenReport]:
    paths = sorted({path for scores in scores_by_metric.values() for path in scores})
    return [
        ScreenReport(
            str(path.relative_to(screens_dir)), {name: scores[path] for name, scores in scores_by_metric.items()}
        )
        for path in paths
    ]


# why: a trial that produced nothing has no screen to score, so without a row of its own it would vanish
# from every mean and a system would score higher by failing the hard briefs
def with_trials(
    reports: list[ScreenReport], trials: list[tuple[str, str]], zeroed: tuple[str, ...]
) -> list[ScreenReport]:
    """Adds trial_success to every screen, and one report for each trial without a screen, where it and `zeroed` are 0."""
    produced = {Path(report.screen).parts[:TRIAL_DEPTH] for report in reports}
    failed = {name: Score(FAILED, [NO_SCREEN_DETAIL]) for name in (TRIAL_SUCCESS, *zeroed)}
    return [
        *(ScreenReport(report.screen, {TRIAL_SUCCESS: Score(PRODUCED), **report.scores}) for report in reports),
        *(
            ScreenReport(f"{task}/{trial}/{NO_SCREEN}", dict(failed))
            for task, trial in trials
            if (task, trial) not in produced
        ),
    ]


def failed_trials(reports: list[ScreenReport]) -> list[str]:
    return [str(Path(report.screen).parent) for report in reports if Path(report.screen).name == NO_SCREEN]


def metric_names(reports: list[ScreenReport]) -> list[str]:
    return list(dict.fromkeys(name for report in reports for name in report.scores))


def aggregate(reports: list[ScreenReport]) -> Summary:
    summary: Summary = {}
    for name in metric_names(reports):
        values = [score.value for report in reports if (score := report.scores.get(name)) is not None]
        scored = [value for value in values if value is not None]
        summary[name] = {
            MEAN: mean(scored) if scored else None,
            COVERAGE: len(scored) / len(values),
            SCORED: len(scored),
            NOT_APPLICABLE: len(values) - len(scored),
        }
    return summary


# why: a task with ten screens must not outweigh a task with one, so the leaderboard mean is taken per
# trial, then per task, then over tasks; coverage and the counts stay per screen
def by_task(reports: list[ScreenReport], tasks: dict[str, Task]) -> dict[str, dict[str, list[ScreenReport]]]:
    grouped: dict[str, dict[str, list[ScreenReport]]] = {}
    for report in reports:
        task, trial = trial_of(Path(report.screen), tasks)
        grouped.setdefault(task, {}).setdefault(trial, []).append(report)
    return grouped


def task_summaries(
    grouped: dict[str, dict[str, list[ScreenReport]]], tasks: dict[str, Task], metrics: list[str]
) -> dict[str, TaskSummary]:
    summaries: dict[str, TaskSummary] = {}
    for task, trials in grouped.items():
        means = {metric: _mean_over_trials(trials, metric) for metric in metrics}
        summaries[task] = TaskSummary(tasks[task].category, len(trials), means)
    return summaries


def macro_means(summary: Summary, by_tasks: dict[str, TaskSummary]) -> Summary:
    macro: Summary = {}
    for metric, row in summary.items():
        values = [value for task in by_tasks.values() if (value := task.metrics.get(metric)) is not None]
        macro[metric] = {**row, MEAN: mean(values) if values else None}
    return macro


def _mean_over_trials(trials: dict[str, list[ScreenReport]], metric: str) -> float | None:
    values = [value for reports in trials.values() if (value := _mean_over_screens(reports, metric)) is not None]
    return mean(values) if values else None


def _mean_over_screens(reports: list[ScreenReport], metric: str) -> float | None:
    values = [score.value for report in reports if (score := report.scores.get(metric)) and score.value is not None]
    return mean(values) if values else None


def _cell(value: float | int | None) -> str:
    if value is None:
        return NA
    return f"{value:.3f}" if isinstance(value, float) else str(value)


def markdown(system: str, summary: Summary, screens: int) -> str:
    lines = [
        f"# {system}",
        "",
        f"{screens} screen(s)",
        "",
        f"| metric | {MEAN} | {COVERAGE} | {SCORED} | {NA} |",
        "|---|---|---|---|---|",
    ]
    for name, row in summary.items():
        cells = [_cell(row[key]) for key in (MEAN, COVERAGE, SCORED, NOT_APPLICABLE)]
        lines.append(f"| {name} | {' | '.join(cells)} |")
    return "\n".join(lines) + "\n"


def tasks_markdown(
    by_tasks: dict[str, TaskSummary], metrics: list[str], without_runs: list[str], failed: list[str]
) -> str:
    lines = [
        "",
        "## Tasks",
        "",
        f"| task | category | trials | {' | '.join(metrics)} |",
        "|---|---|---|" + "---|" * len(metrics),
    ]
    for task, row in by_tasks.items():
        cells = [_cell(row.metrics.get(metric)) for metric in metrics]
        lines.append(f"| {task} | {row.category} | {row.trials} | {' | '.join(cells)} |")
    if failed:
        lines.extend(["", f"Trials without a screen: {', '.join(failed)}"])
    if without_runs:
        lines.extend(["", f"Tasks without runs: {', '.join(without_runs)}"])
    return "\n".join(lines) + "\n"
