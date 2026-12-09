from pathlib import Path

from benchmark.catalog import DesignSystem, asset_key, sha256_of
from benchmark.scorers.base import Score, ScreenScorer, ratio
from benchmark.screen import HOLE, Screen

ASSET_MANAGER_PREFIXES = ("/asset-manager/", "/api/v0/assets/", "/api/v0/base/", "/assets/")
REMOTE_PREFIXES = ("data:image", "blob:", "http://", "https://")
MEDIA_SUFFIXES = (".jpg", ".jpeg", ".png", ".svg", ".webp", ".gif", ".mp4", ".mp3", ".woff", ".woff2")
NOT_OURS = "not a design system asset"
NOT_FOUND = "not found"
NOT_CHECKABLE = "built at run time, so it cannot be looked up"
NOT_LISTED = "not in the design system's asset list"


# why: a plain https link in copy is text, not an asset; only a file the screen displays counts
def is_asset_like(text: str) -> bool:
    path = text.partition("?")[0].lower()
    return text.startswith(ASSET_MANAGER_PREFIXES + REMOTE_PREFIXES[:2]) or path.endswith(MEDIA_SUFFIXES)


class AssetCorrectnessScorer(ScreenScorer):
    name = "asset_correctness"

    def score_screen(self, screen: Screen, ds: DesignSystem) -> Score:
        # why: a stock photo link carries no file extension, and the prop it is handed to says it is a picture
        linked = {text for text in screen.image_sources if text.startswith(REMOTE_PREFIXES)}
        assets = [text for text in screen.strings if is_asset_like(text) or text in linked]
        failures = {text: reason for text in assets if (reason := _failure(text, screen.path, ds)) is not None}
        details = [f"{reason}: {text[:120]}" for text, reason in sorted(failures.items())]
        return Score(ratio(sum(1 for text in assets if text not in failures), len(assets)), details)


# why: an asset-manager URL names an asset of the design system when the system's asset list has it; a
# file path names one in the package's assets/ folder, or a byte-identical copy next to the screen
def _failure(text: str, screen_path: Path, ds: DesignSystem) -> str | None:
    if text.startswith(REMOTE_PREFIXES):
        return NOT_OURS
    listed = ds.asset_keys
    if text.startswith(ASSET_MANAGER_PREFIXES) and listed is None:
        return None
    if HOLE in text:
        return NOT_CHECKABLE
    if text.startswith(ASSET_MANAGER_PREFIXES) and listed is not None:
        return None if asset_key(text) in listed else NOT_LISTED
    assets_dir = ds.assets_dir.resolve()
    candidates = [path for path in (screen_path.parent / text, ds.assets_dir / text) if path.is_file()]
    if not candidates:
        return NOT_FOUND
    if any(path.resolve().is_relative_to(assets_dir) or sha256_of(path) in ds.asset_hashes for path in candidates):
        return None
    return NOT_OURS
