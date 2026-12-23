from pathlib import Path

import pytest

from benchmark.cli import main
from benchmark.gallery import write_gallery


def _files(folder: Path, *names: str) -> None:
    for name in names:
        path = folder / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(b"x")


@pytest.fixture
def run(tmp_path: Path) -> Path:
    root = tmp_path / "run"
    _files(root / "atonce" / "home" / "1", "home.tsx", "home.jpg", "a<b.tsx", "a<b.jpg", "extra.png")
    _files(root / "atonce" / "home" / "1", "components/Card.tsx", "components/card.png", ".cache/stale.tsx")
    _files(root / "claude-design" / "home" / "1", "Main.dc.html", "Main.png", "Offer.dc.html")
    _files(root / "claude-design" / "home" / "2", "Main.dc.html", "Main.png")
    _files(root / ".hidden" / "home" / "1", "ghost.tsx", "ghost.png")
    return root


def test_the_gallery_shows_every_screenshot_and_names_what_is_missing(run: Path):
    text = write_gallery(run)
    page = (run / "screenshots.html").read_text()
    assert "5 images" in text
    assert "no screenshot: claude-design/home/1/Offer" in text
    assert text.count("no screenshot") == 1
    assert "src='atonce/home/1/home.jpg'" in page
    assert str(run) not in page
    assert "atonce</span> 2 of 2 screens" in page
    assert "claude-design</span> 1 of 2 screens" in page
    assert "atonce</span> no trial" in page
    assert "a&lt;b" in page and "a<b" not in page
    assert page.index("home.jpg") < page.index("extra.png")
    for ignored in ("card", "Card", "stale", "ghost", ".hidden"):
        assert ignored not in page + text


def test_a_second_gallery_writes_the_same_bytes(run: Path):
    write_gallery(run)
    first = (run / "screenshots.html").read_bytes()
    write_gallery(run)
    assert (run / "screenshots.html").read_bytes() == first


def test_the_command_prints_the_result_and_refuses_an_empty_run(
    run: Path, tmp_path: Path, monkeypatch: pytest.MonkeyPatch, capsys: pytest.CaptureFixture[str]
):
    monkeypatch.setattr("sys.argv", ["benchmark", "gallery", str(run)])
    main()
    assert f"wrote {run / 'screenshots.html'}" in capsys.readouterr().out
    (tmp_path / "empty").mkdir()
    for folder, message in (("empty", "holds no system folder"), ("nowhere", "is not a folder")):
        monkeypatch.setattr("sys.argv", ["benchmark", "gallery", str(tmp_path / folder)])
        with pytest.raises(SystemExit):
            main()
        assert message in capsys.readouterr().err
