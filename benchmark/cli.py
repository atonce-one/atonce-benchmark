import argparse
import json
from dataclasses import asdict
from pathlib import Path

from anthropic import Anthropic, AnthropicError

from benchmark.catalog import DesignSystem, screen_paths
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
from benchmark.scorers import JUDGES, SCORERS, JudgeContext, Scorer
from benchmark.scorers.task_completion import TaskCompletionJudge
from benchmark.screen import ScreenParser
from benchmark.tasks import Manifest, Task, load_manifest, load_tasks, trial_dirs

COMMAND_SCORE = "score"
REPORT_JSON = "report.json"
REPORT_MD = "report.md"
SCREENS_DIR = "screens"
JUDGMENTS_DIR = "judgments"
DEFAULT_JUDGE_MODEL = "claude-opus-5-5"
JUDGE_NEEDS_TASKS = "--judge needs --tasks: a judgment is made per task and trial"
NO_CREDENTIALS = "--judge needs credentials for the Claude API: set ANTHROPIC_API_KEY"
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
    score.add_argument(
        "--judge", action="store_true", help="also score the judged metrics with an LLM; needs --tasks and an API key"
    )
    score.add_argument("--judge-model", default=DEFAULT_JUDGE_MODEL, help="the model that judges, one per comparison")
    return parser


def run_score(
    ds_dir: Path,
    screens_dir: Path,
    system: str,
    out: Path,
    tasks_dir: Path | None = None,
    judge_client: Anthropic | None = None,
    judge_model: str = DEFAULT_JUDGE_MODEL,
) -> str:
    ds = DesignSystem.load(ds_dir)
    if not screens_dir.is_dir():
        raise ValueError(f"{screens_dir} is not a folder")
    tasks = None if tasks_dir is None else load_tasks(tasks_dir)
    # why: a manifest or a folder name that cannot be read should stop the run before the judge is paid
    manifest = None if tasks is None else load_manifest(screens_dir)
    trials = [] if tasks is None else trial_dirs(screens_dir, tasks)
    target = out / system
    scorers = _scorers(tasks, screens_dir, target / JUDGMENTS_DIR, judge_client, judge_model)
    parser = ScreenParser()
    screens = [parser.parse(path) for path in screen_paths(screens_dir)]
    scores = {scorer.name: scorer.score(screens, ds) for scorer in scorers}
    reports = screen_reports(screens_dir, scores)
    if tasks is not None:
        reports = with_trials(reports, trials, (TaskCompletionJudge.name,) if judge_client is not None else ())
    if not reports:
        raise ValueError(f"{screens_dir} holds no screen")
    summary = aggregate(reports)
    document: dict[str, object] = {"system": system, "screens": len(screens)}
    if judge_client is not None:
        document["judge_model"] = judge_model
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
    tasks: dict[str, Task] | None, screens_dir: Path, judgments_dir: Path, client: Anthropic | None, model: str
) -> tuple[Scorer, ...]:
    if client is None:
        return SCORERS
    if tasks is None:
        raise ValueError(JUDGE_NEEDS_TASKS)
    context = JudgeContext(tasks, screens_dir, judgments_dir, client, model)
    return SCORERS + tuple(judge(context) for judge in JUDGES)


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
        client = judge_client(args.judge_model) if args.judge else None
        text = run_score(args.ds, args.screens, args.system, args.out, args.tasks, client, args.judge_model)
    except (ValueError, AnthropicError) as error:
        parser.error(str(error))
    print(text, end="")
