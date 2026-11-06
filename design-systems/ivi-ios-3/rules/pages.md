
---
tags: [pages]
description: "Page contract: a flat fragment of sections, chrome pinned by Sticky, page surface colour, and the generated-page traps (import depth, type gate)"
---

# ivi Pages

A page does one job. It has three responsibilities: return a **flat fragment**, **pin the chrome**
with `Sticky`, and lay out that one content pattern. There is no full-screen frame component; the
scroll container is `document.body`. Do not stack every related section onto the page to make it
feel complete.

## Anatomy

How much the screen holds is in `rules/screenshots.md`: pick one row and fetch that screenshot.
Take component props from a composed page only when it is the same kind of screen. Do not start
from `actor`.

```tsx
import { PlayerAndActions } from './components/PlayerAndActions';
import { SeriesMetadataAndCta } from './components/SeriesMetadataAndCta';
import { TabBarApp } from './components/TabBarApp';
import { Sticky } from './components/Sticky';

/**
 * ## Page: Title
 *
 * A title above the fold: the picture, the name, one metadata line, one Watch button.
 * Episodes, cast and rating are the next screen, not more sections on this one.
 */
export function TitleScreen() {
    return (
        <>
            <PlayerAndActions
                statusBarLayout="compact"
                variant="series"
                title="Холод"
            />
            <SeriesMetadataAndCta
                layout="detail"
                title="Холод"
                meta={['2026', '18+', '1 сезон']}
                description="Unjustly convicted, Zhenya escapes from prison."
                ctaTitle="Смотреть"
            />
            <Sticky side="bottom">
                <TabBarApp activeIndex={1} />
            </Sticky>
        </>
    );
}
```

- The fragment's direct children are sections plus the `Sticky` blocks.
- The body is sections only. A bare `Button` or a stray `<div>` of text belongs inside a section.
  Chrome is the exception: the bars go directly inside their `Sticky`.
- No wrapper `<div>` adding padding, margin or background around sections, no `style={{…}}`, no
  page-level classes. Layout goes through the sections' layout props (`rules/sections.md`).
- Page state (filters, selection) lives in `useState` / `useMemo` inside the page function.
- If an edge needs no chrome, omit that `Sticky` block.
- One named export per page: `export function ActorScreen()`. No `export default`.

## `Sticky`

```tsx
import { Sticky } from './components/Sticky';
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

## Visual direction

Keep pages light, minimal and visually quiet. Prefer the simplest composition that satisfies the
product intent: generous whitespace, clear hierarchy, restrained density, as few visible elements as
possible. Do not add decorative containers, cards, backgrounds, dividers, labels, icons, controls or
extra sections unless they serve a clear purpose or are present in the exemplar.

## Density

Match the real app, not a dossier.

- A feed, search, catalog, TV or books screen is shelves and posters. Search has one field.
- A title screen above the fold is the picture, the name, one metadata line, and one Watch button. Episodes, cast and rating are the next screen or the next scroll beat, not extra sections piled on to make the page feel complete.
- A filter sheet is chips plus collapsed rows (Year, Country, Quality) and one Show results button. Do not render the collapsed rows as open forms.
- Account creation, a promo code and a PIN are one control and one button. The rest of the screen stays empty.
- A list screen may contain two or three rows. Do not invent extra rows, sections or explanatory paragraphs to fill the phone.
- An empty state is one icon, one sentence, one button.
- Copy is a title, one metadata line, and at most two lines of synopsis. No helper paragraph under every control.

## Generated pages

A generated page lives under `generations/{user}/` and follows the same rules, with differences:

- **Import depth.** From `generations/{user}/Page.tsx` components are two levels up:
  `../../components/Navbar`. Copy the import line the reader gives for each component; never guess.
- **It is type-gated.** A generated page is checked by real `tsc`, and an invalid prop copied from
  an exemplar fails the whole run. Use only props from the component's own type.
- **Unroll lists into literal JSX** instead of hoisting `const ITEMS = [...]` with union-typed
  fields: a hoisted literal widens `'primary'` to `string` and fails the union.

Follow the exemplar for chrome: copy its `Sticky` blocks and props. If the exemplar has no chrome,
do not add any. Do not copy extra sections from a long exemplar just to keep its rhythm; stop after
the one job this screen does.