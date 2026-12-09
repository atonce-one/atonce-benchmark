The ivi mobile app: films, series, cartoons, subscriptions, downloads, profile. Mobile, and one dark theme only. No theme switching, no light variant.

This page is the map. The rules are the sections after it: Pages, Kinds of screens, Texts, Sections, Icons, icon names, Palette. Do not reconstruct token scales, prop tables or icon name lists from memory.

## What this system holds

- **Components**, 113 of them, on `window.Ivi`. Each has its own page with its rules, its props and examples to copy.
- **Screens**, 23 of them: the product's own screens, composed from those components. Each carries its source. Start a screen from the one of the same kind (Kinds of screens).
- **Tokens**: colour by role, the 4px spacing grid, three radii, one type scale in one family, `iviSansBase`.
- **Assets**: posters, stills, cast photos, logos, icons and short videos, as uploads grouped by folder.

Composition runs in one direction only:

```
tokens → components → sections → page
```

A page is a flat fragment. There is no full-screen frame. The document scrolls, and chrome is pinned with `Sticky`. A screen does one job, as fully as the real app does it (Pages).

## Reading a component's description

Every component's page opens with one description line. That line is the whole selection signal. It starts with a role:

- `Section.` — a full-width block of the page. It may be a direct child of the page.
- `Part, not a section.` — a piece that lives inside a block. Do not place it as its own section. A wide button is still a part.
- `Section only, always full width.` — a block that exists only edge to edge: the player, the map, the shorts feed.
- `Section, top of the screen only.` or `Section, bottom of the screen only.` — chrome. Pin it with `Sticky`. Do not put it in the middle of the page.

The rest of the line says what it looks like and what it must not be confused with. When two components could fit, believe the exclusion.

The component named `Section` is the empty spacing shell: padding, background and gap. It has no content of its own. Content sections already wrap it. Do not add `Section` because a page needs a section, and do not choose it when the screen needs a shelf, a hero, a list or a button.

A page's direct children are the components whose line starts with `Section`, plus `Sticky` around the chrome. A part goes inside the section that owns it.

`Sticky` does not draw a bar. It pins a bar you already chose (`Navbar`, `StatusBar`, `TabBarApp`) to an edge.

Prop enum values are descriptive: `style="primary"`, `variant="success"`, `composition="subheader"`. Copy them from the component's page. Older codenames such as `kioshi`, `beirut` and `tebhat` still work as aliases, but new work uses the descriptive value.

## Colour and type

- The page is `color-surface-base-page`, black. Plates on it are `color-surface-base-plate` and `color-surface-base-elevated`, white at low opacity, not grey fills.
- Body copy is `color-text-base-primary` on those surfaces; secondary and tertiary lines step down through `color-text-base-secondary` and `color-text-base-tertiary`.
- `color-surface-brand-primary` is the ivi red. It marks the primary action and brand moments, not decoration.
- A token named after a component (`color-button-*`, `spacing-poster-*`, `radius-avatar-*`) belongs to that component. Do not borrow it for its value.
- Type is one family in three weights: regular 400, medium 500, bold 700. A size carries its line height (`hero` 88 down to `nano` 9).
- Radii are `radius-sm` 4, `radius-md` 12, `radius-lg` 16, and full for circles.

## Copy

Interface text is Russian for a Russian request: warm and plain-spoken, the viewer addressed as «вы» in lowercase and only when needed. Buttons name the action: «Смотреть», «Продолжить», «Оформить подписку». Prices, dates, durations and typesetting are in Texts.

## Icons

Icons are components, one per family: `DefaultIcon`, `SymbolIcon`, `ArrowIcon`, `GenreIcon`, `PlayerIcon`, and the rest. Each takes a `name` from a fixed list and a `size` from a fixed list. Do not draw an SVG, use an emoji, or build an asset address for an interface icon. `Icon` is the same family as `DefaultIcon`, not a different set. The legal names are in ivi icon names.

## Pictures

Every poster, cover, avatar and logo on a screen is real artwork from this system's assets, with its real title. Do not link to an outside image and do not leave a grey placeholder. The asset group `ivi-screenshots` holds production screenshots for reference; never place one on a page.

On a design canvas the icons work as installed, and every other picture has to be copied to the canvas first: read `rules/8-pictures-on-a-canvas.md` before showing one.

## Which section applies

| Section | Applies to |
|---|---|
| Pages | Every screen: chrome, how full a screen is, how a screen is put together here. |
| Kinds of screens | Every screen: which root page to start from and which blocks that kind of screen has. |
| Texts | Every screen: tone, typesetting, prices, dates, durations. |
| Sections | When `spacingTop`, `sidePadding` or `Escape` are in doubt. |
| Icons | Choosing an icon component and a size. |
| ivi icon names | Naming any icon. |
| Palette and scales | A colour, space, radius or type size the component does not already own. Not for placing components. |

In Pages, "section" means a block whose description line starts with `Section`, not the component named `Section`.

A root page is an example for component props only when it is the same kind of screen. `ActorScreen` is a person's filmography; do not start from it for anything else.
