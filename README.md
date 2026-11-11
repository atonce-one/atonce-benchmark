# atonce-benchmark

A benchmark for screens generated on top of a design system. It answers one question per screen:
how much of the screen is the design system, and how much is something else. The same scorers run
over screens produced by any system under test, Atonce, Claude Design, Figma Make, or a person, so
the numbers are comparable across systems.

Everything here is Python. Node is present for one reason: `compile_rate` runs the real TypeScript
compiler, the same gate the product applies to every generated page.

## Glossary

| term | meaning here |
|---|---|
| benchmark | the design system, the screens, the scorers and the report together |
| system | the system under test that generated a set of screens, named by `--system` |
| screen | one `*.tsx` file a system generated |
| custom component | a component the system wrote itself: a relative import that lands on a file outside the design system's `components/`. A byte-identical copy of a design-system component counts as the design system |
| metric | one quantity per screen, in `[0, 1]`, identified by a snake_case id such as `component_reuse` |
| scorer | the class that computes one metric; one module per metric, named after it |
| score | a metric's value for one screen plus the details that explain it |
| task | one brief a person gives to every system, as `tasks/<task>/brief.md`, with a category and any attachments |
| trial | one fresh session of a system given a task's brief; a task is run several times per system |
| run | the screens one trial produced, under `runs/<system>/<task>/<trial>/` |
| manifest | `runs/<system>/manifest.json`: the system's version, the model and the date of the trials |
| judge | the model that scores a judged metric, one per comparison, named in the report as `judge_model` |
| check | one thing a judge decides for a trial: an item, whether it passed, and the evidence |
| judgment | what the judge decided for one trial and one metric: every check |
| asset | a file under the design system's `assets/` folder: a poster, a logo, a photo |
| not applicable | a screen gave the metric nothing to judge, or the evidence is missing; excluded from the mean |
| coverage | the share of screens a metric could score |

## Layout

```
├── design-systems/
│   └── ivi-ios-3/            reference design system: components/, styles/build.css, rules/, assets/,
│       └── generations/      and its 613-screen Atonce corpus (one folder per chat session)
├── tasks/<task>/brief.md     the task set: one brief per folder, with its attachments beside it
├── runs/<system>/<task>/<trial>/   what each system produced per task and trial, plus manifest.json
├── benchmark/                the Python package
│   ├── catalog.py            DesignSystem: component roles, compiled CSS class set
│   ├── screen.py             Screen: tree-sitter parse of one TSX file
│   ├── resolve.py            where each import lands: react, design system, custom component, missing, outside
│   ├── tasks.py              Task and Manifest: the task set and a run's manifest
│   ├── scorers/              one module per metric, named after it; SCORERS and JUDGES in __init__.py are the registry
│   ├── report.py             per-screen reports, aggregation, Markdown table
│   └── cli.py                `python -m benchmark score ...`
├── tests/                    pytest: a fixture design system with one good and one bad screen
├── outputs/<system>/         report.json, report.md, judgments/**.json and screens/**.json (the last is gitignored)
├── Dockerfile                python 3.13 + uv + node 20 + typescript
├── docker-compose.yml        the one service `make` runs everything in
├── pyproject.toml            uv project: tree-sitter, tree-sitter-typescript; dev: pytest, ruff, pyright
└── package.json              typescript and the React type libraries compile_rate needs
```

## Running

```sh
make test                            # ruff, ruff format --check, pyright, pytest
make score                           # score the Atonce corpus, print the report table
make score SYSTEM=figma-make SCREENS=runs/figma-make TASKS=tasks   # score a system's trials per task
make score SYSTEM=figma-make SCREENS=runs/figma-make TASKS=tasks JUDGE=1   # and the three judged metrics
```

Both run in the `benchmark` container from `docker-compose.yml`. CI runs the same four checks on
every push and pull request. Under the hood `make score` runs:

```sh
uv run python -m benchmark score --ds design-systems/ivi-ios-3 \
    --screens design-systems/ivi-ios-3/generations --system atonce --out outputs
```

`--ds` is any folder with `components/*.tsx` and `styles/build.css`. `--screens` is any folder; every
`*.tsx` under it is a screen, except files inside a `components/` folder, which are custom components
the screens import. With `--tasks` the screens folder is read as `<task>/<trial>/*.tsx`, see "Tasks and
trials".

## Tasks and trials

A task is a folder under `tasks/` with a `brief.md`:

```
---
category: flow
---
Design a subscription cancellation flow focused on retaining the person, 5 to 6 screens: …
```

The body is the prompt, in English, exactly as a person types it into a system. The front matter names
the category:

