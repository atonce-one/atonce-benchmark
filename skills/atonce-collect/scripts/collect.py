"""Lay the generations of Atonce workflow runs out as trial folders of the benchmark.

    python collect.py <unzipped design system with generations/> <runs/<run>/<system>> <runs.json>

runs.json maps "<task>/<trial>" to a run id. A run started without a chat writes into
generations/run_<sha256(run_id)[:32]>/: its pages, and the components it wrote under components/.
A run whose folder is missing or holds no page becomes an empty trial folder, which the report counts
as a failed trial. A rerun replaces the .tsx, .ts and .css files of a trial and keeps its other files, such
as screenshots. Under each trial's line, every screen is listed with the path the Atonce screenshot tool takes.

A relative import that reaches the design system's components/ from where Atonce keeps a generation,
such as `../../components/Button`, points nowhere once the file sits in a trial folder. It is written
as `@ds/components/Button`, the alias the other imports use. Nothing else in a file is changed.
"""

import hashlib
import json
import re
import shutil
import sys
from pathlib import Path

KEEP = (".tsx", ".ts", ".css")
RELATIVE_IMPORT = re.compile(r"""(from\s+['"])(\.{1,2}/[^'"]+)(['"])""")


def through_alias(text: str, file: Path, ds: Path) -> str:
    components = (ds / "components").resolve()

    def swap(match: re.Match[str]) -> str:
        target = (file.parent / match[2]).resolve()
        if not target.is_relative_to(components):
            return match[0]
        return f"{match[1]}@ds/components/{target.relative_to(components).as_posix()}{match[3]}"

    return RELATIVE_IMPORT.sub(swap, text) if file.suffix in (".tsx", ".ts") else text


def collect(ds: Path, system: Path, runs: dict[str, str]) -> None:
    for trial, run_id in sorted(runs.items()):
        source = ds / "generations" / f"run_{hashlib.sha256(run_id.encode()).hexdigest()[:32]}"
        target = system / trial
        target.mkdir(parents=True, exist_ok=True)
        for stale in target.rglob("*"):
            if stale.is_file() and stale.name.endswith(KEEP):
                stale.unlink()
        files = (
            [f for f in sorted(source.rglob("*")) if f.is_file() and f.name.endswith(KEEP)] if source.is_dir() else []
        )
        rewritten = 0
        for file in files:
            out = target / file.relative_to(source)
            out.parent.mkdir(parents=True, exist_ok=True)
            original = file.read_text()
            text = through_alias(original, file, ds)
            if text != original:
                out.write_text(text)
                rewritten += 1
            else:
                shutil.copyfile(file, out)
        screens = [f for f in files if f.parent == source and f.suffix == ".tsx"]
        note = "" if screens else "  (FAILED TRIAL)"
        note += f"  ({rewritten} file(s) with relative design-system imports rewritten)" if rewritten else ""
        print(f"{trial}: {len(screens)} screens, {len(files) - len(screens)} component files{note}")
        for screen in screens:
            print(f"{screen.name}\tgenerations/{source.name}/{screen.name}")


if __name__ == "__main__":
    if len(sys.argv) != 4:
        raise SystemExit(__doc__)
    collect(Path(sys.argv[1]), Path(sys.argv[2]), json.loads(Path(sys.argv[3]).read_text()))
