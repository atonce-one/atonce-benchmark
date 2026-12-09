---
tags: [pages]
description: "Page contract: a flat fragment of sections, chrome pinned by Sticky, how full a screen is, page surface colour, and the generated-page traps (imports, export form, type gate)"
---

# ivi Pages

A page does one job. It has three responsibilities: return a **flat fragment**, **pin the chrome**
with `Sticky`, and lay out the content of that one job as fully as the real ivi app does. There is no
full-screen frame component; the scroll container is `document.body`.

## Anatomy

The composed root pages (`home`, `series`, `subscription`, `my`, …) are screens of the real app.
Start from the one of the same kind (`rules/screenshots.md` maps each kind of screen to its root
page): it shows which components that screen uses, in which order, with which props, and how much it
holds. Do not start from `actor` unless the screen is a person's filmography.

```tsx
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { SeasonsAndEpisodes } from '@ds/components/SeasonsAndEpisodes';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Title
 *
 * A series title: the player, the name with its metadata and the Watch button, then the episodes.
 */
function TitleScreen() {
    return (
        <>
            <PlayerAndActions statusBarLayout="compact" variant="series" title="Холод" />
            <SeriesMetadataAndCta
                layout="detail"
                title="Холод"
                meta={['2026', '18+', '1 сезон']}
                description="Несправедливо осуждённый Женя бежит из тюрьмы."
                ctaTitle="Смотреть"
            />
            <SeasonsAndEpisodes layout="detail" />
            <Sticky side="bottom">
                <TabBarApp activeIndex={1} />
            </Sticky>
        </>
    );
}

export { TitleScreen };
```

Take every component name and prop from that component's summary; the example only shows the
shape of a page.

- The fragment's direct children are sections plus the `Sticky` blocks.
- The body is sections only. A bare `Button` or a stray `<div>` of text belongs inside a section.
  Chrome is the exception: the bars go directly inside their `Sticky`.
- No wrapper `<div>` adding padding, margin or background around sections, no `style={{…}}`, no
  page-level classes. Layout goes through the sections' layout props (`rules/sections.md`).
- Page state (filters, selection) lives in `useState` / `useMemo` inside the page function.
- A screen inside the app has its chrome: a `Navbar` or the status bar at the top, and `TabBarApp`
  at the bottom on a top-level tab (feed, search, my ivi, account). A sheet, a player or a form
  opened from another screen has no tab bar. Copy the chrome of the root page of the same kind.

## `Sticky`

```tsx
import { Sticky } from '@ds/components/Sticky';
```

It renders a full-width fixed layer at the chosen edge, measures its own height and writes the
matching padding onto its parent (for a fragment page, `body`), restoring it on unmount. A page
needs no manual `body` padding and no fixed positioning of its own.

`side` defaults to `"bottom"`, `zIndex` to `10`. `disableBodyPadding` turns the compensation off —
for overlay chrome that floats above the first section instead of pushing content down. Chrome
components have no fixed positioning of their own.

## Page surface colour

For a non-default page background, add a token class to `document.body` in an effect and remove it
on cleanup:

```tsx
useEffect(() => {
    document.body.classList.add('bg-surface-base-weak-plate');
    return () => document.body.classList.remove('bg-surface-base-weak-plate');
}, []);
```

Per-block backgrounds are a section concern (`background` / `backgroundColor`), not a page concern.

## How full a screen is

Match the real ivi app, which the root pages show. A screen is as full as its job, no fuller and no
emptier.

- **Content screens are full.** A feed, catalog, search, title, subscription, my ivi or account screen
  carries every block the real screen has, in its order. A shelf holds five or more posters, so it runs
  off the right edge the way the app scrolls. Every poster, cover, avatar and logo is real artwork from
  the asset library, with a real title under it.
- **Task screens are focused.** A promo code, a PIN, creating a kids account, a filter sheet or a
  rating sheet is the control, its button and the one line the real screen has under them. The space
  below stays empty, as it does in the app.
- **An empty state** is one icon, one sentence and one button. Use it only when the brief asks for the
  empty state, never as a shortcut for a content screen.
- Do not invent blocks that are not part of the screen's job (a promo strip on a settings screen, a
  second hero), and do not add decorative containers, dividers or helper paragraphs the root page does
  not have.
- Copy is a title, one metadata line and at most two lines of synopsis per item (`rules/texts.md`).

When the brief asks for less or more than the root page shows, follow the brief.

## Generated pages

A generated page lives under `generations/{user}/` and follows the same rules, with differences:

- **Imports.** Copy each component's import line from its summary (`import_from_generated_page`),
  which is `@ds/components/Name`. Never build a relative path.
- **Export form.** One named export at the bottom, `export { ScreenName }`, and no `export default`.
  No `import React from 'react'` line: import a hook by name only where it is used,
  `import { useState } from 'react'`. The save refuses any other form.
- **It is type-gated.** A generated page is checked by real `tsc`, and an invalid prop copied from
  an exemplar fails the whole save. Use only props from the component's own type.
- **Unroll lists into literal JSX** instead of hoisting `const ITEMS = [...]` with union-typed
  fields: a hoisted literal widens `'primary'` to `string` and fails the union.
