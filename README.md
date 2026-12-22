# atonce-benchmark

A benchmark for screens that a design tool generates on top of a design system. Every system under
test gets the same design system and the same briefs. The benchmark then reads the code each system
produced and reports ten metrics on one scale, plus the share of trials that produced a screen at
all, so Atonce, Figma Make, Claude Design, or a person can be compared row by row.

It measures fidelity to the design system and to the brief. It does not grade taste, and it does not
render the screens.

## How it works

```mermaid
flowchart LR
    DS[("design system<br/>design-systems/ivi-ios-3/")] --> SUT
    T[("task set<br/>tasks/*/brief.md")] --> SUT
    SUT["system under test<br/>one fresh session per trial"] --> R[("runs<br/>runs/&lt;system&gt;/&lt;task&gt;/&lt;trial&gt;/")]
    DS --> S
    T --> S
    R --> S["python -m benchmark score"]
    S --> SC["7 scripted metrics<br/>scripts read the source"]
    S -. "--judge" .-> J["3 judged metrics<br/>a model reads the brief and the source"]
    SC --> O[("outputs/&lt;system&gt;/<br/>report.md · report.json")]
    J --> O
```

Three things go in:

- **A design system.** A folder with `components/*.tsx`, the compiled `styles/build.css`, the rules,
  and the root pages. The repository ships one, `design-systems/ivi-ios-3`.
- **A task set.** One brief per folder under `tasks/`. A brief is the prompt a person gives to every
  system, word for word. Beside it sits `requirements.md`, the fixed list of what the brief asks for.
  `tasks/output-contract.md` is the note every system gets before the brief. The repository ships 22
  tasks.
- **Runs.** What one system produced for each task, one folder per trial.

One command scores the runs of a system. Scripts compute seven metrics from the TSX source, and one
of them runs the TypeScript compiler. A model judges three more metrics from the brief and the
source, only when you pass `--judge`. One file, `judge.yaml`, holds the judge model and every
prompt.

One report comes out per system: a row per metric, and a table with a row per task.

Everything is Python. Node is present for one reason: `compile_rate` runs the real TypeScript
compiler with the options that Atonce applies to every generated page.

## Terms

| term | meaning here |
|---|---|
| system | the system under test that generated a set of screens, named by `--system` |
| screen | one `*.tsx` file a system generated |
| custom component | a component the system wrote itself: an import that lands on a file of the trial outside the design system's `components/`. A byte-identical copy of a design-system component counts as the design system |
| asset | a poster, a logo, a photo: an entry of the design system's asset list `assets.tsv`, or a file under its `assets/` folder |
| task | one brief a person gives to every system, as `tasks/<task>/brief.md`, with a category, its requirements and any attachments |
| requirement | one thing the brief asks for, as a line of `tasks/<task>/requirements.md`; the same list grades every system |
| output contract | `tasks/output-contract.md`: what the design system folder holds and which files to answer with, sent to every system before the brief |
| trial | one fresh session of a system given the brief of a task; a task is run several times per system |
| run | the screens one trial produced, under `runs/<system>/<task>/<trial>/` |
| failed trial | a trial folder without a screen: the system produced nothing that can be scored |
| manifest | `runs/<system>/manifest.json`: the version of the system, the model, and the date of the trials |
| metric | one quantity in `[0, 1]`, identified by a snake_case id such as `component_reuse` |
| scorer | the class that computes one metric; one module per metric, named after it |
| score | the value of a metric for one screen, plus the details that explain it |
| judge | the model that scores the judged metrics, named in `judge.yaml` and recorded in the report as `judge_model` |
| check | one thing a judge decides for a trial: an item, whether it passed, and the evidence |
| judgment | what the judge decided for one trial and one metric: every check |
| not applicable | the screen gave the metric nothing to judge, or the evidence is missing; excluded from the mean |
| coverage | the share of screens a metric could score |

## Run a benchmark

```mermaid
flowchart TD
    S1["1 · Install and run the tests"] --> S2["2 · Give the system the design system<br/>design-systems/ivi-ios-3/"]
    S2 --> A
    subgraph LOOP["3 · Run every task"]
        A["For each task and each trial,<br/>open a fresh session"] --> B["Send the output contract and<br/>the brief as written, attach its images"]
        B --> C["Take the first answer,<br/>change nothing"]
        C --> D["Save the screens to<br/>runs/&lt;system&gt;/&lt;task&gt;/&lt;trial&gt;/"]
    end
    D --> S4["4 · Write runs/&lt;system&gt;/manifest.json"]
    S4 --> S5["5 · Score the scripted metrics<br/>make score SYSTEM=…"]
    S5 --> S6["6 · Score the judged metrics<br/>add JUDGE=1"]
    S6 --> S7["7 · Read outputs/&lt;system&gt;/report.md,<br/>commit the report and the judgments"]
    S7 --> S8["8 · Repeat for the next system,<br/>compare the reports row by row"]
```

### 1. Install and run the tests

With Docker:

```sh
make test
```

