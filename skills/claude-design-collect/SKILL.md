---
name: claude-design-collect
description: Download the screens of a Claude Design canvas into a trial folder of the benchmark, so they can be scored like any other system's screens. Use when asked to collect, download or score a Claude Design generation.
---

# Collect a Claude Design generation

A Claude Design canvas keeps each screen as one artboard file, `project/<Name>.dc.html`, and lists
them in `project/canvas.json`. The benchmark reads an artboard directly (`benchmark/markup.py`), so
collecting is only a download and a layout. One canvas is one trial of one task.

There is no public API for this. The files come through the Claude artifacts connector, in a
session of the person who owns the canvas.

## What you need from the user

- The canvas: its claude.ai link or its title.
- The task id (a folder of `tasks/`) and the trial name, usually `1`, `2`, ….
- The system name for `runs/<system>/`, `claude-design` unless told otherwise.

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
   `uv run python skills/claude-design-collect/scripts/collect.py <saved project folder> runs/<system>/<task>/<trial>`
   An artboard listed in `canvas.json` becomes a screen. Any other `.dc.html` is a component the
   designer made, and goes to `components/`. The script stops if a listed artboard is missing.
6. **Write `runs/<system>/manifest.json`** once per system, as the README's step 4 says. Ask the
   user for the model: the canvas does not record it.
7. **Score.** `make score SYSTEM=<system>`, or the `python -m benchmark score` line of the README.

## How an artboard is scored

- `<x-import component-from-global-scope="Ivi.Button">` is the design-system component `Button`.
  `<dc-import name="Card">` is a component of the trial's own.
- The one sized box around an artboard, `<div style="width: 390px; …">`, is the canvas's frame. It
  is not an element of the screen and its `style` is not counted.
- `page_contract` has no export rule for an artboard. `compile_rate` is not applicable: an
  artboard is not TypeScript.
- A picture written as `/_blob/<id>` cannot be checked and is not counted by `asset_correctness`.
  A picture written as its `/asset-manager/…` URL is checked like any other.

## Keeping the comparison fair

- Give Claude Design the brief exactly as `tasks/<task>/brief.md` has it, in a fresh canvas with
  only the design system installed. Take the first generation; do not follow up.
- `tasks/output-contract.md` asks for `.tsx` files, which Claude Design cannot write. Say in the
  manifest's `notes` what was sent in its place.
