"""Put the screens of a collected Atonce run where the design system's storybook shows them.

    python storybook.py <runs/<run>/<system>> <design system> [--remove]

The storybook (`npm run dev` in the design system) lists every `generations/<folder>/<page>.tsx` under
Screens. Each trial is copied to `generations/<run>-<system>-<task>-<trial>/`: its screens, and the
components it wrote itself under `components/`. A component of the trial that exports a preview also gets
a one-line screen named after it, so the storybook shows it on its own.

A picture written as `/api/v0/assets/by-global-id/<id>/content` needs Atonce to answer. When the system
folder holds `asset-ids.json`, `{asset id: path under asset-manager/}`, the copy points such a URL at
`/asset-manager/<path>`, which the storybook serves from the design system. The run itself is not changed.
"""

import json
import re
import shutil
import sys
from pathlib import Path

KEEP = (".tsx", ".ts", ".css")
COMPONENTS = "components"
GENERATIONS = "generations"
ASSET_IDS = "asset-ids.json"
ASSET_URL = re.compile(r"/api/v0/assets/by-global-id/(gid_asset_[0-9a-f]{32})/content")


def folders(parent: Path) -> list[Path]:
    return sorted(path for path in parent.iterdir() if path.is_dir() and not path.name.startswith("."))


def preview_export(source: str, name: str) -> str | None:
    for export in (f"{name}Preview", "Preview"):
        if re.search(
            rf"export\s+(const|function)\s+{export}\b|\bas\s+{export}\b|export\s*{{[^}}]*\b{export}\b", source
        ):
            return export
    return None


def attach(system: Path, ds: Path, remove: bool) -> None:
    prefix = f"{system.parent.name}-{system.name}-"
    generations = ds / GENERATIONS
    for old in generations.glob(f"{prefix}*") if generations.is_dir() else []:
        shutil.rmtree(old)
    if remove:
        return
    ids_file = system / ASSET_IDS
    ids: dict[str, str] = json.loads(ids_file.read_text()) if ids_file.is_file() else {}
    unresolved: set[str] = set()

    def local(match: re.Match[str]) -> str:
        if match[1] in ids:
            return f"/asset-manager/{ids[match[1]]}"
        unresolved.add(match[1])
        return match[0]

    for task in folders(system):
        for trial in folders(task):
            target = generations / f"{prefix}{task.name}-{trial.name}"
            files = [file for file in sorted(trial.rglob("*")) if file.is_file() and file.name.endswith(KEEP)]
            previews = 0
            for file in files:
                out = target / file.relative_to(trial)
                out.parent.mkdir(parents=True, exist_ok=True)
                source = file.read_text()
                out.write_text(ASSET_URL.sub(local, source))
                export = preview_export(source, file.stem) if file.parent.name == COMPONENTS else None
                if export and not (trial / file.name).exists():
                    (target / file.name).write_text(
                        f"export {{ {export} as default }} from './{COMPONENTS}/{file.stem}';\n"
                    )
                    previews += 1
            screens = sum(1 for file in files if file.parent == trial and file.suffix == ".tsx")
            print(f"{target.relative_to(ds)}: {screens} screens, {previews} component previews")
    if unresolved:
        print(f"{len(unresolved)} picture ids have no entry in {ids_file} and will not load in the storybook")


if __name__ == "__main__":
    arguments = [argument for argument in sys.argv[1:] if argument != "--remove"]
    if len(arguments) != 2:
        raise SystemExit(__doc__)
    attach(Path(arguments[0]), Path(arguments[1]), "--remove" in sys.argv)