| category | what the brief asks for |
|---|---|
| refill | one of the design system's own pages with different content and assets, and nothing new |
| screen | one screen |
| flow | several related screens |

An image file next to `brief.md` is an attachment: the person attaches it to the prompt. That is how
a brief says "use this screenshot as a picture" or "use this screenshot as the base of the design".
The task set holds 22 briefs taken from real requests to Atonce, de-branded; six refills, six screens,
ten flows.

A trial is one fresh session of one system given the brief and its attachments, with no edits after
the first answer. Its screens go under `runs/<system>/<task>/<trial>/`, custom components in a
`components/` folder beside them, and `runs/<system>/manifest.json` records the system's `version`,
the `model` and the `date` of the trials, with optional `notes`, because none of that can be
recovered later.

```sh
uv run python -m benchmark score --ds design-systems/ivi-ios-3 \
    --screens runs/figma-make --tasks tasks --system figma-make --out outputs
```

With `--tasks`, a metric's mean is taken per trial, then per task, then over tasks, so a task with
ten screens weighs the same as a task with one. Coverage and the scored and n/a counts stay per
screen. The report gains a table with one row per task and lists the tasks the system has no runs
for. A run folder that names no task is an error.

### How an import is resolved

Every scorer that asks "is this the design system" asks `benchmark/resolve.py`, which looks at where an import
lands rather than how it is spelled:

| import | resolves to |
|---|---|
| `react` | react |
| relative, landing inside the design system's `components/` | design system, or "not a component" when no such file exists there |
| relative, landing on a file next to the screen whose bytes equal a design-system component | design system |
| relative, landing on any other existing file | custom component |
| relative, landing nowhere | missing: a custom component whose source was not exported |
| non-relative, ending in `components/<Name>` with `<Name>.tsx` in the catalog | design system, whatever the alias (`@ds/`, `@/`, `~/ui/`) |
| anything else | outside the design system |

So a root page importing `./components/Navbar`, a generated screen importing `@ds/components/Navbar`
and an export from another system importing `@/components/Navbar` all score the same, and a system
that copies `Button.tsx` into its project unchanged still gets credit for it.

## Adding a metric

1. Create `benchmark/scorers/<metric_id>.py`. Subclass `ScreenScorer` when the metric looks at one screen
   at a time, or `Scorer` when it needs the whole list, as `compile_rate` does. Set `name = "<metric_id>"`
   and return a `Score` with a value in `[0, 1]`, or `None` when the screen gives the metric nothing to
   judge, and details naming the offenders with their line numbers.
2. Add an instance to `SCORERS` in `benchmark/scorers/__init__.py` at the row where the metric should
   appear in the report.
3. Add a test in `tests/test_scorers.py` asserting the value and the details for the good and the bad
   fixture screens.
4. Add a section under "The metrics" below.

A judged metric is added the same way, with two differences. Its class subclasses `Judge`: it sets the
instructions that say what an item is and when it passes, the label of a failed item, when a trial
gives it nothing to judge, and any reference material the judge needs beyond the brief and the files.
And it is listed in `JUDGES` instead of `SCORERS`.

The registry test fails on a scorer module without an entry in `SCORERS` or `JUDGES`, on a duplicate name, and on
a name that differs from its module name.

## Pipeline

```mermaid
flowchart LR
    DS[("design system<br/>components/*.tsx<br/>styles/build.css")] --> Catalog["DesignSystem.load<br/>roles + CSS classes"]
    Screens[("screens<br/>**/*.tsx")] --> Parser["ScreenParser<br/>tree-sitter TSX"]
    Parser --> Screen["Screen<br/>imports · elements · root children<br/>exports · string literals"]
    Catalog --> Scorers
    Screen --> Scorers
    subgraph Scorers["SCORERS"]
        direction TB
        R[component_reuse] --> I[import_resolution] --> U[custom_components] --> C[page_contract] --> T[design_tokens] --> A[asset_correctness] --> K[compile_rate]
    end
    Scorers --> Reports["screen_reports<br/>one ScreenReport per file"]
    Reports --> Agg["aggregate<br/>mean · coverage · scored · n/a"]
    Agg --> Out[("outputs/&lt;system&gt;/<br/>report.json · report.md<br/>screens/**.json")]
```

Each screen is parsed once. Six scorers look at one screen at a time; `compile_rate` takes the
whole list, because one `tsc` run over 613 screens takes seconds while 613 runs would take minutes.
The three judged metrics run only with `--judge` and look at a trial at a time.

