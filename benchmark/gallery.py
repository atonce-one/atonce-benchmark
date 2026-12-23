import html
from dataclasses import dataclass
from pathlib import Path
from urllib.parse import quote

from benchmark.catalog import DC_SUFFIX, TSX_SUFFIX, screen_paths
from benchmark.tasks import HIDDEN, IMAGE_MEDIA_TYPES, folders

GALLERY_HTML = "screenshots.html"
NO_TRIAL = "no trial"
HEAD = (
    "<!doctype html><meta charset='utf-8'><title>Screenshots of the run</title>\n"
    "<style>body{font:14px system-ui;margin:24px;background:#111;color:#eee}h2{margin-top:40px}"
    "h3{color:#aaa;font-weight:500}.row{display:flex;gap:12px;overflow-x:auto;align-items:flex-start;padding-bottom:8px}"
    "figure{margin:0;flex:none}img{width:240px;display:block;border:1px solid #333;border-radius:8px}"
    "figcaption{color:#999;font-size:12px;margin-top:4px;max-width:240px;overflow-wrap:anywhere}"
    ".system{display:inline-block;min-width:110px;color:#eee}</style>\n"
    "<h1>Screenshots of the run</h1>"
)


@dataclass(frozen=True)
class Shot:
    system: str
    task: str
    trial: str
    screen: str
    image: Path | None


def write_gallery(run: Path) -> str:
    if not run.is_dir():
        raise ValueError(f"{run} is not a folder")
    systems = folders(run)
    if not systems:
        raise ValueError(f"{run} holds no system folder")
    trials = sorted(
        {(task.name, trial.name) for system in systems for task in folders(system) for trial in folders(task)}
    )
    parts = [HEAD]
    missing: list[str] = []
    images = 0
    heading = None
    for task, trial in trials:
        if task != heading:
            parts.append(f"<h2>{html.escape(task)}</h2>")
            heading = task
        parts.append(f"<h3>trial {html.escape(trial)}</h3>")
        for system in systems:
            label = f"<p><span class='system'>{html.escape(system.name)}</span>"
            folder = system / task / trial
            if not folder.is_dir():
                parts.append(f"{label} {NO_TRIAL}</p>")
                continue
            shots, unmatched = _trial_shots(folder, system.name, task, trial)
            figures = [_figure(run, shot.image, shot.screen) for shot in shots if shot.image is not None]
            missing += [
                f"no screenshot: {shot.system}/{shot.task}/{shot.trial}/{shot.screen}"
                for shot in shots
                if shot.image is None
            ]
            parts.append(f"{label} {len(figures)} of {len(shots)} screens</p>")
            figures += [_figure(run, image, image.stem) for image in unmatched]
            images += len(figures)
            parts.append(f"<div class='row'>{''.join(figures)}</div>")
    page = run / GALLERY_HTML
    page.write_text("\n".join(parts) + "\n", encoding="utf-8")
    return "\n".join([f"wrote {page}", f"{images} images", *missing]) + "\n"


def _trial_shots(folder: Path, system: str, task: str, trial: str) -> tuple[list[Shot], list[Path]]:
    """The screens of a trial with their screenshots, and the images that belong to no screen."""
    images = sorted(
        path
        for path in folder.iterdir()
        if path.is_file() and path.suffix.lower() in IMAGE_MEDIA_TYPES and not path.name.startswith(HIDDEN)
    )
    by_stem = {path.stem: path for path in images}
    shots: list[Shot] = []
    for path in screen_paths(folder):
        if any(part.startswith(HIDDEN) for part in path.relative_to(folder).parts):
            continue
        screen = path.name.removesuffix(DC_SUFFIX).removesuffix(TSX_SUFFIX)
        shots.append(Shot(system, task, trial, screen, by_stem.get(screen)))
    matched = {shot.image for shot in shots}
    return shots, [path for path in images if path not in matched]


def _figure(run: Path, image: Path, caption: str) -> str:
    source = html.escape(quote(image.relative_to(run).as_posix()))
    name = html.escape(caption)
    return (
        f"<figure><a href='{source}'><img loading='lazy' src='{source}' alt='{name}'></a>"
        f"<figcaption>{name}</figcaption></figure>"
    )