Without Docker, with Python 3.13, [uv](https://docs.astral.sh/uv/), and Node 20 or later:

```sh
uv sync
npm ci --omit=dev
uv run pytest -q
```

### 2. Give the system the design system

Give the system `design-systems/ivi-ios-3/`. The folder holds the design system only. Screens that a
tool generated earlier are never part of it, and `design-systems/*/generations/` is ignored by git.

How a system takes the design system in is its own business. Atonce gets it as an uploaded design
system. Another tool gets it as a zip or a repository.

`assets.tsv` in that folder is the asset list: one asset per line, the URL to write in a screen and
its name. A system without Atonce's asset search picks its pictures from this file.

A design system folder is served as the web root. Every asset URL and font URL in it is absolute,
such as `/asset-manager/ivi/ios/files/posters/…`, and names a file at that same path below the
folder. To render a component or a screen, serve `design-systems/ivi-ios-3/` at `/`. Do not rewrite
the URLs to relative paths: `asset_correctness` looks up only the asset-manager URL forms in
`assets.tsv`. A tool that cannot serve
the folder at `/` maps the URLs in its own build and leaves the folder as it is.

Each folder under `design-systems/` is one design system and stands alone: nothing in it reads a
file of another design system. It carries its own `package.json` and `tsconfig.json`, which pin what
Atonce renders it with: React 19, TypeScript 5.8, Tailwind 4.3, and the `@ds/components/*` import
alias. In the folder, `npm install` and then:

- `npm run typecheck` checks every component and root page.
- `npm run css` compiles `styles/source.css` into `styles/build.css`.
- `npm run preview -- home` renders a root page in a browser, and `npm run preview -- components/Button`
  renders a component's own preview. It prints a local URL and rebuilds on every change.

The preview needs nothing outside the folder, and no Atonce service. `scripts/preview.mjs` bundles the
file as Atonce's preview iframe does: one script (esbuild, `iife`, automatic JSX) mounted on
`<div id="root">`, in a document that links `/styles.css`, with the folder served as the web root.
The scorers do not read these files. `compile_rate` copies `components/` into its own workspace and
uses the TypeScript of the repository root.

### 3. Run every task

A trial is one run of a task. For each folder in `tasks/`, run the same number of trials for every
system you compare. For each trial:

1. Open a fresh session, with no history from another trial.
2. Send `tasks/output-contract.md`, then the body of `brief.md`, both as written. Attach every image
   that sits beside the brief. The contract is the same for every system and every task. It says
   what the design system folder holds and which files to answer with.
3. Take the first answer. Do not follow up, and do not edit the result.
4. Save the result as a trial folder. If the system produced no screen, keep the folder and leave
   it empty. The report then counts a failed trial instead of losing it.

A trial folder holds one `.tsx` file per screen, and the components the system wrote itself under
`components/`:

```
runs/figma-make/
├── manifest.json
├── cancel_subscription_flow/
│   ├── 1/
│   │   ├── my_subscription.tsx
│   │   ├── cancel_reason.tsx
│   │   └── components/
│   │       └── RetentionOfferCard.tsx
│   └── 2/
│       └── …
└── refill_series_page/
    └── 1/
        └── series.tsx
```

The benchmark reads a trial folder by these rules:

| what | rule |
|---|---|
| screens | Every `*.tsx` and every `*.dc.html` outside a `components/` folder is a screen. Leave out the app shell, the router, and the entry file. |
| custom components | Put them in `components/` beside the screens. A screen imports them by a relative path or through the alias it uses for the design system, such as `@/components/RetentionOfferCard`. If a source is missing, `compile_rate` and `custom_components` are not applicable for the screens that import it. |
| design-system components | Import them through any alias that ends in `components/<Name>`, such as `@ds/components/Button` or `@/components/Button`. A copy of the component file with unchanged bytes also counts. |
| assets | Write a URL from `assets.tsv` of the design system. A file under an `assets/` folder of the design system, by its path or as an unchanged copy, also counts. |
| the folder name | The first folder is the task id, exactly as under `tasks/`. The second is the trial, any name. A folder that names no task stops the run. A trial folder without a screen is a failed trial. |

### 4. Write the manifest

`runs/<system>/manifest.json` records what cannot be recovered later:

```json
{
  "version": "the version or build of the system",
  "model": "the model the system generated with",
  "date": "2026-11-11",
  "notes": "optional"
}
```

### 5. Score the scripted metrics

```sh
make score SYSTEM=figma-make
```

The command scores `runs/figma-make` against the task set in `tasks/`. Without Docker:

```sh
uv run python -m benchmark score --ds design-systems/ivi-ios-3 \
    --screens runs/figma-make --tasks tasks --system figma-make --out outputs
```

### 6. Score the judged metrics

```sh
export ANTHROPIC_API_KEY=…
make score SYSTEM=figma-make JUDGE=1
```

The judge is the model that `judge.yaml` names. Use one judge model for every system you compare,
and not the model that a compared system generates with. The run starts with one free call that
reports a missing key or an unknown judge model before anything is scored.

A judgment is stored and reused, so a second run costs nothing and an interrupted run resumes.

### 7. Read the report and commit it

`outputs/<system>/report.md` is the table that the run prints. Commit `report.md`, `report.json`,
and the `judgments/` folder. The `screens/` folder holds one file per screen with every score and
its details. Git ignores it.

### 8. Compare systems

Score every system with the same commit of this repository, the same task set, the same number of
trials, and the same judge model. Run the same tasks for every system, because a mean covers only
the tasks that have runs. Then read the reports side by side. The metric rows and the task
table are the same for every system. No command merges the reports.

## Repository structure

```
├── design-systems/
│   ├── ivi-ios-3/                the reference design system, one folder per design system, served as the web root
│       ├── components/           113 components, one file each
│       ├── styles/build.css      the compiled CSS, which defines the known class names
│       ├── rules/, AGENTS.md     the rules a generator follows
│       ├── package.json, tsconfig.json   its own dependencies and compiler options, for use outside the benchmark
│       ├── scripts/preview.mjs   `npm run preview`: renders a page or a component from this folder alone
│       ├── assets.tsv            the asset list: a URL and a name per asset
│       ├── asset-manager/ivi/ios/files/  the asset files, 845 MB
│       └── *.tsx                 23 root pages, the product's own screens
│   └── ivi-ios-claude/           the Claude Design form of ivi-ios-3, built from it and complete on its own, assets included
├── skills/claude-design-adapter/ the skill and script that build that form from a base design system
├── skills/claude-design-collect/ the skill and script that download a Claude Design canvas as a trial
├── tasks/<task>/brief.md         the task set: one brief per folder, its attachments beside it
├── tasks/<task>/requirements.md  what the brief asks for, one requirement per line
├── tasks/output-contract.md      the note every system gets before the brief
├── judge.yaml                    the judge: its model and every prompt of the judged metrics
├── benchmark/                    the Python package
│   ├── cli.py                    `python -m benchmark score …`
│   ├── catalog.py                DesignSystem: component descriptions and roles, CSS classes, file hashes
│   ├── screen.py                 Screen: the tree-sitter parse of one TSX file
│   ├── markup.py                 the same Screen, read from a Claude Design artboard
│   ├── resolve.py                where each import lands
│   ├── tasks.py                  Task, Manifest, and the `<task>/<trial>/` rule
│   ├── report.py                 per-screen reports, aggregation, the Markdown tables
│   └── scorers/                  one module per metric, named after it
│       ├── __init__.py           SCORERS, the registry and the report order of the scripted metrics
│       ├── base.py               Score, Scorer, ScreenScorer
│       ├── judge.py              Judge, the scorer behind every judged metric
│       └── judge_config.py       the schema of judge.yaml, and the rules and reference blocks it can name
├── tests/                        pytest, on a small design system built in a temp folder
├── Dockerfile, docker-compose.yml, Makefile    `make test` and `make score` run in one container
├── pyproject.toml, uv.lock       the Python project
└── package.json, package-lock.json   TypeScript and the React types that `compile_rate` needs
```

The repository ships no `runs/` folder and no `outputs/` folder. A benchmark of a system creates
`runs/<system>/` by hand and `outputs/<system>/` by the score command.

### A task

A task is a folder under `tasks/` with a `brief.md`:

```
---
category: flow
---
Design a subscription cancellation flow focused on retaining the person, 5 to 6 screens: …
```

The body is the prompt, in English, exactly as a person types it into a system. The front matter
names the category.

`requirements.md` beside it lists what the brief asks for, one line that starts with `- ` per
requirement, in the words of the brief. `task_completion` grades every system against this list. A
task without one stops the run.

The categories:

| category | what the brief asks for | tasks |
|---|---|---|
| `refill` | one of the pages of the design system with different content and assets, and nothing new | 6 |
| `screen` | one screen | 6 |
| `flow` | several related screens | 10 |

An image beside `brief.md` is an attachment. A brief uses one to say "use this screenshot as a
picture" or "use this screenshot as the base of the design". The 22 briefs come from real requests to
Atonce, with company names removed. None of them has an attachment.

### The command

```sh
python -m benchmark score --ds <design system> --screens <folder> --system <name> --out <folder>
    [--tasks <task set>] [--judge]
```

| option | meaning |
|---|---|
| `--ds` | a folder with `components/*.tsx` and `styles/build.css` |
| `--screens` | the folder to score. Every `*.tsx` under it is a screen, except files inside a `components/` folder |
| `--system` | the name of the system under test. The report goes to `<out>/<system>/` |
| `--tasks` | the task set. The screens folder is then read as `<task>/<trial>/*.tsx` |
| `--judge` | also score the metrics that `judge.yaml` defines. Needs `--tasks` and `ANTHROPIC_API_KEY` |

`make score` takes the same choices as `DS`, `SYSTEM`, `SCREENS`, `TASKS`, and `JUDGE`. `SCREENS`
is `runs/<SYSTEM>` and `TASKS` is `tasks` unless you set them.

The run stops with an error, and writes no report, in these cases: the screens folder does not
exist or holds no screen and no trial, a task has no requirements, a run folder names no task, the
manifest or `judge.yaml` cannot be read, TypeScript is not installed, the compiler dies or reports an error without
a file, the key is missing, or a model other than the judge answers. The folder names and the
manifest are checked before anything is scored.

### The output

```
outputs/figma-make/
├── report.md         the tables below
├── report.json       the same numbers, plus the manifest, the judge model, the trials without a
│                     screen, and the tasks without runs
├── judgments/<metric>/<task>/<trial>.json    what the judge decided, with its evidence
└── screens/<task>/<trial>/<screen>.json      every score of one screen, with its details
```

`report.md` has one row per metric and, with `--tasks`, one row per task:

```
# figma-make

42 screen(s)

| metric | mean | coverage | scored | n/a |
|---|---|---|---|---|
| trial_success   | … | … | … | … |
| component_reuse | … | … | … | … |
| …               |   |   |   |   |

## Tasks

| task | category | trials | trial_success | component_reuse | … | task_completion | … |
|---|---|---|---|---|---|---|---|
| cancel_subscription_flow | flow | 3 | … | … | … | … | … |

Trials without a screen: cancel_subscription_flow/3

Tasks without runs: tv_sign_in_flow
```

A per-screen file names the offenders with their line numbers:

```json
{
  "screen": "cancel_subscription_flow/1/cancel_reason.tsx",
  "scores": {
    "component_reuse": { "value": 1.0, "details": ["design system: 12"] },
    "page_contract": { "value": 0.8, "details": ["exports: 1 named, default=True; one named export expected"] },
    "compile_rate": { "value": 1.0, "details": [] }
  }
}
```

## Metrics

| metric | kind | what it measures | not applicable when |
|---|---|---|---|
| `trial_success` | counted | with `--tasks`: the share of trials that produced at least one screen | never |
| `component_reuse` | scripted | the share of JSX elements on a screen that are design-system components | the screen has no JSX elements |
| `import_resolution` | scripted | the share of imports that the design system resolves | the screen has no imports |
| `custom_components` | scripted | the share of custom components that do not duplicate a design-system component | the source of a custom component is missing |
| `page_contract` | scripted | the share of the page rules that the screen keeps | never |
| `design_tokens` | scripted | the share of class names that the compiled CSS of the design system knows | the screen has no class names |
| `asset_correctness` | scripted | the share of asset references that are assets of the design system | the screen references no assets |
| `compile_rate` | scripted | 1 when the screen passes the TypeScript check, 0 when it does not | the only errors come from a custom component whose source is missing, or the screen is an artboard |
| `task_completion` | judged | the share of the requirements of the brief that the trial meets | never |
| `cross_screen_consistency` | judged | the share of recurring decisions that every screen of the trial makes the same way | the trial has one screen |
| `novel_section_handling` | judged | the share of self-built sections that were needed and use the components of the design system | the trial built nothing of its own |

### How a score becomes a number in the report

Every metric yields a `Score` per screen: a `value` in `[0, 1]` and a list of `details`. A value of
`None` means **not applicable**. Not applicable screens are counted but excluded from the mean, so a
system is never rewarded or punished for silence. The report prints the **coverage** of a metric,
the share of screens it could score, beside the mean. A high mean over few screens then reads as
what it is.

```mermaid
flowchart LR
    A["a score per screen<br/>a value, or not applicable"] --> B["mean per trial"]
    B --> C["mean per task"]
    C --> D["mean over tasks<br/>the number in the report"]
```

With `--tasks`, the mean is taken per trial, then per task, then over tasks. A task with ten screens
then weighs the same as a task with one. Coverage and the scored and n/a counts stay per screen.
Without `--tasks`, the mean is taken over the screens.

A judged metric belongs to a trial. The benchmark writes the score of the trial on each of its
screens, so the same aggregation holds.

A failed trial has no screen to score, so it gets a row of its own, `<task>/<trial>/(no screen)`.
On that row `trial_success` is `0`, and with `--judge` so is `task_completion`, because a trial that
produced nothing met no requirement. Every other metric describes code that was written, and is not
applicable there. Read each of those means next to `trial_success`: they describe the trials that
produced something.

### How an import is resolved

Every scorer that asks "is this the design system" asks `benchmark/resolve.py`. It looks at where an
import lands, not at how the import is spelled:

| import | resolves to |
|---|---|
| `react` | react |
| relative, landing inside the `components/` folder of the design system | design system, or "not a component" when no such file exists there |
| relative, landing on a file whose bytes equal a design-system component | design system |
| relative, landing on any other existing file | custom component |
| relative, landing nowhere | missing: a custom component whose source was not exported |
| non-relative, ending in `components/<Name>`, with a `components/<Name>.tsx` beside the screen | custom component, or design system when the file is an unchanged copy. The trial's own file wins over a design-system component of the same name |
| non-relative, ending in `components/<Name>`, with `<Name>.tsx` in the design system | design system, whatever the alias (`@ds/`, `@/`, `~/ui/`) |
| anything else | outside the design system |

An import of a folder, such as `./components`, lands on its `index.ts` or `index.tsx`. An
`export … from` counts as an import.

A root page that imports `./components/Navbar`, a generated screen that imports
`@ds/components/Navbar`, and an export from another system that imports `@/components/Navbar` all
score the same. A system that copies `Button.tsx` into its project unchanged still gets credit for it.

### A Claude Design artboard

Claude Design writes no TSX. A screen of its canvas is an artboard, one `.dc.html` file of markup.
`benchmark/markup.py` reads it into the same `Screen` as a `.tsx` file, so the scorers do not know
the difference:

| in the artboard | read as |
|---|---|
| `<x-import component-from-global-scope="Ivi.Button">` | the element `Button`, imported from `@ds/components/Button` |
| `<dc-import name="Card">` | the element `Card`, a custom component: the file `Card.dc.html` beside the screen or under `components/` |
| any other tag | raw HTML |
| `<sc-for>`, `<sc-if>` | nothing: its children stand where it stands |
| `<helmet>`, `<script>`, `<style>` | nothing |
| the one `<div>`, `<main>` or `<section>` that holds the whole artboard | nothing: the canvas needs every artboard in one sized box, so the box is the canvas's frame. The page root is a fragment and its children are the box's |
| `class="…"`, `class-name="…"` | class names; a name with a `{{slot}}` in it is left out |
| any `style="…"`, on a tag or on an `x-import` | inline CSS |
| an attribute value, a string of the `text/x-dc` script | a string; a value that is one `{{slot}}` is left out, and a slot inside a value is a hole |

Two rules differ. An artboard exports nothing, so `page_contract` leaves the export check out:
`value = passed / (2 + number of checked children)`. And `compile_rate` is not applicable.

`skills/claude-design-collect/` downloads a canvas into a trial folder.

### component_reuse

The instance census. Every JSX element except fragments is classified:

```mermaid
flowchart TD
    E[element tag] --> L{lowercase?}
    L -->|yes| RAW[raw html]
    L -->|no| SRC{import resolves to?}
    SRC -->|"the design system"| DS[design system]
    SRC -->|"a custom component, present or missing"| CUSTOM[custom component]
    SRC -->|"anything else, or not imported"| UNK[unknown]
```

`value = design system instances / all instances`. The details carry the four counts, so the raw
HTML share and the custom component share can be read off the same score.

### import_resolution

The share of import statements that the design system resolves.

- Resolves: `react`, the design system under any alias or relative path, a custom component next to
  the screen, and a custom component whose source is missing. The last one is the business of
  `custom_components`.
- Does not resolve: a design-system component that does not exist, and any other module, such as
  `clsx`, `lucide-react`, or `next/image`.

### custom_components

Custom component discipline for screens whose relative imports land outside the design system:

- A custom component that duplicates the name of a design-system component is a violation. An
  unchanged copy is not a custom component at all.
- A custom component whose source is missing cannot be judged. The screen is not applicable.
- A screen with no custom components scores `1.0`.

### page_contract

The page contract from `rules/pages.md` of the design system, as checks that pass or fail:

| check | passes when |
|---|---|
| root | the page returns a fragment (`<>`, `<Fragment>`, `<React.Fragment>`), not a wrapper element |
| child × N | each direct child is `Sticky`, or a component whose description line starts with `Section` |
| exports | exactly one named export and no default export |
| style | no raw HTML element carries `style=`, and no component is handed a `style={{…}}` object. A string `style` prop of a component is not CSS |

`value = passed / (3 + number of checked children)`. Direct children that are custom components are
not checked here, because the design system carries no role for them. The role of a component comes
from the first `* Section…` or `* Part…` line of its doc comment. A generator reads the same line
when it chooses a component.

### design_tokens

The share of `className` tokens that the compiled CSS of the design system knows. `styles/build.css`
is the Tailwind output for the design system itself, so a class is known exactly when the design
system uses it somewhere. A new arbitrary value such as `p-[13px]`, a utility that the design system
never needed, and a made-up name all count as unknown. A page built only from sections has no class
names, which is the intended state, and is not applicable.

A `className` may be an expression. Every string inside it is read as its own list of classes, so
`cond ? 'flex' : 'hidden'`, `clsx('flex', open && 'hidden')` and a template literal all count. Two
kinds of string are left out. One only decides which class applies: the condition of a ternary, an
operand of `===`, the key of a lookup, an argument of a method such as `tab.startsWith('ho')`. The
other is the half of a name that is glued to an expression, as the `w-` in `` `w-${size}` ``.

### asset_correctness

The share of asset references that are assets of the design system. A string counts as an asset
reference when it starts with an asset-manager URL form, starts with `data:image` or `blob:`, or ends
with an image, video, audio, or font extension, a query string aside. An `http(s)://` link also
counts when the prop, key or constant that holds it is named like a picture: `src`, `imageSrc`,
`poster`, `avatarUrl`, `logo` and the like. A stock photo link has no extension, and this is how it
is caught. Any other `https://` link, such as an `href`, is text and is ignored. Each reference
then resolves:

| reference | counts as |
|---|---|
| an asset-manager URL (`/asset-manager/…`, `/api/v0/assets/…`) whose asset is in `assets.tsv` | the design system |
| an asset-manager URL whose asset is not in `assets.tsv` | not in the asset list |
| a path that lands inside `assets/`, from the folder of the screen or from the root of `assets/` | the design system |
| a path that lands on a file whose bytes equal a file in `assets/` | the design system, a copy |
| a path that lands on any other file | not a design system asset |
| `https://`, `data:`, `blob:` | not a design system asset |
| a template with `${…}` in it, other than one of those | built at run time, so it cannot be looked up |
| a path that lands nowhere | not found |

The asset manager serves one asset under several URL forms: by id, by version, by scope, by file
path. So an asset is matched by its id (`gid_asset_…`), or by its path below `files/`, and not by
the whole URL. A design system without an `assets.tsv` accepts every asset-manager URL as written.
A template with an expression in it is read as one string with a hole, such as
`/files/flags/flag_${}.svg`. It names no asset that can be looked up, so it does not pass.

### compile_rate

The real type gate. The scorer builds one temporary workspace per run and runs `tsc --noEmit` once
over every screen:

```mermaid
sequenceDiagram
    participant S as CompileRateScorer
    participant W as temp workspace
    participant T as node tsc.js
    S->>W: copy the components/ of the design system
    S->>W: copy the folder of each screen
    S->>W: symlink node_modules (typescript, @types/react)
    S->>W: write declarations.d.ts (images, fonts, css modules)
    S->>W: write tsconfig.json (strict, react-jsx, every alias seen → ./components/*)
    S->>T: tsc -p tsconfig.json --pretty false
    T-->>S: file(line,col): error TSxxxx: message …
    S->>S: group the diagnostics by file
```

The compiler options mirror the gate that Atonce runs on every generated page, so a screen that
fails here fails there. Every alias that the screens use for the design system gets a `paths` entry,
so `tsc` resolves an import the way the scorers do.

A screen carries the diagnostics of the custom components it pulls in, directly, through another
custom component, or through an index file that re-exports them, so a screen whose own component
does not compile fails. The details name the
component file. When a screen or a custom component imports a custom component through an alias,
the workspace copy of that import is pointed at the file, because `tsc` maps an alias to one folder,
the design system's. The line numbers stay as they are.

`value` is `1.0` with no diagnostics and `0.0` otherwise. The details are the diagnostics. One
exception: a "cannot find module" diagnostic for an import that the resolver marked missing says
nothing about the screen. If that is the only kind of diagnostic, the screen is not applicable.

A screen under the root of the design system keeps its place in the workspace. A screen from
elsewhere keeps its path below the folder that all screens of the run share, because the trial
folders of different tasks carry the same names. If `tsc` reports an error without a file, or exits
with an error and no diagnostic, it did not check the screens, and the run stops.

### Judged metrics

Three metrics need a reader, not a script. They are scored only with `--judge`, and each is judged
per trial by one model.

One file configures the judge, `judge.yaml`. It holds the model and every prompt:

```yaml
model: claude-opus-5-5
effort: medium
max_tokens: 16000

preamble: |
  You are grading one entry in a public benchmark of design tools. …

closing: |
  For evidence, name the file and the element or text that decides the item. …

metrics:
  task_completion:
    failed_label: not met
    applies_to: every_trial
    items: requirements
    reference: [pages_named_in_the_brief]
    rubric: |
      The <requirements> block lists what the brief asks for, one numbered requirement per line. …
```

| key | meaning |
|---|---|
| `model`, `effort`, `max_tokens` | the judge model and how it is called |
| `preamble` | sent before every rubric: what the judge is looking at |
| `closing` | sent after every rubric: what counts as evidence, and how strict to be |
| `metrics.<id>` | one judged metric. The id is the name of its row in the report |
| `rubric` | what an item is, and when an item passes |
| `failed_label` | the label of a failed item in the details |
| `applies_to` | which trials are judged. For any other trial the metric is not applicable, and the judge is not called |
| `reference` | the blocks that the judge gets beyond the brief and the files |
| `items` | where the items come from: `listed_by_the_judge`, the default, or `requirements` |

The system prompt of a metric is the `preamble`, its `rubric`, and the `closing`, in that order.

`applies_to` takes one of these values:

| value | the trials that are judged |
|---|---|
| `every_trial` | all of them |
| `trials_with_several_screens` | the trials with two or more screens |
| `trials_with_self_built_parts` | the trials with a custom component, or with raw HTML on a screen |

`reference` takes any of these values:

| value | the block that the judge gets |
|---|---|
| `pages_named_in_the_brief` | `<reference_page>`: each page of the design system that the brief names in backticks, such as `series` |
| `design_system_components` | `<design_system_components>`: every component of the design system with its one-line description |

With `items: requirements` the items are fixed: the judge gets the lines of the task's
`requirements.md` in a `<requirements>` block and returns one check per requirement, in order. A
verdict with another number of checks is not applicable and is not stored, and a trial that
produced no screen scores zero. `task_completion` is set this way. For the other two metrics the
judge lists the items itself, because what recurs and what was built differ from trial to trial.

Every judge also gets, per trial, a `<brief>` block, any image beside the brief, and one `<file>`
block per `*.tsx` of the trial, the custom components under `components/` included. The judge is not
given a rendered screen. Every judgment is made from the source.

To change a prompt, edit `judge.yaml`. To add a judged metric, add an entry under `metrics`. Both
need no code. A new `applies_to` rule or a new `reference` block is code, in
`benchmark/scorers/judge_config.py`. A file with an unknown key or an unknown value stops the run,
and the error names the key and the values it takes.

For each metric the judge returns a list of checks: an item, whether it passed, and the evidence,
which is the file and the element that decides it. `value = passed items / all items`. The details
carry one line per failed item.

The repository ships three judged metrics:

| metric | an item is | it passes when |
|---|---|---|
| `task_completion` | a line of the task's `requirements.md`: a screen, an element on a screen, a constraint | the code as written renders or does it, on whichever screen |
| `cross_screen_consistency` | a decision that recurs on two or more screens: the chrome, how a kind of thing is presented, a custom component, a repeated name or price | every screen that makes the decision makes it the same way |
| `novel_section_handling` | something that the system built itself: a custom component, or raw HTML that stands in for a section | no component of the design system does that job, and it uses the components of the design system for what they cover |

`task_completion` asks whether the brief was answered. A refill brief builds on a page of the design
system, and "keep its layout" cannot be judged without that page, so the judge is shown it. A
requirement that a picture is an asset of the design system passes when the screen shows it by an
asset URL or path of the design system. Whether that asset exists is the business of
`asset_correctness`.

`cross_screen_consistency` asks whether the screens read as one product. It does not grade whether a
decision is good, only whether it is kept. A difference that the brief asks for is not an
inconsistency.

`novel_section_handling` asks what the system did where the design system had no ready section. An
item fails when it is a second version of something the design system has, or when it draws its own
button, icon, or avatar where a component exists. The description line that the judge reads for each
component is the line a generator reads when it chooses one.

Each judgment is stored as `outputs/<system>/judgments/<metric>/<task>/<trial>.json`, with the model
that answered, its token counts, and a hash of everything the judge was given:

```json
{
  "key": "835e70e8…",
  "model": "claude-opus-5-5",
  "input_tokens": 9100,
  "output_tokens": 640,
  "checks": [
    { "item": "a reason picker", "passed": true, "evidence": "cancel_reason.tsx: CellGroup with five reasons" },
    { "item": "the access end date", "passed": false, "evidence": "cancel_confirmed.tsx shows no date" }
  ]
}
```

A stored judgment is reused for as long as the brief, the files, the prompts, the model, and the
effort are unchanged. An edit to one rubric in `judge.yaml` has that metric judged again, and no
other. Delete a judgment file to have that trial judged again.

Five rules keep the numbers comparable:

- **One list of requirements per brief.** Every system is graded against the same lines of
  `requirements.md`, so two systems are never held to two different lists.
- **One judge per comparison.** `judge.yaml` names the model, and `report.json` records it as
  `judge_model`. A run stops if another model answers, and there is no fallback to a second model.
- **A judgment is kept, not re-asked.** The current models accept no sampling parameters, so the same
  question can get a different answer. The stored judgment is the answer of record.
- **No verdict is not a zero.** A judge that declines or is cut off leaves the trial not applicable.
- **Credentials and the model are checked first.** One free call at the start of a run reports a
  missing key or an unknown model before anything is scored.

## How the code is organized

```mermaid
flowchart LR
    DS[("design system")] --> Catalog["DesignSystem.load<br/>descriptions and roles,<br/>CSS classes, file hashes"]
    Screens[("screens<br/>**/*.tsx")] --> Parser["ScreenParser<br/>tree-sitter TSX"]
    Parser --> Screen["Screen<br/>imports · elements · root children<br/>exports · string literals"]
    Catalog --> Scorers
    Screen --> Scorers
    subgraph Scorers["SCORERS, scripted"]
        direction TB
        R[component_reuse] --- I[import_resolution] --- U[custom_components] --- C[page_contract] --- T[design_tokens] --- A[asset_correctness] --- K[compile_rate]
    end
    Tasks[("task set")] --> Judges
    Config[("judge.yaml")] --> Judges
    Catalog --> Judges
    Screen --> Judges
    subgraph Judges["Judge, one per metric of judge.yaml, with --judge"]
        direction TB
        TC[task_completion] --- CS[cross_screen_consistency] --- NS[novel_section_handling]
    end
    Scorers --> Reports["screen_reports<br/>one ScreenReport per file"]
    Judges --> Reports
    Reports --> Agg["aggregate<br/>per screen, or per trial and per task"]
    Agg --> Out[("outputs/&lt;system&gt;/")]
```

Each screen is parsed once. Six scripted scorers look at one screen at a time. `compile_rate` takes
the whole list, because one `tsc` run over every screen takes seconds and one run per screen takes
minutes. The judged metrics look at one trial at a time.

```mermaid
classDiagram
    class Scorer {
        <<abstract>>
        +name: str
        +score(screens, ds) Scores
    }
    class ScreenScorer {
        <<abstract>>
        +score_screen(screen, ds) Score
    }
    class Judge {
        +name: str
        +score(screens, ds) Scores
    }
    note for Judge "one instance per metric of judge.yaml"
    class Score {
        +value: float | None
        +details: list[str]
    }
    Scorer <|-- ScreenScorer
    Scorer <|-- CompileRateScorer
    ScreenScorer <|-- ComponentReuseScorer
    ScreenScorer <|-- ImportResolutionScorer
    ScreenScorer <|-- CustomComponentsScorer
    ScreenScorer <|-- PageContractScorer
    ScreenScorer <|-- DesignTokensScorer
    ScreenScorer <|-- AssetCorrectnessScorer
    Scorer <|-- Judge
    Scorer ..> Score
```

### What the parser extracts

`screen.py` walks the tree-sitter TSX tree once and keeps the fields below. `markup.py` fills the same
fields from an artboard.

| field | what it is | used by |
|---|---|---|
| `imports` | the module source and the local names that each import or `export … from` binds | import_resolution, component_reuse, page_contract, custom_components |
| `elements` | every JSX element: tag, line, `className` tokens, whether it carries inline CSS | component_reuse, design_tokens, page_contract, novel_section_handling |
| `root_tag`, `root_children` | the JSX that the page function returns, and the tags of its direct children | page_contract |
| `named_exports`, `default_export` | the export form of the file | page_contract |
| `strings` | every string literal in the file; a template that has `${…}` in it is one string with `${}` for each expression | asset_correctness |
| `image_sources` | the strings held by a prop, key or constant named like a picture | asset_correctness |

The page is the component the file exports. Its root is the largest tree that function itself
returns, by a `return` or as the body of an arrow function. A helper beside it or inside it may
return a larger tree and is not the page. A file that exports no function falls back to the largest
tree any function returns.
`className={clsx('a', cond && 'b')}` yields `a` and `b`, because the parser reads each string inside
the expression. An `export interface`, an `export type` and a `type` in an export clause are not
named exports of the page, and `export { Page as default }` is a default export.

### Add a metric

To add a scripted metric:

1. Create `benchmark/scorers/<metric_id>.py`. Subclass `ScreenScorer` when the metric looks at one
   screen at a time, or `Scorer` when it needs the whole list, as `compile_rate` does.
2. Set `name = "<metric_id>"`. Return a `Score` with a value in `[0, 1]`, or `None` when the screen
   gives the metric nothing to judge. Put the offenders and their line numbers in the details.
3. Add an instance to `SCORERS` in `benchmark/scorers/__init__.py`, at the row where the metric
   belongs in the report.
4. Add a test in `tests/test_scorers.py` that asserts the value and the details for a good and a bad
   fixture screen.
5. Add the metric to the table and the sections under [Metrics](#metrics).

To add a judged metric, add an entry under `metrics` in `judge.yaml`. See
[Judged metrics](#judged-metrics).

A registry test fails on a scorer module that is not in `SCORERS`, on a duplicate name, and on a name
that differs from its module name.

### Tests

`tests/conftest.py` builds a design system with four components in a temp folder: `Navbar` as top
chrome, `Sticky`, `PosterShelf` as a section, and `Button` as a part. It adds a screen that follows
every rule, a screen that breaks every rule, a root page that imports relatively, a screen that
imports through another alias, a screen that copied `Button.tsx` next to itself, and a screen with
every kind of asset reference. A small task set and a runs folder sit on top.

Each scorer has a test that asserts both the value and the details. The tests run the real `tsc`, so
they need `npm ci --omit=dev`. The tests of the judged metrics read the shipped `judge.yaml` and put
a stand-in in place of the client, so they need no key and make no call. CI runs `ruff`, `pyright`,
and `pytest` on every push and pull request.

## Limits

- **The benchmark reads source.** It does not render a screen, so it says nothing about pixels,
  overflow, or how a screen looks. It reads TSX, and the artboards of a Claude Design canvas. A
  system that exports any other HTML cannot be scored.
- **An artboard is scored on fewer rules.** `compile_rate` is not applicable, so nothing scripted
  says whether a component was given props it accepts. A picture written as `/_blob/<id>` is not
  checked.
- **No judgment from a real model is in the repository.** The judged metrics are tested with a
  stand-in for the model. Read the first real judgments by hand before you publish a number.
- **No run of a task is in the repository.** The repository ships no `runs/` folder and no report
  with a task table.
- **The asset list knows no ids.** `assets.tsv` holds the 4192 files of the asset manager's export,
  each with its path as its name. The export carries no ids, so a picture written by id
  (`gid_asset_…`) reads as "not in the asset list", even when its file is in the export.
- **The asset files are heavy.** `asset-manager/ivi/ios/files/` is 845 MB. The ten videos, 583 MB, are in
  Git LFS, so a clone without `git-lfs` gets small pointer files in their place. No scorer reads
  the folder. It is there for a system that needs the pictures.
- **The design system has no `assets/` folder.** A path-based asset reference resolves
  to "not found".
- **Atonce's download has no custom component sources.** It leaves out the components Atonce
  wrote for a chat, so a run of Atonce needs them fetched separately, or `compile_rate` and
  `custom_components` stay not applicable where they matter most.
- **Failed trials lower two numbers only.** `trial_success` and `task_completion` count a failed
  trial as zero. The other means describe the trials that produced a screen.
- **No spread.** The report gives a mean per task and no interval, so a difference between two
  systems says little until several trials per task back it.
- **Two judged metrics have no fixed list.** For `cross_screen_consistency` and
  `novel_section_handling` the judge names the items per trial.
- **One design system.** Every number is for `ivi-ios-3`. `page_contract` encodes the page rules of
  that design system.
- **No task has an attachment.** The task format and the judge carry images, and no brief uses one.

## Design Arena

[Design Arena](https://www.designarena.ai/) is the crowdsourced arena for AI-generated design. A
visitor types a prompt, four hidden models generate, two random pairs are shown side by side, and
five pairwise human votes per session feed a Bradley-Terry rating (`400 × log10(strength)`, shown as
Elo). It has a "Builder" board for tools next to its model boards, and it buckets website prompts
into categories such as landing page, dashboard, and e-commerce. As of October 2026 it cannot be run
from here:

- **Nothing to run.** No public prompt set, no dataset of generations or votes, no API, no open
  harness, and no documented way to enter the builder pool.
- **Terms forbid it.** The terms of service prohibit scraping or downloading content with automated
  tools, and using the service for commercial purposes or for the benefit of third parties.
- **It measures something else.** Arena entries are single-file HTML from a bare prompt, judged on
  taste. This benchmark measures fidelity to a given design system, which an arena without the
  design system cannot see.

Two parts of its method transfer. The task set carries a category per brief, as the arena buckets its
prompts. Pairwise preference with a Bradley-Terry rating is not implemented here.
