import argparse
import json
from dataclasses import asdict
from pathlib import Path

from benchmark.catalog import DesignSystem, screen_paths
from benchmark.report import (
    ScreenReport,
    Summary,
    aggregate,
    by_task,
    macro_means,
    markdown,
    metric_names,
    screen_reports,
    task_summaries,
    tasks_markdown,
)
from benchmark.scorers import SCORERS
from benchmark.screen import ScreenParser
from benchmark.tasks import load_manifest, load_tasks

COMMAND_SCORE = "score"
REPORT_JSON = "report.json"
REPORT_MD = "report.md"
SCREENS_DIR = "screens"
JSON_SUFFIX = ".json"


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="benchmark")
    commands = parser.add_subparsers(dest="command", required=True)
    score = commands.add_parser(COMMAND_SCORE, help="score every screen under a directory against a design system")
    score.add_argument("--ds", type=Path, required=True, help="design system root (components/, styles/build.css)")
    score.add_argument("--screens", type=Path, required=True, help="directory whose *.tsx files are the screens")
    score.add_argument("--system", required=True, help="the system under test that generated the screens, e.g. atonce")
    score.add_argument(
        "--out", type=Path, required=True, help="directory that receives <system>/report.json and report.md"
    )
    score.add_argument(
        "--tasks", type=Path, help="task set; the screens directory is then read as <task>/<trial>/*.tsx"
    )
    return parser


def run_score(ds_dir: Path, screens_dir: Path, system: str, out: Path, tasks_dir: Path | None = None) -> str:
    ds = DesignSystem.load(ds_dir)
    parser = ScreenParser()
    screens = [parser.parse(path) for path in screen_paths(screens_dir)]
    scores = {scorer.name: scorer.score(screens, ds) for scorer in SCORERS}
    reports = screen_reports(screens_dir, scores)
    summary = aggregate(reports)
    document: dict[str, object] = {"system": system, "screens": len(reports)}
    text = ""
    if tasks_dir is not None:
        summary, text = _with_tasks(reports, summary, screens_dir, tasks_dir, document)
    document["metrics"] = summary
    target = out / system
    for report in reports:
        destination = (target / SCREENS_DIR / report.screen).with_suffix(JSON_SUFFIX)
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_text(json.dumps(report.as_dict(), ensure_ascii=False, indent=2))
    (target / REPORT_JSON).write_text(json.dumps(document, indent=2))
    text = markdown(system, summary, len(reports)) + text
    (target / REPORT_MD).write_text(text)
    return text


def _with_tasks(
    reports: list[ScreenReport], summary: Summary, screens_dir: Path, tasks_dir: Path, document: dict[str, object]
) -> tuple[Summary, str]:
    tasks = load_tasks(tasks_dir)
    by_tasks = task_summaries(by_task(reports, tasks), tasks, metric_names(reports))
    without_runs = sorted(set(tasks) - set(by_tasks))
    manifest = load_manifest(screens_dir)
    document["manifest"] = None if manifest is None else asdict(manifest)
    document["tasks"] = {task: asdict(row) for task, row in by_tasks.items()}
    document["tasks_without_runs"] = without_runs
    return macro_means(summary, by_tasks), tasks_markdown(by_tasks, metric_names(reports), without_runs)


def main() -> None:
    parser = build_parser()
    args = parser.parse_args()
    try:
        text = run_score(args.ds, args.screens, args.system, args.out, args.tasks)
    except ValueError as error:
        parser.error(str(error))
    print(text, end="")
