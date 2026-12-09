import json
from dataclasses import dataclass
from pathlib import Path
from typing import Literal

BRIEF = "brief.md"
REQUIREMENTS = "requirements.md"
BULLET = "- "
HIDDEN = "."
MANIFEST = "manifest.json"
FENCE = "---"
CATEGORY = "category"
TRIAL_DEPTH = 2
MediaType = Literal["image/png", "image/jpeg", "image/webp"]
IMAGE_MEDIA_TYPES: dict[str, MediaType] = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
}


@dataclass(frozen=True)
class Task:
    id: str
    category: str
    prompt: str
    attachments: tuple[Path, ...]
    requirements: tuple[str, ...]


@dataclass(frozen=True)
class Manifest:
    version: str
    model: str
    date: str
    notes: str = ""


def load_tasks(tasks_dir: Path) -> dict[str, Task]:
    tasks: dict[str, Task] = {}
    for folder in sorted(path for path in tasks_dir.iterdir() if path.is_dir()):
        brief = folder / BRIEF
        if not brief.is_file():
            raise ValueError(f"{folder} has no {BRIEF}")
        front, prompt = split_front_matter(brief.read_text())
        if CATEGORY not in front:
            raise ValueError(f"{brief} declares no {CATEGORY}")
        attachments = tuple(sorted(path for path in folder.iterdir() if path.suffix.lower() in IMAGE_MEDIA_TYPES))
        tasks[folder.name] = Task(folder.name, front[CATEGORY], prompt, attachments, _requirements(folder))
    return tasks


# why: every system is graded against one list per brief; a list the judge wrote per trial would differ
# from trial to trial and from system to system
def _requirements(folder: Path) -> tuple[str, ...]:
    path = folder / REQUIREMENTS
    lines = path.read_text().splitlines() if path.is_file() else []
    requirements = tuple(line[len(BULLET) :].strip() for line in lines if line.startswith(BULLET))
    if not requirements:
        raise ValueError(f"{path} must list the requirements of the brief, one per line that starts with '{BULLET}'")
    return requirements


def trial_dirs(runs_dir: Path, tasks: dict[str, Task]) -> list[tuple[str, str]]:
    """Every <task>/<trial>/ folder of a run, whether or not it holds a screen."""
    trials: list[tuple[str, str]] = []
    for task in _folders(runs_dir):
        if task.name not in tasks:
            raise ValueError(f"{task.name} is not a task in the task set")
        trials.extend((task.name, trial.name) for trial in _folders(task))
    return trials


def _folders(parent: Path) -> list[Path]:
    return sorted(path for path in parent.iterdir() if path.is_dir() and not path.name.startswith(HIDDEN))


def trial_of(relative: Path, tasks: dict[str, Task]) -> tuple[str, str]:
    if len(relative.parts) <= TRIAL_DEPTH:
        raise ValueError(f"{relative} is not under <task>/<trial>/")
    task, trial = relative.parts[0], relative.parts[1]
    if task not in tasks:
        raise ValueError(f"{task} is not a task in the task set")
    return task, trial


def split_front_matter(text: str) -> tuple[dict[str, str], str]:
    lines = text.splitlines()
    if not lines or lines[0].strip() != FENCE:
        return {}, text.strip()
    if FENCE not in lines[1:]:
        raise ValueError("front matter is not closed")
    end = lines.index(FENCE, 1)
    front: dict[str, str] = {}
    for line in lines[1:end]:
        key, separator, value = line.partition(":")
        if separator:
            front[key.strip()] = value.strip()
    return front, "\n".join(lines[end + 1 :]).strip()


def load_manifest(runs_dir: Path) -> Manifest | None:
    path = runs_dir / MANIFEST
    if not path.is_file():
        return None
    try:
        return Manifest(**json.loads(path.read_text()))
    except (TypeError, json.JSONDecodeError) as error:
        raise ValueError(f"{path} must be a JSON object with version, model and date, and optionally notes") from error
