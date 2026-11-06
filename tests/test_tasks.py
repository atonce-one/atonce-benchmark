import json
import shutil
from pathlib import Path

import pytest

from benchmark.cli import run_score
from benchmark.tasks import load_manifest, load_tasks, split_front_matter

BRIEF = "---\ncategory: flow\n---\nDesign a five-screen cancellation flow.\n"


def _task_set(root: Path) -> Path:
    tasks = root / "tasks"
    (tasks / "cancel_flow").mkdir(parents=True)
    (tasks / "cancel_flow" / "brief.md").write_text(BRIEF)
    (tasks / "cancel_flow" / "reference.png").write_bytes(b"png")
    (tasks / "home").mkdir()
    (tasks / "home" / "brief.md").write_text("---\ncategory: screen\n---\nDesign the home screen.\n")
    (tasks / "search").mkdir()
    (tasks / "search" / "brief.md").write_text("---\ncategory: screen\n---\nDesign the search screen.\n")
    return tasks


def _runs(root: Path, ds_root: Path) -> Path:
    runs = root / "runs" / "fixture"
    good, bad = ds_root / "generations" / "u" / "good.tsx", ds_root / "generations" / "u" / "bad.tsx"
    for target, source in (("cancel_flow/1/a.tsx", good), ("cancel_flow/2/b.tsx", bad), ("home/1/c.tsx", bad)):
        (runs / target).parent.mkdir(parents=True)
        shutil.copy(source, runs / target)
    (runs / "manifest.json").write_text(json.dumps({"version": "1.2.3", "model": "m", "date": "2026-11-06"}))
    return runs


def test_a_task_is_its_brief_its_category_and_its_attachments(tmp_path: Path):
    tasks = load_tasks(_task_set(tmp_path))
    assert list(tasks) == ["cancel_flow", "home", "search"]
    assert tasks["cancel_flow"].category == "flow"
    assert tasks["cancel_flow"].prompt == "Design a five-screen cancellation flow."
    assert tasks["cancel_flow"].attachments == ("reference.png",)
    assert tasks["home"].attachments == ()


def test_front_matter_is_required_to_name_a_category(tmp_path: Path):
    assert split_front_matter("no front matter") == ({}, "no front matter")
    with pytest.raises(ValueError, match="not closed"):
        split_front_matter("---\ncategory: x\nbody")
    (tmp_path / "t").mkdir()
    (tmp_path / "t" / "brief.md").write_text("Just a prompt.")
    with pytest.raises(ValueError, match="category"):
        load_tasks(tmp_path)


def test_the_mean_is_taken_per_trial_then_per_task(ds_root: Path, tmp_path: Path):
    tasks, runs = _task_set(tmp_path), _runs(tmp_path, ds_root)
    text = run_score(ds_root, runs, "fixture", tmp_path / "out", tasks)
    report = json.loads((tmp_path / "out" / "fixture" / "report.json").read_text())
    assert report["tasks"]["cancel_flow"]["metrics"]["import_resolution"] == 0.75
    assert report["tasks"]["home"]["metrics"]["import_resolution"] == 0.5
    assert report["metrics"]["import_resolution"]["mean"] == 0.625
    assert report["metrics"]["import_resolution"]["scored"] == 3
    assert report["tasks_without_runs"] == ["search"]
    assert report["manifest"] == {"version": "1.2.3", "model": "m", "date": "2026-11-06", "notes": ""}
    assert "| cancel_flow | flow | 2 |" in text
    assert "Tasks without runs: search" in text
    assert load_manifest(tmp_path) is None


def test_a_run_folder_must_name_a_task(ds_root: Path, tmp_path: Path):
    tasks, runs = _task_set(tmp_path), _runs(tmp_path, ds_root)
    (runs / "unknown" / "1").mkdir(parents=True)
    shutil.copy(ds_root / "generations" / "u" / "good.tsx", runs / "unknown" / "1" / "x.tsx")
    with pytest.raises(ValueError, match="unknown is not a task"):
        run_score(ds_root, runs, "fixture", tmp_path / "out", tasks)
