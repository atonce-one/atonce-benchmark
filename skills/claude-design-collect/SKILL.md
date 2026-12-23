---
name: claude-design-collect
description: Download the screens of a Claude Design canvas into a trial folder of the benchmark and render a screenshot of each, so they can be scored and shown like any other system's screens. Use when asked to collect, download, screenshot, open or score a Claude Design generation.
---

# Collect a Claude Design generation

A Claude Design canvas keeps each screen as one artboard file, `project/<Name>.dc.html`, and lists
them in `project/canvas.json`. The benchmark reads an artboard directly (`benchmark/markup.py`), so
collecting is a download, a layout, and one render per artboard for its screenshot. One canvas is
one trial of one task.

There is no public API for this. The files come through the Claude artifacts connector, in a
session of the person who owns the canvas.

## What you need from the user

- The canvas: its claude.ai link or its title.
- The task id (a folder of `tasks/`) and the trial name, usually `1`, `2`, ….
- The run folder, `runs/<run>/`, and the system name in it, `claude-design` unless told otherwise.

## Steps

1. **Find the canvas.** `list_artifacts`, and take the entry whose type is `Design` with that
   title. Do not use a slug from an old message: a canvas that was deleted and made again has a new
   one.
2. **List its files.** `list_files` with the slug. Keep the paths under `project/` that end in
   `.dc.html`, and `project/canvas.json`. Leave `project/ds/`: it is the installed design system.
3. **Check it is finished.** Every key of `boards` in `canvas.json` must be among the listed files.
   A canvas still being generated lists artboards whose files are not there yet: wait, or ask.
4. **Save the files.** `read_file` with `paths` (up to 32 a call) saves them to disk and reports the
   folder. Never paste a file's text through the conversation.
5. **Lay out the trial.**
   `uv run python skills/claude-design-collect/scripts/collect.py <saved project folder> runs/<run>/<system>/<task>/<trial>`
   An artboard listed in `canvas.json` becomes a screen. Any other `.dc.html` is a component the
   designer made, and goes to `components/`. `canvas.json` is copied too: it holds the size of each
   artboard. The script stops if a listed artboard is missing.
6. **Save the picture table.** An artboard names a picture as `/_blob/<asset id>`. `list_assets`
   with the slug reports each asset's `opaque_id` and `sha256`. Write them to
   `runs/<run>/<system>/<task>/<trial>/blobs.json` as one JSON object, `{"<opaque_id>": "<sha256>"}`.
   With a script, not by retyping: one wrong digit is a picture that does not load.
7. **Save the canvas runtime**, once per system: `read_file` with the path
   `artifact-type/dc-runtime.js`, copied to `runs/<run>/<system>/dc-runtime.js`. It is the script
   every artboard loads as `./support.js`.
8. **Write `runs/<run>/<system>/manifest.json`** once per system, as the README's step 4 says. Ask
   the user for the model: the canvas does not record it.
9. **Render the screenshots.**
   `node --experimental-websocket skills/claude-design-collect/scripts/render.mjs runs/<run>/<system>`
   (Node 22 needs no flag.) It writes `<Name>.png` beside each `<Name>.dc.html`, at the size
   `canvas.json` gives the artboard, and prints one line per artboard, then a total. The total must
   show no page error and no dead URL. A line's count of loaded pictures can differ from its count
   of named ones: a picture below the frame is not requested, and an artboard can build a URL in
   script. `--ds` and `--canvas-ds` name the
   design system and its Claude Design form when they are not `design-systems/ivi-ios-3` and
   `design-systems/ivi-ios-claude`. Set `CHROME` when Chrome is not in its usual place.
10. **Build the gallery.** `uv run python -m benchmark gallery runs/<run>`.
11. **Score.** `make score RUN_ID=<run> SYSTEM=<system>`, or the `python -m benchmark score` line of
    the README.

## Open an artboard in a browser

An artboard opened as a file is a blank page. It loads the canvas runtime as `./support.js`, the
design system from `ds/<namespace>/`, and its pictures from `/_blob/<id>`. None of them sits beside
the file. `render.mjs` serves all three from disk: the runtime of step 7, the design system's Claude
Design form, and each picture as the asset file with the `sha256` of step 6. With `--serve` it
starts only that server and prints one URL per artboard:

    node skills/claude-design-collect/scripts/render.mjs runs/<run>/<system> --serve

The screenshot of step 9 is this same page in headless Chrome. It is a render on this machine, not
a capture of the canvas on claude.ai.

## How an artboard is scored

- `<x-import component-from-global-scope="Ivi.Button">` is the design-system component `Button`.
  `<dc-import name="Card">` is a component of the trial's own.
- The one sized box around an artboard, `<div style="width: 390px; …">`, is the canvas's frame. It
  is not an element of the screen and its `style` is not counted.
- `page_contract` has no export rule for an artboard. `compile_rate` is not applicable: an
  artboard is not TypeScript.
- A picture written as `/_blob/<id>` is not counted by `asset_correctness`: the scorer does not read
  `blobs.json` yet.
  A picture written as its `/asset-manager/…` URL is checked like any other.

## Keeping the comparison fair

- Give Claude Design the brief exactly as `tasks/<task>/brief.md` has it, in a fresh canvas with
  only the design system installed. Take the first generation; do not follow up.
- `tasks/output-contract.md` asks for `.tsx` files, which Claude Design cannot write. Say in the
  manifest's `notes` what was sent in its place.
