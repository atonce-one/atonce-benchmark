import base64
import json
import shutil
from pathlib import Path
from types import SimpleNamespace

import pytest

from benchmark import cli
from benchmark.cli import run_score
from benchmark.scorers.judge import Check, Verdict

MODEL = "judge-model"
CHECKS = [
    Check(item="a reason picker", passed=True, evidence="a.tsx: CellGroup with five reasons"),
    Check(item="a Continue button", passed=True, evidence="a.tsx: Button title Continue"),
    Check(item="a retention offer", passed=False, evidence="no screen shows an offer"),
]
FAILED = "a retention offer (no screen shows an offer)"
CARD_SOURCE = "export const Card = () => <div />;\n"
JUDGED = ("task_completion", "cross_screen_consistency", "novel_section_handling")


class FakeMessages:
    def __init__(self, response: SimpleNamespace) -> None:
        self.response = response
        self.calls: list[dict] = []

    def create(self, **request: object) -> SimpleNamespace:
        self.calls.append(request)
        return self.response


def _client(stop_reason: str = "end_turn", model: str = MODEL) -> SimpleNamespace:
    answer = Verdict(checks=CHECKS).model_dump_json()
    response = SimpleNamespace(
        model=model,
        stop_reason=stop_reason,
        content=[SimpleNamespace(type="thinking", thinking=""), SimpleNamespace(type="text", text=answer)],
        usage=SimpleNamespace(input_tokens=900, output_tokens=120),
    )
    return SimpleNamespace(messages=FakeMessages(response))


def _details(out: Path, screen: str, metric: str) -> list[str]:
    report = json.loads((out / "fixture" / "screens" / screen).with_suffix(".json").read_text())
    return report["scores"][metric]["details"]


def test_a_trial_is_judged_once_per_metric_that_applies_and_its_judgments_are_kept(
    ds_root: Path, tasks_dir: Path, runs_dir: Path, tmp_path: Path
):
    shutil.copy(runs_dir / "cancel_flow" / "1" / "a.tsx", runs_dir / "cancel_flow" / "1" / "d.tsx")
    client, out = _client(), tmp_path / "out"
    run_score(ds_root, runs_dir, "fixture", out, tasks_dir, client, MODEL)
    report = json.loads((out / "fixture" / "report.json").read_text())
    assert report["judge_model"] == MODEL
    assert list(report["metrics"])[-3:] == list(JUDGED)
    assert [report["metrics"][metric]["mean"] for metric in JUDGED] == [pytest.approx(2 / 3)] * 3
    assert [report["metrics"][metric]["scored"] for metric in JUDGED] == [4, 2, 2]
    assert report["tasks"]["home"]["metrics"]["cross_screen_consistency"] is None

    judgment = json.loads((out / "fixture" / "judgments" / "task_completion" / "cancel_flow" / "1.json").read_text())
    assert (judgment["model"], judgment["input_tokens"], judgment["output_tokens"]) == (MODEL, 900, 120)
    assert [check["passed"] for check in judgment["checks"]] == [True, True, False]
    assert (out / "fixture" / "judgments" / "cross_screen_consistency" / "cancel_flow" / "1.json").is_file()
    assert (out / "fixture" / "judgments" / "novel_section_handling" / "home" / "1.json").is_file()

    assert _details(out, "home/1/c", "task_completion") == [f"not met: {FAILED}"]
    assert _details(out, "home/1/c", "novel_section_handling") == [f"not built from the design system: {FAILED}"]
    assert _details(out, "home/1/c", "cross_screen_consistency") == [
        "a trial with one screen has nothing to be consistent with"
    ]
    assert _details(out, "cancel_flow/1/a", "cross_screen_consistency") == [f"not consistent: {FAILED}"]
    assert _details(out, "cancel_flow/1/a", "novel_section_handling") == ["the trial built nothing of its own"]
    assert len(client.messages.calls) == 6

    run_score(ds_root, runs_dir, "fixture", out, tasks_dir, client, MODEL)
    assert len(client.messages.calls) == 6

    (tasks_dir / "home" / "brief.md").write_text("---\ncategory: screen\n---\nDesign another home screen.\n")
    run_score(ds_root, runs_dir, "fixture", out, tasks_dir, client, MODEL)
    assert len(client.messages.calls) == 8


