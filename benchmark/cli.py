import argparse
import json
from dataclasses import asdict
from pathlib import Path

from anthropic import Anthropic, AnthropicError

from benchmark.catalog import COMPONENTS_DIR, DesignSystem, screen_paths
from benchmark.gallery import write_gallery
from benchmark.markup import parse_screen
from benchmark.report import (
    ScreenReport,
    Summary,
    aggregate,
    by_task,
    failed_trials,
    macro_means,
    markdown,
    metric_names,
    screen_reports,
    task_summaries,
    tasks_markdown,
    with_trials,
)
from benchmark.scorers import SCORERS, Scorer
from benchmark.scorers.judge import Judge, JudgeContext
from benchmark.scorers.judge_config import JudgeConfig, load_judge_config
from benchmark.screen import ScreenParser
from benchmark.tasks import Manifest, Task, load_manifest, load_tasks, trial_dirs

COMMAND_SCORE = "score"
COMMAND_GALLERY = "gallery"
REPORT_JSON = "report.json"
REPORT_MD = "report.md"
SCREENS_DIR = "screens"
JUDGMENTS_DIR = "judgments"
JUDGE_NEEDS_TASKS = "--judge needs --tasks: a judgment is made per task and trial"
NO_CREDENTIALS = "--judge needs credentials for the Claude API: set ANTHROPIC_API_KEY"
JSON_SUFFIX = ".json"


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="benchmark")
    commands = parser.add_subparsers(dest="command", required=True)
    score = commands.add_parser(COMMAND_SCORE, help="score every screen under a directory against a design system")
    score.add_argument("--ds", type=Path, required=True, help="design system root (components/, styles/build.css)")
    score.add_argument(
        "--screens", type=Path, required=True, help="directory whose *.tsx and *.dc.html files are the screens"
    )
    score.add_argument("--system", required=True, help="the system under test that generated the screens, e.g. atonce")
    score.add_argument(
        "--out", type=Path, required=True, help="directory that receives <system>/report.json and report.md"
    )
    score.add_argument(
        "--tasks", type=Path, help="task set; the screens directory is then read as <task>/<trial>/ folders of screens"
    )
    score.add_argument(
        "--judge", action="store_true", help="also score the metrics of judge.yaml; needs --tasks and an API key"
    )
    gallery = commands.add_parser(COMMAND_GALLERY, help="write one page with every screenshot of a run")
    gallery.add_argument("run", type=Path, help="run folder, read as <system>/<task>/<trial>/")
    return parser


def run_score(
    ds_dir: Path,
    screens_dir: Path,
    system: str,
    out: Path,
    tasks_dir: Path | None = None,
    judge_client: Anthropic | None = None,
    judge_config: JudgeConfig | None = None,
) -> str:
    for folder in (ds_dir / COMPONENTS_DIR, screens_dir):
        if not folder.is_dir():
            raise ValueError(f"{folder} is not a folder")
    ds = DesignSystem.load(ds_dir)
    tasks = None if tasks_dir is None else load_tasks(tasks_dir)
    # why: a manifest or a folder name that cannot be read should stop the run before the judge is paid
    manifest = None if tasks is None else load_manifest(screens_dir)
    trials = [] if tasks is None else trial_dirs(screens_dir, tasks)
    target = out / system
    config = None if judge_client is None else judge_config or load_judge_config()
    scorers = _scorers(tasks, screens_dir, target / JUDGMENTS_DIR, judge_client, config)
    parser = ScreenParser()
    screens = [parse_screen(path, parser) for path in screen_paths(screens_dir)]
    scores = {scorer.name: scorer.score(screens, ds) for scorer in scorers}
    reports = screen_reports(screens_dir, scores)
    if tasks is not None:
        reports = with_trials(reports, trials, () if config is None else config.metrics_of_requirements())
    if not reports:
        raise ValueError(f"{screens_dir} holds no screen")
    summary = aggregate(reports)
    document: dict[str, object] = {"system": system, "screens": len(screens)}
    if config is not None:
        document["judge_model"] = config.model
    text = ""
    if tasks is not None:
        summary, text = _with_tasks(reports, summary, manifest, tasks, document)
    document["metrics"] = summary
    for report in reports:
        destination = (target / SCREENS_DIR / report.screen).with_suffix(JSON_SUFFIX)
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_text(json.dumps(report.as_dict(), ensure_ascii=False, indent=2))
    (target / REPORT_JSON).write_text(json.dumps(document, indent=2))
    text = markdown(system, summary, len(screens)) + text
    (target / REPORT_MD).write_text(text)
    return text


# why: the SDK reports missing credentials as a TypeError and only at the first request, so one free call
# before any scoring turns that, a wrong key and an unknown model into an error at the start of the run
def judge_client(model: str) -> Anthropic:
    client = Anthropic()
    try:
        client.models.retrieve(model)
    except TypeError as error:
        raise ValueError(NO_CREDENTIALS) from error
    return client


def _scorers(
    tasks: dict[str, Task] | None,
    screens_dir: Path,
    judgments_dir: Path,
    client: Anthropic | None,
    config: JudgeConfig | None,
) -> tuple[Scorer, ...]:
    if client is None or config is None:
        return SCORERS
    if tasks is None:
        raise ValueError(JUDGE_NEEDS_TASKS)
    taken = sorted({scorer.name for scorer in SCORERS} & set(config.metrics))
    if taken:
        raise ValueError(f"judge.yaml names a scripted metric: {', '.join(taken)}")
    context = JudgeContext(tasks, screens_dir, judgments_dir, client)
    return SCORERS + tuple(Judge(name, config, context) for name in config.metrics)


def _with_tasks(
    reports: list[ScreenReport],
    summary: Summary,
    manifest: Manifest | None,
    tasks: dict[str, Task],
    document: dict[str, object],
) -> tuple[Summary, str]:
    by_tasks = task_summaries(by_task(reports, tasks), tasks, metric_names(reports))
    without_runs = sorted(set(tasks) - set(by_tasks))
    failed = failed_trials(reports)
    document["manifest"] = None if manifest is None else asdict(manifest)
    document["tasks"] = {task: asdict(row) for task, row in by_tasks.items()}
    document["tasks_without_runs"] = without_runs
    document["trials_without_a_screen"] = failed
    return macro_means(summary, by_tasks), tasks_markdown(by_tasks, metric_names(reports), without_runs, failed)


def main() -> None:
    parser = build_parser()
    args = parser.parse_args()
    try:
        if args.command == COMMAND_GALLERY:
            text = write_gallery(args.run)
        else:
            config = load_judge_config() if args.judge else None
            client = None if config is None else judge_client(config.model)
            text = run_score(args.ds, args.screens, args.system, args.out, args.tasks, client, config)
    except (ValueError, AnthropicError) as error:
        parser.error(str(error))
    print(text, end="")
