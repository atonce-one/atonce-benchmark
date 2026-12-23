import hashlib
import json
import subprocess
import sys
from pathlib import Path

SCRIPT = Path(__file__).parent.parent / "skills" / "atonce-collect" / "scripts" / "collect.py"
PAGE = "import { Button } from '../../components/Button';\nimport { Card } from './components/Card';\n"


def test_a_run_is_laid_out_and_a_rerun_keeps_the_screenshots(tmp_path: Path):
    folder = f"run_{hashlib.sha256(b'run-1').hexdigest()[:32]}"
    source = tmp_path / "ds" / "generations" / folder
    (source / "components").mkdir(parents=True)
    (source / "home.tsx").write_text(PAGE)
    (source / "components" / "Card.tsx").write_text("export const Card = () => <div />;\n")
    (tmp_path / "runs.json").write_text(json.dumps({"home/1": "run-1"}))
    system = tmp_path / "system"
    command = [sys.executable, str(SCRIPT), str(tmp_path / "ds"), str(system), str(tmp_path / "runs.json")]

    first = subprocess.run(command, check=True, capture_output=True, text=True)
    trial = system / "home" / "1"
    (trial / "home.jpg").write_bytes(b"jpeg")
    (trial / "gone.tsx").write_text("")
    subprocess.run(command, check=True, capture_output=True)

    assert f"home.tsx\tgenerations/{folder}/home.tsx\n" in first.stdout
    assert (trial / "home.tsx").read_text() == PAGE.replace("../../components/Button", "@ds/components/Button")
    assert (trial / "components" / "Card.tsx").is_file()
    assert (trial / "home.jpg").read_bytes() == b"jpeg"
    assert not (trial / "gone.tsx").exists()


SCRIPTS = SCRIPT.parent
KNOWN = "gid_asset_" + "a" * 32
UNKNOWN = "gid_asset_" + "b" * 32
SCREEN = f"<img src='/api/v0/assets/by-global-id/{KNOWN}/content' /><img src='/api/v0/assets/by-global-id/{UNKNOWN}/content' />\n"
CANDIDATE = "const Preview = () => <div />;\nexport { Preview as CandidateTilePreview };\n"


def _run(script: str, *arguments: object) -> subprocess.CompletedProcess[str]:
    return subprocess.run([sys.executable, str(SCRIPTS / script), *map(str, arguments)], capture_output=True, text=True)


def test_a_run_is_copied_into_the_storybook_with_its_pictures_and_taken_out_again(tmp_path: Path):
    ds = tmp_path / "ds"
    (ds / "asset-manager" / "posters").mkdir(parents=True)
    (ds / "asset-manager" / "posters" / "one.jpg").write_bytes(b"jpeg")
    system = tmp_path / "runs" / "001" / "atonce"
    trial = system / "home" / "1"
    (trial / "components").mkdir(parents=True)
    (trial / "home.tsx").write_text(SCREEN)
    (trial / "components" / "CandidateTile.tsx").write_text(CANDIDATE)
    table = tmp_path / "table.tsv"
    table.write_text(f"{KNOWN}\tposters/one.jpg\n{UNKNOWN}\tposters/absent.jpg\n")

    checked = _run("asset_ids.py", system, ds, table)
    copied = _run("storybook.py", system, ds)
    copy = ds / "generations" / "001-atonce-home-1"

    assert checked.returncode == 1
    assert "posters/absent.jpg" in checked.stdout and UNKNOWN in checked.stdout.splitlines()
    assert json.loads((system / "asset-ids.json").read_text()) == {KNOWN: "posters/one.jpg"}
    assert _run("asset_ids.py", system, ds).returncode == 1
    assert json.loads((system / "asset-ids.json").read_text()) == {KNOWN: "posters/one.jpg"}
    assert copied.returncode == 0
    assert (copy / "home.tsx").read_text() == SCREEN.replace(
        f"/api/v0/assets/by-global-id/{KNOWN}/content", "/asset-manager/posters/one.jpg"
    )
    assert (copy / "CandidateTile.tsx").read_text() == (
        "export { CandidateTilePreview as default } from './components/CandidateTile';\n"
    )
    assert (trial / "home.tsx").read_text() == SCREEN
    assert _run("storybook.py", system, ds, "--remove").returncode == 0
    assert not copy.exists()
