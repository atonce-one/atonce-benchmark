# AGENTS.md

ivi iOS design system. This file is the map; the rules are in `rules/*.md`. Do not reconstruct token scales, prop tables or icon name lists from memory.

## What this DS is

The ivi mobile app: films, series, cartoons, subscriptions, downloads, profile. Mobile, and one dark theme only. No theme switching, no `dark:` variants, no `data-theme`.

Components are flat files in `components/Name.tsx`. Product screens sit at the root. Generated screens live under `generations/`. Assets are in Asset Manager under `ivi/ios/files/`.

Composition runs in one direction only:

```
tokens → components → sections → page
```

A page is a flat fragment. There is no full-screen frame. The document scrolls, and chrome is pinned with `Sticky`. A screen does one job and then stops.

## Reading a component's description

Every component carries one description line. That line is the whole selection signal. It starts with a role:

- `Section.` — a full-width block of the page. It may be a direct child of the page.
- `Part, not a section.` — a piece that lives inside a block. Do not place it as its own section. A wide button is still a part.
- `Section only, always full width.` — a block that exists only edge to edge: the player, the map, the shorts feed.
- `Section, top of the screen only.` or `Section, bottom of the screen only.` — chrome. Pin it with `Sticky`. Do not put it in the middle of the page.

The rest of the line says what it looks like and what it must not be confused with. When two components could fit, believe the exclusion.

The component named `Section` is the empty spacing shell: padding, background and gap. It has no content of its own. Content sections already wrap it. Do not add `Section` because a page needs a section, and do not choose it when the screen needs a shelf, a hero, a list or a button.

A page's direct children are the components whose line starts with `Section`, plus `Sticky` around the chrome. A part goes inside the section that owns it.

`Sticky` does not draw a bar. It pins a bar you already chose (`Navbar`, `StatusBar`, `TabBarApp`) to an edge.

Prop enum values such as `makoto`, `kioshi` and `tebhat` are the production API. Copy them from the summary. Do not invent an English alias.

## Icons

Icons are typed components, one file each: `DefaultIcon`, `SymbolIcon`, `ArrowIcon`, `GenreIcon`, `PlayerIcon`, and the rest. Each takes a `name` from a fixed string union and a `size` from a fixed number union. An unknown name fails the type check. Do not draw an SVG, use an emoji, or build an asset path for an interface icon. `Icon` is the same family as `DefaultIcon`, not a different set. The legal names are in `rules/icons-vocabulary.md`.

## Which rule applies

| Rule | Applies to |
|---|---|
| `rules/pages.md` | Every screen: chrome, density, imports, export form and the type check. |
| `rules/texts.md` | Every screen: tone, typesetting, prices, dates, durations. Russian copy for a Russian request. |
| `rules/screenshots.md` | A screen of a kind listed there: the row says how much that screen holds. |
| `rules/icons-vocabulary.md` | Naming any icon. |
| `rules/icons.md` | Choosing an icon component and a size. |
| `rules/props-naming.md` | Writing or reading inspector prop types. |
| `rules/palette.md` | A colour, space, radius or type class the component does not already own. Not for placing components. |
| `rules/components.md` | Creating or editing a component. |
| `rules/sections.md` | Creating a section, or when `spacingTop`, `sidePadding` or `Escape` are in doubt. |

In `rules/pages.md`, "section" means a block whose description line starts with `Section`, not the component named `Section`.

A composed root page is an example for component props only when it is the same kind of screen. `actor` is a person's filmography; do not start from it for anything else.