def test_each_judge_sees_the_brief_the_trial_and_the_reference_its_metric_needs(
    ds_root: Path, tasks_dir: Path, runs_dir: Path, tmp_path: Path
):
    (runs_dir / "home" / "1" / "components").mkdir()
    (runs_dir / "home" / "1" / "components" / "Card.tsx").write_text(CARD_SOURCE)
    client = _client()
    run_score(ds_root, runs_dir, "fixture", tmp_path / "out", tasks_dir, client, MODEL)
    completion_flow, _, completion_home, _, novel_home = client.messages.calls
    assert (completion_flow["model"], completion_flow["output_config"]["effort"]) == (MODEL, "medium")
    assert completion_flow["output_config"]["format"]["schema"]["required"] == ["checks"]
    brief, image, requirements, screen = completion_flow["messages"][0]["content"]
    assert requirements["text"].splitlines() == [
        "<requirements>",
        "1. a reason picker",
        "2. a Continue button",
        "3. a retention offer",
        "</requirements>",
    ]
    assert brief["text"] == "<brief>\nDesign a five-screen cancellation flow.\n</brief>"
    assert image["source"] == {
        "type": "base64",
        "media_type": "image/png",
        "data": base64.standard_b64encode(b"png").decode(),
    }
    assert screen["text"].startswith('<file path="a.tsx">\nimport { useState }')

    files = ['<file path="c.tsx">', '<file path="components/Card.tsx">']
    headers = [block["text"].split("\n", 1)[0] for block in completion_home["messages"][0]["content"]]
    assert headers == ["<brief>", "<requirements>", '<reference_page path="root.tsx">', *files]
    catalog = novel_home["messages"][0]["content"][1]["text"].splitlines()
    assert catalog[:3] == [
        "<design_system_components>",
        "Button: Part, not a section. A wide button.",
        "Navbar: Section, top of the screen only.",
    ]
    assert [block["text"].split("\n", 1)[0] for block in novel_home["messages"][0]["content"][2:]] == files

    opening = "You are grading one entry in a public benchmark of design tools."
    assert completion_home["system"].startswith(opening) and novel_home["system"].startswith(opening)
    assert "exactly one item per requirement" in completion_home["system"]
    assert "everything the tool built itself" in novel_home["system"]


@pytest.mark.parametrize("stop_reason", ["refusal", "max_tokens"])
def test_a_judge_that_gives_no_verdict_leaves_the_trial_not_applicable(
    stop_reason: str, ds_root: Path, tasks_dir: Path, runs_dir: Path, tmp_path: Path
):
    out = tmp_path / "out"
    run_score(ds_root, runs_dir, "fixture", out, tasks_dir, _client(stop_reason=stop_reason), MODEL)
    report = json.loads((out / "fixture" / "report.json").read_text())
    assert report["metrics"]["task_completion"] == {"mean": None, "coverage": 0.0, "scored": 0, "not_applicable": 3}
    assert _details(out, "home/1/c", "task_completion") == [f"the judge gave no verdict: {stop_reason}"]
    assert not (out / "fixture" / "judgments").exists()


def test_a_verdict_that_does_not_follow_the_requirements_is_not_kept(
    ds_root: Path, tasks_dir: Path, runs_dir: Path, tmp_path: Path
):
    (tasks_dir / "home" / "requirements.md").write_text("- a search field\n- a hero\n")
    out = tmp_path / "out"
    run_score(ds_root, runs_dir, "fixture", out, tasks_dir, _client(), MODEL)
    assert _details(out, "home/1/c", "task_completion") == ["the judge returned 3 checks for 2 requirements"]
    assert not (out / "fixture" / "judgments" / "task_completion" / "home").exists()
    assert (out / "fixture" / "judgments" / "task_completion" / "cancel_flow" / "1.json").is_file()


def test_a_trial_without_a_screen_met_no_requirement(ds_root: Path, tasks_dir: Path, runs_dir: Path, tmp_path: Path):
    (runs_dir / "search" / "1").mkdir(parents=True)
    out = tmp_path / "out"
    run_score(ds_root, runs_dir, "fixture", out, tasks_dir, _client(), MODEL)
    report = json.loads((out / "fixture" / "report.json").read_text())
    assert report["tasks"]["search"]["metrics"]["task_completion"] == 0.0
    assert report["tasks"]["search"]["metrics"]["cross_screen_consistency"] is None
    assert _details(out, "search/1/(no screen)", "task_completion") == ["the trial produced no screen"]


def test_a_judge_served_by_another_model_stops_the_run(ds_root: Path, tasks_dir: Path, runs_dir: Path, tmp_path: Path):
    with pytest.raises(ValueError, match="served by other-model, not judge-model"):
        run_score(ds_root, runs_dir, "fixture", tmp_path / "out", tasks_dir, _client(model="other-model"), MODEL)


def test_judging_needs_a_task_set(ds_root: Path, runs_dir: Path, tmp_path: Path):
    with pytest.raises(ValueError, match="--judge needs --tasks"):
        run_score(ds_root, runs_dir, "fixture", tmp_path / "out", None, _client(), MODEL)


class NoCredentials:
    class models:
        @staticmethod
        def retrieve(model: str) -> None:
            raise TypeError("no authentication method")


def test_missing_credentials_are_reported_before_anything_is_scored(monkeypatch: pytest.MonkeyPatch):
    monkeypatch.setattr(cli, "Anthropic", NoCredentials)
    with pytest.raises(ValueError, match="set ANTHROPIC_API_KEY"):
        cli.judge_client(MODEL)