```mermaid
classDiagram
    class Scorer {
        <<abstract>>
        +name: str
        +score(screens, ds) Scores
    }
    class ScreenScorer {
        <<abstract>>
        +score(screens, ds) Scores
        +score_screen(screen, ds) Score
    }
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
    Judge <|-- TaskCompletionJudge
    Judge <|-- CrossScreenConsistencyJudge
    Judge <|-- NovelSectionHandlingJudge
    Scorer ..> Score
```

### What the parser extracts

`screen.py` walks the tree-sitter TSX tree once and keeps:

| field | what it is | used by |
|---|---|---|
| `imports` | module source and the local names each import binds | import_resolution, component_reuse, page_contract, custom_components |
| `elements` | every JSX element: tag, line, `className` tokens, whether it carries inline CSS | component_reuse, design_tokens, page_contract |
| `root_tag`, `root_children` | the JSX the page function returns and the tags of its direct children | page_contract |
| `named_exports`, `default_export` | the export form of the file | page_contract |
| `strings` | every string literal and template fragment in the file | asset_correctness |

The page function is the one whose `return` carries the largest JSX tree, so helper components that
return a fragment of the page do not get mistaken for it. `className={clsx('a', cond && 'b')}` still
yields `a` and `b`, because the parser collects the string fragments inside the expression.

## Scores, not applicable, and coverage

Every metric yields a `Score` per screen: a `value` in `[0, 1]` and a list of human-readable
`details` naming the offenders with their line numbers. A value of `None` means **not applicable**:
the screen gave the metric nothing to judge, or the evidence is missing. Not applicable screens are
counted but excluded from the mean, so a system is never rewarded or punished for silence. The
report prints the metric's **coverage**, the share of screens it could score, beside the mean, so a
high mean over few screens reads as what it is.

```mermaid
flowchart TD
    S[Score.value] -->|float| M["mean over scored screens"]
    S -->|None| U["not applicable count"]
    M --> Row["| metric | mean | coverage | scored | n/a |"]
    U --> Row
```

The report lists metrics in `SCORERS` order.

## The metrics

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

Share of import statements the design system resolves.

