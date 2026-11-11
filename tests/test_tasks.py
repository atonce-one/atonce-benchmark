import json
import shutil
from pathlib import Path

import pytest

from benchmark.cli import run_score
from benchmark.tasks import load_manifest, load_tasks, split_front_matter


def test_a_task_is_its_brief_its_category_and_its_attachments(tasks_dir: Path):
    tasks = load_tasks(tasks_dir)
    assert list(tasks) == ["cancel_flow", "home", "search"]
    assert tasks["cancel_flow"].category == "flow"
    assert tasks["cancel_flow"].prompt == "Design a five-screen cancellation flow."
    assert tasks["cancel_flow"].attachments == (tasks_dir / "cancel_flow" / "reference.png",)
    assert tasks["home"].attachments == ()


def test_front_matter_is_required_to_name_a_category(tmp_path: Path):
    assert split_front_matter("no front matter") == ({}, "no front matter")
    with pytest.raises(ValueError, match="not closed"):
        split_front_matter("---\ncategory: x\nbody")
    (tmp_path / "t").mkdir()
    (tmp_path / "t" / "brief.md").write_text("Just a prompt.")
    with pytest.raises(ValueError, match="category"):
        load_tasks(tmp_path)


def test_the_mean_is_taken_per_trial_then_per_task(ds_root: Path, tasks_dir: Path, runs_dir: Path, tmp_path: Path):
    text = run_score(ds_root, runs_dir, "fixture", tmp_path / "out", tasks_dir)
    report = json.loads((tmp_path / "out" / "fixture" / "report.json").read_text())
    assert report["tasks"]["cancel_flow"]["metrics"]["import_resolution"] == 0.75
    assert report["tasks"]["home"]["metrics"]["import_resolution"] == 0.5
    assert report["metrics"]["import_resolution"]["mean"] == 0.625
    assert report["metrics"]["import_resolution"]["scored"] == 3
    assert report["tasks"]["cancel_flow"]["metrics"]["compile_rate"] == 0.5
    assert report["tasks"]["home"]["metrics"]["compile_rate"] == 0.0
    assert report["tasks_without_runs"] == ["search"]
    assert report["manifest"] == {"version": "1.2.3", "model": "m", "date": "2026-11-06", "notes": ""}
    assert "judge_model" not in report
    assert "task_completion" not in report["metrics"]
    assert "| cancel_flow | flow | 2 |" in text
    assert "Tasks without runs: search" in text
    assert load_manifest(tmp_path) is None


def test_a_run_folder_must_name_a_task(ds_root: Path, tasks_dir: Path, runs_dir: Path, tmp_path: Path):
    (runs_dir / "unknown" / "1").mkdir(parents=True)
    shutil.copy(ds_root / "generations" / "u" / "good.tsx", runs_dir / "unknown" / "1" / "x.tsx")
    with pytest.raises(ValueError, match="unknown is not a task"):
        run_score(ds_root, runs_dir, "fixture", tmp_path / "out", tasks_dir)


def test_a_manifest_must_name_the_version_the_model_and_the_date(tmp_path: Path):
    (tmp_path / "manifest.json").write_text('{"version": "1.2.3"}')
    with pytest.raises(ValueError, match="version, model and date"):
        load_manifest(tmp_path)
