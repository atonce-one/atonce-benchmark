import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from collections.abc import Iterable
from pathlib import Path

from benchmark.catalog import COMPONENTS_DIR, DesignSystem
from benchmark.resolve import RELATIVE_PREFIXES, SOURCE_SUFFIXES, ImportKind, ResolvedImport, resolve_imports
from benchmark.scorers.base import Score, Scorer, Scores
from benchmark.screen import Screen, ScreenParser

PACKAGE_ROOT = Path(__file__).resolve().parents[2]
NODE_MODULES = PACKAGE_ROOT / "node_modules"
TSC_PATH = NODE_MODULES / "typescript" / "lib" / "tsc.js"
SCREENS_DIR = "screens"
TSCONFIG = "tsconfig.json"
DECLARATIONS = "declarations.d.ts"
TIMEOUT_SECONDS = 900.0
PASS = 1.0
FAIL = 0.0
MISSING_MODULE = "TS2307"
UNPLACED_ERROR = "error TS"
DIAGNOSTIC_CODE = " TS"
NOT_TYPESCRIPT = "a canvas artboard is markup, not TypeScript"
NO_TYPESCRIPT = "compile_rate needs TypeScript next to the package: run `npm ci --omit=dev`"
CANONICAL_ALIAS = "@ds/"
COMPONENTS_TARGET = f"./{COMPONENTS_DIR}/*"
# why: this mirrors the gate the builder runs on every generated page, so a screen that fails here
# would have failed inside the product too
COMPILER_OPTIONS = {
    "baseUrl": ".",
    "noEmit": True,
    "strict": True,
    "noUnusedLocals": False,
    "noUnusedParameters": False,
    "jsx": "react-jsx",
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "esModuleInterop": True,
    "allowJs": False,
    "skipLibCheck": True,
    "resolveJsonModule": True,
    "forceConsistentCasingInFileNames": True,
}
DECLARATION_SOURCE = (
    "".join(
        f"declare module '{pattern}' {{ const url: string; export default url; }}\n"
        for pattern in ("*.png", "*.jpg", "*.jpeg", "*.gif", "*.webp", "*.svg", "*.woff", "*.woff2", "*.mp3", "*.mp4")
    )
    + "declare module '*.css' { const styles: { readonly [className: string]: string }; export default styles; }\n"
)
DIAGNOSTIC = re.compile(
    r"^(?P<file>.+?)\((?P<line>\d+),(?P<col>\d+)\): (?P<severity>error|warning) (?P<rest>TS\d+: .*)$"
)


class CompileRateScorer(Scorer):
    name = "compile_rate"

    def score(self, screens: list[Screen], ds: DesignSystem) -> Scores:
        # why: an artboard is markup, not TypeScript, so there is nothing for the compiler to check
        markup: Scores = {screen.path: Score(None, [NOT_TYPESCRIPT]) for screen in screens if screen.markup}
        screens = [screen for screen in screens if not screen.markup]
        if not screens:
            return markup
        if not TSC_PATH.is_file():
            raise ValueError(NO_TYPESCRIPT)
        parser = ScreenParser()
        sources = {screen.path: _own_sources(screen, ds, parser) for screen in screens}
        resolved = {screen.path: sources[screen.path][screen.path.resolve()] for screen in screens}
        with tempfile.TemporaryDirectory(prefix="atonce-evals-tsc-") as tmp:
            root = Path(tmp)
            aliases = _alias_paths(imports for files in sources.values() for imports in files.values())
            placed = _prepare_workspace(root, screens, ds, aliases)
            own = {screen.path: _relink(root, screen, placed[screen.path], sources[screen.path]) for screen in screens}
            output = _run_tsc(root)
        # why: an error without a file position means tsc did not check what it was given, and then "no
        # diagnostics" would pass screens that were never compiled
        unplaced = [line for line in output.splitlines() if line.startswith(UNPLACED_ERROR)]
        if unplaced:
            raise ValueError(f"tsc could not check the screens: {unplaced[0]}")
        diagnostics = _diagnostics_by_file(output)
        charged = {*placed.values(), *(file for files in own.values() for file in files)}
        foreign = sorted(file for file in diagnostics if file not in charged)
        if foreign:
            print(
                f"tsc: {len(foreign)} file(s) no screen was charged for carry diagnostics: {', '.join(foreign[:5])}",
                file=sys.stderr,
            )
        return markup | {
            screen.path: compile_score(
                diagnostics.get(placed[screen.path], [])
                + _inherited(diagnostics, placed[screen.path], own[screen.path]),
                _missing_sources(resolved[screen.path]),
            )
            for screen in screens
        }


# why: a screen is only as sound as the components the trial wrote for it, so it carries their diagnostics
def _inherited(diagnostics: dict[str, list[str]], placed: str, own: list[str]) -> list[str]:
    folder = Path(placed).parent
    return [f"{Path(file).relative_to(folder).as_posix()} {line}" for file in own for line in diagnostics.get(file, [])]


