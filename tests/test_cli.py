import json
from pathlib import Path

import pytest

from benchmark.cli import run_score


def test_score_writes_one_json_per_screen_and_a_report(ds_root: Path, tmp_path: Path):
    text = run_score(ds_root, ds_root / "generations", "fixture", tmp_path)
    report = json.loads((tmp_path / "fixture" / "report.json").read_text())
    assert report["screens"] == 5
    assert report["metrics"]["import_resolution"] == {"mean": 0.9, "coverage": 1.0, "scored": 5, "not_applicable": 0}
    assert report["metrics"]["custom_components"]["not_applicable"] == 1
    assert (tmp_path / "fixture" / "screens" / "u" / "good.json").exists()
    assert text.startswith("# fixture\n\n5 screen(s)")
    assert "| import_resolution | 0.900 | 1.000 | 5 | 0 |" in text


def test_a_folder_that_does_not_exist_is_named(ds_root: Path, tmp_path: Path):
    with pytest.raises(ValueError, match="nowhere is not a folder"):
        run_score(ds_root, tmp_path / "nowhere", "fixture", tmp_path)
    with pytest.raises(ValueError, match="components is not a folder"):
        run_score(tmp_path, ds_root / "generations", "fixture", tmp_path)
