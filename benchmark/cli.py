import argparse
import json
from pathlib import Path

from benchmark.catalog import DesignSystem, screen_paths
from benchmark.report import aggregate, markdown, screen_reports
from benchmark.scorers import SCORERS
from benchmark.screen import ScreenParser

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
    return parser


def run_score(ds_dir: Path, screens_dir: Path, system: str, out: Path) -> str:
    ds = DesignSystem.load(ds_dir)
    parser = ScreenParser()
    screens = [parser.parse(path) for path in screen_paths(screens_dir)]
    scores = {scorer.name: scorer.score(screens, ds) for scorer in SCORERS}
    reports = screen_reports(screens_dir, scores)
    summary = aggregate(reports)
    target = out / system
    for report in reports:
        destination = (target / SCREENS_DIR / report.screen).with_suffix(JSON_SUFFIX)
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_text(json.dumps(report.as_dict(), ensure_ascii=False, indent=2))
    (target / REPORT_JSON).write_text(
        json.dumps({"system": system, "screens": len(reports), "metrics": summary}, indent=2)
    )
    text = markdown(system, summary, len(reports))
    (target / REPORT_MD).write_text(text)
    return text


def main() -> None:
    args = build_parser().parse_args()
    print(run_score(args.ds, args.screens, args.system, args.out), end="")
