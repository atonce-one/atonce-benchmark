---
name: claude-design-adapter
description: Build a Claude Design compatible copy of a base design system from design-systems/. Use when asked to prepare, adapt, convert or upload a design system for Claude Design, or to refresh such a copy after the base changed.
---

# Claude Design adapter

A base design system under `design-systems/` is written for Atonce: TSX components, a Tailwind theme,
rules for a code generator, and assets at absolute `/asset-manager/…` URLs with the folder as the web
root. Claude Design holds a design system in another layout and serves it from another place. This
skill builds that form into a second folder, `design-systems/<base>-claude`.

The files of the base are only read. The second folder is self-sufficient: it holds everything Claude Design
takes, its own copy of every asset included, and no source of the base. Once built, checking it and
uploading it read nothing outside it. Only building it again needs the base.

```
design-systems/<base>-claude/
├── project/             the Design System artifact, at the paths it is published under
│   ├── README.md, rules/, tokens.json, fonts/, components/, design-system.json
│   └── assets/<Group>/  this folder's own copy of every asset, a video over 15 MiB re-encoded
├── assets-upload.json   every asset to upload: its group, its name, its path in this folder
└── asset-map.json       after the upload: each asset URL of the base and its /_blob/<id> address
```

`scripts/adapt.mjs` does everything mechanical. You write what needs judgment: the brand book, the
adapted rules and the cover.

## What the base must have

- `components/<Name>.tsx`, one component per file, with a doc comment on the component, a
  `<Name>Props` type, and a `<Name>Preview` export or a `<name>Variants` array.
- `styles/theme.css` with a Tailwind v4 `@theme` block, the compiled `styles/build.css`, and
  `styles.css` with the `@font-face` rules.
- `assets.tsv`, one asset per line: its URL, a tab, its path below the asset root.
- `package.json` whose install brings `esbuild` (its own entry, or through `vite`), `typescript`,
  `react` and `react-dom`. The build installs them
  itself on a fresh checkout; that writes only `node_modules/`, which git ignores.
- `AGENTS.md` and `rules/*.md`.

If one is missing, say which and stop: the script reads these and invents nothing.

## Steps

Run every command from the repository root. `<base>` is `design-systems/<name>` and `<copy>` is
`design-systems/<name>-claude`.

1. **Build.** `node skills/claude-design-adapter/scripts/adapt.mjs build <base> <copy> --namespace <Name> --title "<title>"`
   `<Name>` is the global the bundle assigns, a PascalCase identifier such as `Ivi`. The build writes
   `<copy>/project/`:

   | file | made from |
   |---|---|
   | `tokens.json` | `styles/theme.css`, names and values as written, with which components use each |
   | `fonts/` | the files the `@font-face` rules name |
   | `components/lib/react.js`, `react-dom.js` | the base's own React, as two classic scripts |
   | `components/bundle.js` | every component, its Preview and variants, and every root page, on `window.<Name>` |
   | `components/bundle.css` | `styles/build.css` plus the base rules of `styles.css` |
   | `components/index.d.ts` | each component's props type |
   | `components/<Name>/README.md`, `preview.html` | the doc comment, the variants, the props; a live preview |
   | `components/<Screen>/…` | each root page as a showcase page with its source |
   | `rules/8-pictures-on-a-canvas.md` | how a design canvas gets this system's pictures; never hand-edit |
| `assets/<Group>/…` | a copy of every asset of `assets.tsv`, and one note per group |
   | `design-system.json` | the index |

   It re-encodes a video over 15 MiB with `ffmpeg` on its way in, once. It prints notes (a
   component without a doc comment, a theme value that is not a token, a network address in the
   bundle) and fails on anything over a cap of Claude Design. Relay the notes to the user.
   Run it again whenever the base changes: it rewrites what it generates and keeps what you wrote.
2. **Write the three hand-made parts**, in `<copy>/project/`. The build never overwrites them.
   - `README.md`, the brand book: `AGENTS.md` rewritten for someone designing in Claude. No title.
     Usage rules that name tokens, components and asset groups.
   - `rules/<n>-<name>.md`, one per rule that still applies, numbered in reading order (24 at most).
     Each becomes a section titled by its first `#` heading, so strip front matter.
   - `components/Cover/preview.html`, last. Read `artifact-type/reference/cover.md` of the Design
     System type first, and keep the folder bare: no README beside it.

   What to change when adapting a rule:
   - An import from `@ds/components/X` or `./X` becomes `const { X } = window.<Name>;`.
   - A root page named by its file (`home`) becomes its showcase page (`HomeScreen`).
   - Drop every mention of Atonce's tools (`ds_get_page`, asset search), of `generations/`, of the
     save gate and of the type check. Nothing checks a prop or a name in Claude, so say what happens
     instead, after trying it in the check page.
   - "Asset Manager at `…/files/<folder>/`" becomes "the asset group `<folder>`".
   - Leave out rules about authoring components, inspector props and screenshot capture.
   - Say that only the classes in `components/bundle.css` exist: it is compiled, not a Tailwind runtime.
