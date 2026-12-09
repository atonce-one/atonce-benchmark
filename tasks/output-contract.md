You are given a design system as a folder, and after this note a brief. Design what the brief asks for
with that design system. You get one answer: there is no follow-up, so do not ask questions.

The design system folder holds:

- `components/`: its components, one file each. Use them before you build anything of your own.
- `styles/build.css`: its compiled CSS. A class name is allowed when this file defines it.
- `rules/` and `AGENTS.md`: its rules. Follow them, `rules/pages.md` first.
- `*.tsx` in its root: its own pages, as examples of finished screens.
- `assets.tsv`: its assets, one per line: the URL to write, then the name.

Where a rule tells you to call a tool you do not have, such as `ds_get_file` or
`asset_manager_search_assets`, read the file from the folder, or pick the asset from `assets.tsv`.

Answer with source files only:

- One `.tsx` file per screen, all in one folder. A state the brief asks for, such as an empty state,
  is a screen of its own.
- A screen is a page as `rules/pages.md` defines it: one named export, no default export, a flat
  fragment whose direct children are section components and `Sticky` blocks, no inline `style`.
- Import a component of the design system from `components/<Name>`, by a relative path or through an
  alias such as `@/components/<Name>`.
- Put a component you write yourself in a `components/` folder beside the screens, and import it the
  same way. Give it a name that no component of the design system has.
- Import nothing else except `react`. No other packages, no app shell, no router, no entry file.
- For a picture, write a URL from `assets.tsv` exactly as it is listed. Do not link to an image
  elsewhere, and do not invent a URL.
