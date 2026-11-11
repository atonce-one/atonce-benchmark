import base64
import json
from pathlib import Path
from types import SimpleNamespace

import pytest

from benchmark import cli
from benchmark.cli import run_score
from benchmark.scorers.task_completion import Requirement, Verdict

MODEL = "judge-model"
REQUIREMENTS = [
    Requirement(requirement="a reason picker", met=True, evidence="a.tsx: CellGroup with five reasons"),
    Requirement(requirement="a Continue button", met=True, evidence="a.tsx: Button title Continue"),
    Requirement(requirement="a retention offer", met=False, evidence="no screen shows an offer"),
]
CARD_SOURCE = "export const Card = () => <div />;\n"


class FakeMessages:
    def __init__(self, response: SimpleNamespace) -> None:
        self.response = response
        self.calls: list[dict] = []

    def create(self, **request: object) -> SimpleNamespace:
        self.calls.append(request)
        return self.response


def _client(stop_reason: str = "end_turn", model: str = MODEL) -> SimpleNamespace:
    answer = Verdict(requirements=REQUIREMENTS).model_dump_json()
    response = SimpleNamespace(
        model=model,
        stop_reason=stop_reason,
        content=[SimpleNamespace(type="thinking", thinking=""), SimpleNamespace(type="text", text=answer)],
        usage=SimpleNamespace(input_tokens=900, output_tokens=120),
    )
    return SimpleNamespace(messages=FakeMessages(response))


def test_a_trial_is_judged_once_and_its_judgment_is_kept(
    ds_root: Path, tasks_dir: Path, runs_dir: Path, tmp_path: Path
):
    client, out = _client(), tmp_path / "out"
    run_score(ds_root, runs_dir, "fixture", out, tasks_dir, client, MODEL)
    report = json.loads((out / "fixture" / "report.json").read_text())
    assert report["judge_model"] == MODEL
    assert report["metrics"]["task_completion"]["mean"] == pytest.approx(2 / 3)
    assert report["tasks"]["home"]["metrics"]["task_completion"] == pytest.approx(2 / 3)
    judgment = json.loads((out / "fixture" / "judgments" / "cancel_flow" / "1.json").read_text())
    assert (judgment["model"], judgment["input_tokens"], judgment["output_tokens"]) == (MODEL, 900, 120)
    assert [item["met"] for item in judgment["requirements"]] == [True, True, False]
    screen = json.loads((out / "fixture" / "screens" / "home" / "1" / "c.json").read_text())
    assert screen["scores"]["task_completion"]["details"] == ["not met: a retention offer (no screen shows an offer)"]
    assert len(client.messages.calls) == 3

    run_score(ds_root, runs_dir, "fixture", out, tasks_dir, client, MODEL)
    assert len(client.messages.calls) == 3

    (tasks_dir / "home" / "brief.md").write_text("---\ncategory: screen\n---\nDesign another home screen.\n")
    run_score(ds_root, runs_dir, "fixture", out, tasks_dir, client, MODEL)
    assert len(client.messages.calls) == 4


def test_the_judge_sees_the_brief_its_attachment_the_page_it_names_and_every_file_of_the_trial(
    ds_root: Path, tasks_dir: Path, runs_dir: Path, tmp_path: Path
):
    (runs_dir / "home" / "1" / "components").mkdir()
    (runs_dir / "home" / "1" / "components" / "Card.tsx").write_text(CARD_SOURCE)
    client = _client()
    run_score(ds_root, runs_dir, "fixture", tmp_path / "out", tasks_dir, client, MODEL)
    flow, home = client.messages.calls[0], client.messages.calls[2]
    assert (flow["model"], flow["output_config"]["effort"]) == (MODEL, "medium")
    assert flow["output_config"]["format"]["schema"]["required"] == ["requirements"]
    brief, image, screen = flow["messages"][0]["content"]
    assert brief["text"] == "<brief>\nDesign a five-screen cancellation flow.\n</brief>"
    assert image["source"] == {
        "type": "base64",
        "media_type": "image/png",
        "data": base64.standard_b64encode(b"png").decode(),
    }
    assert screen["text"].startswith('<file path="a.tsx">\nimport { useState }')
    headers = [block["text"].split("\n", 1)[0] for block in home["messages"][0]["content"]]
    assert headers == [
        "<brief>",
        '<reference_page path="root.tsx">',
        '<file path="c.tsx">',
        '<file path="components/Card.tsx">',
    ]


@pytest.mark.parametrize("stop_reason", ["refusal", "max_tokens"])
def test_a_judge_that_gives_no_verdict_leaves_the_trial_not_applicable(
    stop_reason: str, ds_root: Path, tasks_dir: Path, runs_dir: Path, tmp_path: Path
):
    out = tmp_path / "out"
    run_score(ds_root, runs_dir, "fixture", out, tasks_dir, _client(stop_reason=stop_reason), MODEL)
    report = json.loads((out / "fixture" / "report.json").read_text())
    assert report["metrics"]["task_completion"] == {"mean": None, "coverage": 0.0, "scored": 0, "not_applicable": 3}
    screen = json.loads((out / "fixture" / "screens" / "home" / "1" / "c.json").read_text())
    assert screen["scores"]["task_completion"]["details"] == [f"the judge gave no verdict: {stop_reason}"]
    assert not (out / "fixture" / "judgments").exists()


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
