"""Check and write the table that says which file each picture id of an Atonce run is.

    python asset_ids.py <runs/<run>/<system>> <design system> [<table.tsv>]

Atonce writes a picture as `/api/v0/assets/by-global-id/<id>/content`, which only Atonce can answer.
The table has one line per id: the id, a tab, and the asset's Asset Manager path, as
`asset_manager_get_asset(global_id=<id>)` reports it. This checks every line against the run and the
design system's `asset-manager/` folder, adds the lines that hold to `<system>/asset-ids.json`, and
prints the ids of the run that still have no entry. Run it until it prints none. Entries the file
already holds are kept and checked the same way, so a run without a table only reports.
"""

import json
import re
import sys
import unicodedata
from pathlib import Path

ASSET_ID = re.compile(r"gid_asset_[0-9a-f]{32}")
ASSET_IDS = "asset-ids.json"
SOURCES = (".tsx", ".ts", ".css")


def held(assets: Path, path: str) -> str | None:
    """The path as the folder spells it: a name can be stored composed or decomposed."""
    for form in ("NFC", "NFD"):
        spelled = unicodedata.normalize(form, path)
        if (assets / spelled).is_file():
            return spelled
    return None


def main(system: Path, ds: Path, table: Path | None) -> int:
    needed = sorted(
        {
            asset_id
            for file in system.rglob("*")
            if file.is_file() and file.name.endswith(SOURCES)
            for asset_id in ASSET_ID.findall(file.read_text())
        }
    )
    target = system / ASSET_IDS
    # why: the file is the only copy once the table is gone, so what it holds is kept and checked, never dropped
    kept: dict[str, str] = json.loads(target.read_text()) if target.is_file() else {}
    entries = [(ASSET_IDS, asset_id, path) for asset_id, path in kept.items()]
    for number, line in enumerate(table.read_text().splitlines() if table else [], 1):
        if line.strip():
            asset_id, _, path = line.partition("\t")
            entries.append((f"line {number}", asset_id, path.strip()))
    ids: dict[str, str] = {}
    problems: list[str] = []
    for where, asset_id, path in entries:
        if asset_id not in needed:
            problems.append(f"{where}: {asset_id!r} is not a picture id of this run")
            continue
        spelled = held(ds / "asset-manager", path)
        if spelled is None:
            problems.append(f"{where}: {asset_id} names {path!r}, which is not a file under asset-manager/")
            continue
        if ids.get(asset_id, spelled) != spelled:
            problems.append(f"{where}: {asset_id} already has another path")
            continue
        ids[asset_id] = spelled
    target.write_text(json.dumps(ids, ensure_ascii=False, indent=1, sort_keys=True) + "\n")
    missing = [asset_id for asset_id in needed if asset_id not in ids]
    for problem in problems:
        print(problem)
    for asset_id in missing:
        print(asset_id)
    print(f"{len(ids)} of {len(needed)} picture ids resolved, {len(problems)} bad line(s)", file=sys.stderr)
    return 1 if missing or problems else 0


if __name__ == "__main__":
    if len(sys.argv) not in (3, 4):
        raise SystemExit(__doc__)
    raise SystemExit(main(Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3]) if len(sys.argv) == 4 else None))
