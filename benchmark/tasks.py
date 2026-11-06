import json
from dataclasses import dataclass
from pathlib import Path

BRIEF = "brief.md"
MANIFEST = "manifest.json"
FENCE = "---"
CATEGORY = "category"
IMAGE_SUFFIXES = (".png", ".jpg", ".jpeg", ".webp")


@dataclass(frozen=True)
class Task:
    id: str
    category: str
    prompt: str
    attachments: tuple[str, ...]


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
        attachments = tuple(sorted(path.name for path in folder.iterdir() if path.suffix.lower() in IMAGE_SUFFIXES))
        tasks[folder.name] = Task(folder.name, front[CATEGORY], prompt, attachments)
    return tasks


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
    return Manifest(**json.loads(path.read_text()))
