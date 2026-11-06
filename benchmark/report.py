from dataclasses import asdict, dataclass
from pathlib import Path
from statistics import mean

from benchmark.scorers import Score

MEAN = "mean"
COVERAGE = "coverage"
SCORED = "scored"
NOT_APPLICABLE = "not_applicable"
NA = "n/a"


@dataclass
class ScreenReport:
    screen: str
    scores: dict[str, Score]

    def as_dict(self) -> dict[str, object]:
        return {"screen": self.screen, "scores": {name: asdict(score) for name, score in self.scores.items()}}


def screen_reports(screens_dir: Path, scores_by_metric: dict[str, dict[Path, Score]]) -> list[ScreenReport]:
    paths = sorted({path for scores in scores_by_metric.values() for path in scores})
    return [
        ScreenReport(
            str(path.relative_to(screens_dir)), {name: scores[path] for name, scores in scores_by_metric.items()}
        )
        for path in paths
    ]


def aggregate(reports: list[ScreenReport]) -> dict[str, dict[str, float | int | None]]:
    metrics = list(dict.fromkeys(name for report in reports for name in report.scores))
    summary: dict[str, dict[str, float | int | None]] = {}
    for name in metrics:
        values = [score.value for report in reports if (score := report.scores.get(name)) is not None]
        scored = [value for value in values if value is not None]
        summary[name] = {
            MEAN: mean(scored) if scored else None,
            COVERAGE: len(scored) / len(values),
            SCORED: len(scored),
            NOT_APPLICABLE: len(values) - len(scored),
        }
    return summary


def _cell(value: float | int | None) -> str:
    if value is None:
        return NA
    return f"{value:.3f}" if isinstance(value, float) else str(value)


def markdown(system: str, summary: dict[str, dict[str, float | int | None]], screens: int) -> str:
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
