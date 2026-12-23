"""Lay the files of one Claude Design canvas out as one trial folder of the benchmark.

    python collect.py <saved project folder> <runs/<run>/<system>/<task>/<trial>>

The saved folder holds `canvas.json` and the `.dc.html` files as the canvas keeps them under `project/`.
An artboard that `canvas.json` lists is a screen. Any other `.dc.html` is a component the designer made
for the artboards, and goes to `components/`. The copy of the design system under `ds/` is left behind.
"""

import json
import shutil
import sys
from pathlib import Path

DC_SUFFIX = ".dc.html"
INSTALLED_SYSTEMS = "ds"


def collect(project: Path, trial: Path) -> list[str]:
    boards = json.loads((project / "canvas.json").read_text())["boards"]
    missing = sorted(name for name in boards if not (project / name).is_file())
    if missing:
        raise SystemExit(f"the canvas lists artboards that were not saved: {', '.join(missing)}")
    trial.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(project / "canvas.json", trial / "canvas.json")
    placed = []
    for file in sorted(project.rglob(f"*{DC_SUFFIX}")):
        name = file.relative_to(project).as_posix()
        if name.split("/")[0] == INSTALLED_SYSTEMS:
            continue
        target = trial / name if name in boards else trial / "components" / file.name
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(file, target)
        placed.append(target.relative_to(trial).as_posix())
    return placed


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    for name in collect(Path(sys.argv[1]), Path(sys.argv[2])):
        print(name)