3. **Check.** `node skills/claude-design-adapter/scripts/adapt.mjs check <copy>` serves the copy
   alone and renders every preview in one page. Open the URL it prints in
   a browser and read `window.__check`: `failed` and `empty` must both be empty. Look at the cover and
   two or three screens with `?only=<Name>`.
4. **Upload.** Only when the user asks for it: this sends the design system to their Claude account.
   - Create one artifact from the Design System type, with the title and no files.
   - Upload each entry of `assets-upload.json` to its asset store; `path` is relative to `<copy>`.
     The answer gives a `/_blob/<id>` address per file, in the order the files were sent.
     - The upload tool reads only a file's extension, and it refuses a hard link. Copy the files
       (real copies) to a temporary folder under plain numbered names such as `0001.jpg`, keep a
       list of number to `url`, and delete the folder after the upload.
     - Send at most 25 files a call. Several workers can upload in parallel, each with its own
       range of batches.
     - A call refused with HTTP 429 has already stored the files before the one it names. Wait a
       few seconds and send only the rest. Sending the whole batch again stores duplicates, and
       the store holds 5,000 files.
     - The refusal does not give the addresses of the files it stored. Send those files once
       more to get an address for each; the first copies stay unused.
     - An SVG is rewritten on upload, so its checksum no longer matches the local file. Pair
       files with addresses by position in the call, never by checksum.
   - Write `<copy>/asset-map.json`: an object from each entry's `url` to its `/_blob/<id>`.
   - Build again. The bundle and the stylesheet now resolve every asset URL to its upload, including
     the ones a component builds at run time, and the index records every asset.
   - Check again. With `asset-map.json` present the check serves each `/_blob/<id>` from the local
     copy, so it tests the bundle as it will be published. A broken image here means a component
     reached an asset URL in a way the bundle does not rewrite: fix the script, do not publish.
   - Publish at most about 70 files a call, each call on the version the one before returned.
   - Publish every file under `project/` at the same path, except the uploads: a file listed in
     `assets-upload.json` is already in the asset store. Send `design-system.json` in the last call.
   - Give the user the link, the notes of the build, and what was left out. Ask them to open a
     component with icons and one screen: only they can see the live page.

## What Claude Design does differently from a local page

- **A preview frame has a white page of its own.** It wins over the base's `:root` rule. The build
  writes the base's page background and text colour onto the root element of every `preview.html`
  (a `<style>` in its `<head>` is not applied: the frame takes the root element and the script); without that, a
  system drawn for a dark page shows white icons on white, which looks like missing assets.
- **Asset URLs are rewritten in the bundle, not on a server.** The rewrite covers JSX and direct
  `createElement` calls. A component that sets a URL another way (`element.src = …`, a string
  passed to a library) keeps the base URL and shows a broken image.
- **An upload's address dies outside its artifact.** `/_blob/<id>` works only in the artifact that
  holds the upload. A design canvas installs a copy of the bundle, the stylesheet, the fonts and
  the tokens, never the uploads, and it holds 512 files and 256 MB at most. A bundle that only
  maps asset URLs to this system's uploads shows every icon and poster broken on a canvas. So the
  build does three things:
  - It embeds as `data:` URIs the SVGs a component source or the stylesheet names, by full URL or
    by the fixed start of a URL built at run time. Those work on every canvas. Watch the 6 MB cap
    on `bundle.js`: the build fails over it, and the cure is fewer embedded files, not a second
    script. Claude also warns that a file holding hundreds of `data:` URIs cannot be reviewed, so
    a version with it cannot be opened by people outside the user's organization. Tell the user:
    it matters only if they mean to share the system outside the organization.
  - The bundle reads `window.<Namespace>Assets` before its own table, so a canvas names its own
    copy of a poster without editing the bundle. An edited bundle is lost at the next update.
  - It writes `rules/8-pictures-on-a-canvas.md`, generated on every build: the steps for a canvas,
    and the list of non-SVG pictures a component draws by default. Point to it from `README.md`.
- **The page saves versions of its own** when someone opens or edits the system. Read the live
  version right before each publish, and send only the files that changed.

## Caps of Claude Design

A system holds 4,080 files and 256 MiB, 15 MiB a file. Its asset store holds 5,000 uploads, 20 MB
each, 2 MB for an SVG. `bundle.js` is 6 MB at most. The build checks all of these.

What the build cannot check:

- A design canvas holds 512 files and 256 MB, an installed system included, and four systems at most.
- A preview or a canvas loads pictures only from its own artifact: no outside image host.
- An uploaded SVG is rewritten, and the asset gallery shows it through `<img>` only, so it cannot
  take `currentColor` there.
- A canvas supplies React 18 and skips a system's own React files.

## What stays different from the base

- Components still write asset URLs as `/asset-manager/…`. They resolve only through the bundle, so
  a picture a designer places by hand needs the upload's own address.
- A component that loads a script or data from the network renders static in Claude Design.
- The index is marked `"editing": "code"`: the page is read-only, and a change is made in the base
  and built again.