def _own_sources(screen: Screen, ds: DesignSystem, parser: ScreenParser) -> dict[Path, tuple[ResolvedImport, ...]]:
    """Every file of its trial that the screen pulls in, itself first, with where each import of that file lands."""
    start = screen.path.resolve()
    found = {start: resolve_imports(screen, ds)}
    queue = [start]
    while queue:
        for item in found[queue.pop()]:
            if item.file is not None and item.file not in found and item.file.suffix in SOURCE_SUFFIXES:
                found[item.file] = resolve_imports(parser.parse(item.file), ds, start.parent)
                queue.append(item.file)
    return found


# why: tsc maps an alias to one folder, the design system's, so an own component imported through that
# alias is pointed at its file inside the workspace copy; the line numbers stay as they are
def _relink(root: Path, screen: Screen, placed: str, sources: dict[Path, tuple[ResolvedImport, ...]]) -> list[str]:
    folder = screen.path.resolve().parent
    own: list[str] = []
    for file, imports in sources.items():
        copy = root / Path(placed).parent / file.relative_to(folder) if file.is_relative_to(folder) else None
        if copy is None or not copy.is_file():
            continue
        aliased = [
            (item.source, item.file)
            for item in imports
            if item.file is not None and not item.source.startswith(RELATIVE_PREFIXES)
        ]
        if aliased:
            text = copy.read_text()
            for source, own_file in aliased:
                target = os.path.relpath(own_file.with_suffix(""), file.parent)
                for quote in "'\"":
                    text = text.replace(f"{quote}{source}{quote}", f"{quote}./{target}{quote}")
            copy.write_text(text)
        if file != screen.path.resolve():
            own.append(copy.relative_to(root).as_posix())
    return own


# why: a custom component whose source was never exported cannot compile anywhere, so it says nothing about
# the screen; the screen is not applicable unless some other diagnostic remains
def compile_score(diagnostics: list[str], missing_sources: frozenset[str] = frozenset()) -> Score:
    own = [line for line in diagnostics if not _is_missing_custom_component(line, missing_sources)]
    if own:
        return Score(FAIL, own)
    if diagnostics:
        return Score(None, diagnostics)
    return Score(PASS)


def _is_missing_custom_component(line: str, missing_sources: frozenset[str]) -> bool:
    return MISSING_MODULE in line and any(f"'{source}'" in line for source in missing_sources)


def _missing_sources(resolved: tuple[ResolvedImport, ...]) -> frozenset[str]:
    return frozenset(item.source for item in resolved if item.kind is ImportKind.MISSING)


def _alias_paths(resolved_screens: Iterable[tuple[ResolvedImport, ...]]) -> dict[str, list[str]]:
    aliases = {CANONICAL_ALIAS, *(item.alias for resolved in resolved_screens for item in resolved if item.alias)}
    return {f"{alias}{COMPONENTS_DIR}/*": [COMPONENTS_TARGET] for alias in sorted(aliases)}


def _prepare_workspace(
    root: Path, screens: list[Screen], ds: DesignSystem, paths: dict[str, list[str]]
) -> dict[Path, str]:
    shutil.copytree(ds.components_dir, root / COMPONENTS_DIR)
    (root / "node_modules").symlink_to(NODE_MODULES, target_is_directory=True)
    ds_root = ds.root.resolve()
    sources = [screen.path.resolve() for screen in screens]
    outside = [source.parent for source in sources if not source.is_relative_to(ds_root)]
    base = Path(os.path.commonpath(outside)) if outside else ds_root
    placed = {screen.path: _place(root, source, ds_root, base) for screen, source in zip(screens, sources, strict=True)}
    (root / DECLARATIONS).write_text(DECLARATION_SOURCE)
    files = [DECLARATIONS, *sorted(set(placed.values()))]
    options = {**COMPILER_OPTIONS, "paths": paths}
    (root / TSCONFIG).write_text(json.dumps({"compilerOptions": options, "files": files}))
    return placed


# why: a screen under the design-system root keeps its place there so its relative imports resolve as
# they do on disk; a screen from elsewhere keeps its path below the folder all such screens share,
# because the trial folders of different tasks carry the same names
def _place(root: Path, source: Path, ds_root: Path, base: Path) -> str:
    inside = source.is_relative_to(ds_root)
    relative = source.relative_to(ds_root) if inside else Path(SCREENS_DIR) / source.relative_to(base)
    destination = root / relative
    if relative.parent == Path("."):
        shutil.copy2(source, destination)
    elif not destination.exists():
        shutil.copytree(source.parent, destination.parent, dirs_exist_ok=True)
    return relative.as_posix()


def _run_tsc(root: Path) -> str:
    completed = subprocess.run(
        ["node", str(TSC_PATH), "-p", TSCONFIG, "--pretty", "false"],
        cwd=root,
        capture_output=True,
        text=True,
        timeout=TIMEOUT_SECONDS,
    )
    output = completed.stdout + completed.stderr
    # why: a compiler that died says nothing about the screens, and its silence would pass every one of them
    if completed.returncode != 0 and DIAGNOSTIC_CODE not in output:
        raise ValueError(f"tsc stopped with exit code {completed.returncode}: {output[-400:].strip()}")
    return output


def _diagnostics_by_file(output: str) -> dict[str, list[str]]:
    diagnostics: dict[str, list[str]] = {}
    for line in output.splitlines():
        match = DIAGNOSTIC.match(line)
        if match is not None:
            diagnostics.setdefault(match["file"], []).append(f"L{match['line']}:{match['col']} {match['rest']}")
    return diagnostics
