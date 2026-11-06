from benchmark.catalog import DesignSystem
from benchmark.scorers.base import Score, ScreenScorer, ratio
from benchmark.screen import Screen

ASSET_PREFIXES = ("/asset-manager/", "/api/v0/assets/", "/api/v0/base/", "/assets/")
INLINE_PREFIXES = ("data:image", "blob:")
MEDIA_SUFFIXES = (".jpg", ".jpeg", ".png", ".svg", ".webp", ".gif", ".mp4", ".mp3", ".woff", ".woff2")


# why: a plain https link in copy is text, not an asset; only a file the screen displays counts
def is_asset_like(text: str) -> bool:
    return text.startswith(ASSET_PREFIXES + INLINE_PREFIXES) or text.lower().endswith(MEDIA_SUFFIXES)


class AssetCorrectnessScorer(ScreenScorer):
    name = "asset_correctness"

    def score_screen(self, screen: Screen, ds: DesignSystem) -> Score:
        assets = [text for text in screen.strings if is_asset_like(text)]
        foreign = [text for text in assets if not text.startswith(ASSET_PREFIXES)]
        details = [f"not served by the asset manager: {text[:120]}" for text in sorted(set(foreign))]
        return Score(ratio(len(assets) - len(foreign), len(assets)), details)
