---
name: atonce-collect
description: Lay the generations of Atonce workflow runs out as trial folders of the benchmark, with a screenshot of every screen, so they can be scored and shown like any other system's screens. Use when asked to run, collect, screenshot or score Atonce generations for the benchmark, or to view a collected Atonce run in the design system's storybook.
---

# Collect Atonce generations

Atonce keeps what a workflow run generated inside the design system: each screen as
`generations/<folder>/<page>.tsx`, and the components the run wrote itself under
`generations/<folder>/components/`. Collecting is a download, a layout, and one screenshot per
screen. One workflow run is one trial of one task.

## What must be attached

- **The design system under observation, as an MCP connector.** Its `ds_download` gives the
  screens and its `ds_view_screen` gives the screenshots. Without that connector there is no
  screenshot tool: say so and stop, do not look for another way to render an Atonce page.
- **The workflow connector of the same Atonce environment**, only when you also start the trials.

Use the connectors of the environment the user names. Use a production connector only when the
user says production.

## What you need from the user

- The run folder, `runs/<run>/`, and the system name in it, `atonce` unless told otherwise.
- The design system and the Atonce environment.
- The tasks and the number of trials, or the run ids when the trials already ran.

## Steps

1. **Start the trials.** Skip this when you were given run ids. For each task and trial, call
   `workflow_run` with `release_type` `assembler` and this `input_json`:

   ```json
   {
     "user_prompt": "<tasks/output-contract.md>\n\n<the body of tasks/<task>/brief.md>",
     "ds_name": "<design system id>",
     "ds_names": ["<design system id>"]
   }
   ```

   Send both texts as written. Leave out the front matter of the brief. Start no chat. Wait until
   `workflow_get_run` reports every run as completed.
2. **Write `runs/<run>/<system>/runs.json`**: one entry per trial, `"<task>/<trial>": "<run id>"`.
   A run that failed keeps its entry, so its trial is counted as failed instead of lost.
3. **Download the design system with its generations.** `ds_download` with `generations` true
   returns a signed link that expires in minutes. Fetch it at once with
   `curl -fLo ds.zip "<download_url>"` and unzip it into a new, empty folder outside the
   repository. Do not ask for `assets`: that zip is several hundred megabytes and the repository
   already holds the asset files.
4. **Lay out the trials.**
   `uv run python skills/atonce-collect/scripts/collect.py <unzipped design system> runs/<run>/<system> runs/<run>/<system>/runs.json`
   A run started without a chat writes into `generations/run_<first 32 hex digits of sha256(run id)>/`,
   and the script finds that folder itself. For each trial it prints the number of screens, and
   for each screen the path that step 5 takes. A trial without a screen is printed as
   `FAILED TRIAL` and keeps an empty folder. Running the script again keeps the screenshots.
5. **Take the screenshots.** For every screen line of step 4, call `ds_view_screen` with `path`
   set to the second column, such as `generations/run_<hash>/<page>.tsx`. The answer is an image
   that your client saves to a file and names in the result. Copy that file into the trial folder
   as `<page>` plus the file's own suffix, such as `home.jpg`. If the answer says the render queue
   is busy, ask again after a few seconds. Do not pass `force_refresh`.
6. **Write `runs/<run>/<system>/manifest.json`** once per system, as the README's step 4 says. The
   version is the Atonce environment and the release of the `assembler` workflow that ran. Say in
   `notes` how the trials were started and what the prompt was.
7. **Build the gallery.** `uv run python -m benchmark gallery runs/<run>`. It prints every screen
   that has no screenshot: there must be none.
8. **Score.** `make score RUN_ID=<run> SYSTEM=<system>`, or the `python -m benchmark score` line
   of the README.

## What the layout changes

A generated screen imports a design-system component through `@ds/components/<Name>`, or by a
relative path such as `../../components/<Name>`. The relative path is right where Atonce keeps a
generation and points nowhere in a trial folder, so the script writes it as
`@ds/components/<Name>`. Nothing else in a file is changed. Report how many files this touched: the
script prints it.

## View a collected run in the storybook

The storybook of a design system (`npm install`, then `npm run dev` in its folder) lists every
`generations/<folder>/<page>.tsx` under Screens. To see a collected run there:

1. **Resolve the picture ids.** A generated screen names a picture as
   `/api/v0/assets/by-global-id/<id>/content`, which only Atonce answers.
   `uv run python skills/atonce-collect/scripts/asset_ids.py runs/<run>/<system> <design system> <table.tsv>`
   prints every id of the run that has no line in the table yet. Look each one up with
   `asset_manager_get_asset` (`global_id`), and add a line to the table: the id, a tab, and the
   `Asset Manager path` of the answer. Run the script again until it prints no id. It checks every
   line against the run and the `asset-manager/` folder, and adds the lines that hold to
   `runs/<run>/<system>/asset-ids.json`. An id whose file the design system folder does not hold
   stays out: the run used a picture from outside the design system. List those ids in the
   manifest's `notes`.
2. **Copy the run into the storybook.**
   `uv run python skills/atonce-collect/scripts/storybook.py runs/<run>/<system> <design system>`
   Each trial becomes `generations/<run>-<system>-<task>-<trial>/`, with its pictures pointed at
   `/asset-manager/<path>`. A component the trial wrote itself that exports a preview also gets a
   screen of its own, named after the component.
3. **Remove the copy when you are done**, with the same command and `--remove`. A design system
   folder that is handed to a system under test must hold no generated screen.

## Keeping the comparison fair

- A run started through the workflow connector has no chat. It skips what a chat adds: the gate
  before the workflow, the history, and the preview. Say so in the manifest's `notes`.
- Take the first run of every trial. Do not rerun a trial because its result is weak. Rerun only a
  run that never started.