- Resolves: `react`, the design system under any alias or relative path, a custom component next to
  the screen, and a custom component whose source is missing (that one is the custom_components
  metric's business).
- Does not resolve: a design system component that does not exist, and any other module
  (`clsx`, `lucide-react`, `next/image`).
- Not applicable when the screen has no imports at all.

### custom_components

Custom component discipline for screens whose relative imports land outside the design system:

- A custom component that duplicates a design system component name is a violation. An unchanged copy
  is not a custom component at all, see "How an import is resolved".
- A custom component whose source is missing cannot be judged; the screen is not applicable.
- A screen with no custom components scores `1.0`.

### page_contract

The page contract from `rules/pages.md`, as checks that either pass or fail:

| check | passes when |
|---|---|
| root | the page returns a fragment (`<>`, `<Fragment>`, `<React.Fragment>`), not a wrapper element |
| child × N | each direct child is `Sticky` or a component whose description line starts with `Section` |
| exports | exactly one named export and no default export |
| style | no raw HTML element carries `style=`, and no component is handed a `style={{…}}` object; a component's string `style` prop is not CSS |

`value = passed / (3 + number of checked children)`. Direct children that are custom components
are not checked here, because the catalog carries no role for them; they are the custom_components
metric's business. Component roles come from the first `* Section…` or `* Part…` line of the
component's doc comment, which is the same line the generator reads when choosing components.

### design_tokens

Share of `className` tokens that the design system's compiled CSS knows. `styles/build.css` is
the Tailwind output for the design system itself, so a class is known exactly when the design system
uses it somewhere. A novel arbitrary value such as `p-[13px]`, a utility the design system never
needed, or a made-up name all count as unknown. Not applicable when the screen has no class literals
at all, which is the intended state for a page built purely from sections.

### asset_correctness

Share of asset references that are the design system's own assets. The package ships them under
`assets/`, and a system may use them however it likes: reference a file by path, or copy it next to
the screen. A string counts as an asset reference when it starts with an asset-manager URL form,
starts with `data:image` or `blob:`, or ends with an image, video, audio or font extension. A plain
`https://` link in copy is text, not an asset, and is ignored. Each reference then resolves:

| reference | counts as |
|---|---|
| an asset-manager URL (`/asset-manager/…`, `/api/v0/assets/…`) | the design system: this is how Atonce names its own assets, and the benchmark does not look inside that mechanism |
| a path that lands inside `assets/`, from the screen's folder or from the folder's root | the design system |
| a path that lands on a file whose bytes equal a file in `assets/` | the design system, a copy |
| a path that lands on any other file | not a design system asset |
| `https://`, `data:`, `blob:` | not a design system asset |
| a path that lands nowhere | not found |

Not applicable when the screen references no assets.

### compile_rate

The real type gate. One temporary workspace is built per run and `tsc --noEmit` runs once over
every screen:

```mermaid
sequenceDiagram
    participant S as CompileRateScorer
    participant W as temp workspace
    participant T as node tsc.js
    S->>W: copy design-system components/
    S->>W: copy each screen's folder, at its place under the design-system root
    S->>W: symlink node_modules (typescript, @types/react)
    S->>W: write declarations.d.ts (images, fonts, css modules)
    S->>W: write tsconfig.json (strict, react-jsx, every alias seen → ./components/*)
    S->>T: tsc -p tsconfig.json --pretty false
    T-->>S: file(line,col): error TSxxxx: message …
    S->>S: group diagnostics by file, drop design-system files
```

The compiler options mirror the gate the builder runs inside the product, so a screen that fails here
would have failed there. Every alias the screens use for the design system gets a `paths` entry, so
`tsc` resolves them the way the scorers do. A screen under the design-system root keeps its place in
the workspace, so its relative imports resolve as on disk; a screen from elsewhere lands under
`generations/<folder>/` with the files beside it. `value` is `1.0` with no diagnostics and `0.0`
otherwise, and the details are the diagnostics. One exception: a "cannot find module" diagnostic for
an import the resolver already marked missing says nothing about the screen; if that is the only kind
of diagnostic the screen is not applicable. Diagnostics inside the design system's own
files are reported on stderr and ignored.

### Judged metrics

Three metrics need a reader, not a script. They are scored only with `--judge`, which needs `--tasks`
and `ANTHROPIC_API_KEY`, and each is judged per trial by one model.

The judge is given, per trial:

- the brief, and any image beside it, which is what the person attached to the prompt;
- every `*.tsx` of the trial, the custom components under `components/` included;
- the reference material its metric needs, named in the table below.

It is not given a rendered screen. Every judgment is made from the source.

For each metric the judge returns a list of checks: an item, whether it passed, and the evidence, which
is the file and the element that decides it. `value = passed items / all items`. The score belongs to
the trial and is written on each of its screens, with one line per failed item in the details. A metric
that has nothing to judge in a trial is not applicable there and makes no call.

| metric | an item is | it passes when | extra reference | not applicable when |
|---|---|---|---|---|
| `task_completion` | a requirement the brief states: a screen, an element on a screen, a constraint | the code as written renders or does it | any page of the design system the brief names in backticks, such as `series` | never |
| `cross_screen_consistency` | a decision that recurs on two or more screens: the chrome, how a kind of thing is presented, a custom component, a repeated name or price | every screen that makes the decision makes it the same way | none | the trial has one screen |
| `novel_section_handling` | something the system built itself: a custom component, or raw HTML standing in for a section | no component of the design system does that job, and it uses the design system's components for what they cover | every component of the design system with its one-line description | the trial has no custom component and no raw HTML |

`task_completion` asks whether the brief was answered. A refill brief builds on a page of the design
system, and "keep its layout" cannot be judged without that page, so the judge is shown it.

`cross_screen_consistency` asks whether the screens read as one product. It does not grade whether a
decision is good, only whether it is kept, and a difference the brief asks for is not an inconsistency.

`novel_section_handling` asks what the system did where the design system had no ready section. An item
fails when it is a second version of something the design system has, or when it draws its own button,
icon or avatar instead of using the one that exists. The description line the judge reads for each
component is the same line a generator reads when it chooses one.

Each judgment is stored as `outputs/<system>/judgments/<metric>/<task>/<trial>.json` with the model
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

A stored judgment is reused for as long as the brief, the files, the instructions and the judge model
are unchanged, so a second run costs nothing and an interrupted run resumes where it stopped. Delete
the file to have a trial judged again. Judgments are committed with the reports, so every score can be
traced to the item and the evidence behind it.

What keeps the numbers comparable:

- **One judge per comparison.** `--judge-model` names it, `claude-opus-5-5` unless told otherwise, and
  `report.json` records it as `judge_model`. A run stops if another model answers, and there is no
  fallback to a second model. The judge should not be the model a compared system generates with.
- **A judgment is kept, not re-asked.** The current models accept no sampling parameters, so the same
  question can get a different answer; the stored judgment is the answer of record.
- **No verdict is not a zero.** A judge that declines or is cut off leaves the trial not applicable.
- **Credentials and the model are checked first.** One free call at the start of a run reports a
  missing key or an unknown model before anything is scored.

## Output

`outputs/<system>/report.md` is the table printed at the end of a run. `report.json` holds the same
numbers for machines, and `screens/<folder>/<screen>.json` holds every score with its details:

```json
{
  "screen": "chat_00ec…/my_ivi.tsx",
  "scores": {
    "component_reuse": { "value": 1.0, "details": ["design system: 6"] },
    "page_contract": { "value": 0.8, "details": ["exports: 1 named, default=True; one named export expected"] },
    "compile_rate": { "value": 1.0, "details": [] }
  }
}
```

The per-screen files are gitignored. Reports are committed, so a run can be compared with the last one.

## Atonce corpus

The 613 screens in `design-systems/ivi-ios-3/generations` are what Atonce generated before this
benchmark existed. Their report, `outputs/atonce/report.md`:

| metric | mean | coverage | scored | n/a |
|---|---|---|---|---|
| component_reuse | 0.814 | 1.000 | 613 | 0 |
| import_resolution | 1.000 | 1.000 | 613 | 0 |
| custom_components | 1.000 | 0.481 | 295 | 318 |
| page_contract | 0.886 | 1.000 | 613 | 0 |
| design_tokens | 0.957 | 0.326 | 200 | 413 |
| asset_correctness | 1.000 | 0.708 | 434 | 179 |
| compile_rate | 0.927 | 0.512 | 314 | 299 |

What the coverage column says: 413 screens carry no class literals, 179 reference no assets, and
318 import custom components whose source the dump does not contain, which blanks both compile_rate
and custom_components for them. What the page_contract details say: 383 screens export both a
default and a named symbol, and 32 carry inline CSS.

## Tests

`tests/conftest.py` builds a four-component design system in a temp folder (`Navbar` as top chrome,
`Sticky`, `PosterShelf` as a section, `Button` as a part) with a three-class `build.css`, a screen
that follows every rule, a screen that breaks every one of them, a root page importing relatively, a
screen importing through another alias, and a screen that copied `Button.tsx` next to itself. Each scorer has a test asserting
both the value and the details for both screens; the compile test runs the real `tsc` and is skipped
when TypeScript is not installed next to the package. One more test holds the registry together:
every concrete `Scorer` subclass is in `SCORERS` or `JUDGES` once, under the name of its module. The
judge's tests put a stand-in in place of the client, so they need no key and make no call.

## Design Arena

[Design Arena](https://www.designarena.ai/) is the crowdsourced arena for AI-generated design: a
visitor types a prompt, four hidden models generate, two random pairs are shown side by side, and five
pairwise human votes per session feed a Bradley-Terry rating (`400 × log10(strength)`, shown as Elo).
It has a "Builder" board for tools next to its model boards, and website prompts are bucketed into
categories such as landing page, dashboard and e-commerce. It cannot be run from here, as of
October 2026:

- **Nothing to run.** No public prompt set, no dataset of generations or votes, no API, no open
  harness, and no documented way to enter the builder pool. The site's own methodology page says a
  builder is judged on one-shot requests with the same prompt, and that is all it says.
- **Terms forbid it.** The terms of service prohibit scraping or downloading content with automated
  tools and using the service for commercial purposes or for the benefit of third parties. Prompts
  carry no open license.
- **It measures something else.** Arena entries are single-file HTML from a bare prompt, judged on
  taste. This benchmark measures fidelity to a given design system, which an arena without the design
  system cannot see.

What transfers is the method. Two pieces belong in a later pass:

1. **Pairwise preference** as a metric next to the static ones: render two screens for the same task
   brief side by side, collect votes, compute a Bradley-Terry rating per system.
2. **Prompt buckets**: each brief under `tasks/` carries a category tag, so component_reuse and
   page_contract can be compared per screen kind the way the arena compares per bucket.

Getting Atonce onto their builder board is a conversation with their team, not a build step.

## Not yet here

The second pass, in order:

1. Task briefs under `tasks/`, one Markdown file per screen to generate, and the
   `outputs/<system>/<task>/` layout for the screens each system produced from them.
2. Rendering. Our screens get `data-ds-component` markers at render time; exports from other systems
   are matched at the DOM level by fingerprinting the design system's rendered components, so a
   system that ships HTML instead of TSX is scored on the same scale.
3. Render metrics: screenshots per resolution from `resolutions.json`, horizontal overflow, and the
   Repetitive Ratio for near-duplicate blocks.
4. The `assets/` folder of the reference design system, and a re-export of the Atonce corpus with its
   custom components, which would resolve the 299 and 318 above.
