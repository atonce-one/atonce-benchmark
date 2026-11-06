import json
from pathlib import Path

from benchmark.cli import run_score


def test_score_writes_one_json_per_screen_and_a_report(ds_root: Path, tmp_path: Path):
    text = run_score(ds_root, ds_root / "generations", "fixture", tmp_path)
    report = json.loads((tmp_path / "fixture" / "report.json").read_text())
    assert report["screens"] == 4
    assert report["metrics"]["import_resolution"] == {"mean": 0.875, "coverage": 1.0, "scored": 4, "not_applicable": 0}
    assert report["metrics"]["custom_components"]["not_applicable"] == 1
    assert (tmp_path / "fixture" / "screens" / "u" / "good.json").exists()
    assert text.startswith("# fixture\n\n4 screen(s)")
    assert "| import_resolution | 0.875 | 1.000 | 4 | 0 |" in text
