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
    assert tasks["home"].requirements == ("a reason picker", "a Continue button", "a retention offer")
    (tasks_dir / "home" / "requirements.md").unlink()
    with pytest.raises(ValueError, match="home/requirements.md must list the requirements"):
        load_tasks(tasks_dir)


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


def test_a_trial_without_a_screen_counts_as_a_failed_trial(
    ds_root: Path, tasks_dir: Path, runs_dir: Path, tmp_path: Path
):
    (runs_dir / "cancel_flow" / "3").mkdir()
    (runs_dir / "search" / "1" / "components").mkdir(parents=True)
    text = run_score(ds_root, runs_dir, "fixture", tmp_path / "out", tasks_dir)
    report = json.loads((tmp_path / "out" / "fixture" / "report.json").read_text())
    assert report["screens"] == 3
    assert list(report["metrics"])[0] == "trial_success"
    assert report["tasks"]["cancel_flow"]["trials"] == 3
    assert report["tasks"]["cancel_flow"]["metrics"]["trial_success"] == pytest.approx(2 / 3)
    assert report["tasks"]["cancel_flow"]["metrics"]["import_resolution"] == 0.75
    assert report["tasks"]["search"]["metrics"] == {**dict.fromkeys(report["metrics"]), "trial_success": 0.0}
    assert report["metrics"]["trial_success"]["mean"] == pytest.approx((2 / 3 + 1 + 0) / 3)
    assert report["trials_without_a_screen"] == ["cancel_flow/3", "search/1"]
    assert report["tasks_without_runs"] == []
    assert "Trials without a screen: cancel_flow/3, search/1" in text


def test_a_run_without_any_screen_is_an_error(ds_root: Path, tmp_path: Path):
    (tmp_path / "empty").mkdir()
    with pytest.raises(ValueError, match="holds no screen"):
        run_score(ds_root, tmp_path / "empty", "fixture", tmp_path / "out")
    with pytest.raises(ValueError, match="is not a folder"):
        run_score(ds_root, tmp_path / "absent", "fixture", tmp_path / "out")


def test_a_run_folder_must_name_a_task(ds_root: Path, tasks_dir: Path, runs_dir: Path, tmp_path: Path):
    (runs_dir / "unknown" / "1").mkdir(parents=True)
    shutil.copy(ds_root / "screens" / "u" / "good.tsx", runs_dir / "unknown" / "1" / "x.tsx")
    with pytest.raises(ValueError, match="unknown is not a task"):
        run_score(ds_root, runs_dir, "fixture", tmp_path / "out", tasks_dir)


def test_a_manifest_must_name_the_version_the_model_and_the_date(tmp_path: Path):
    (tmp_path / "manifest.json").write_text('{"version": "1.2.3"}')
    with pytest.raises(ValueError, match="version, model and date"):
        load_manifest(tmp_path)
