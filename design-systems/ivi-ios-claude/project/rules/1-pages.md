# ivi Pages

A page does one job. It has three responsibilities: return a **flat fragment**, **pin the chrome**
with `Sticky`, and lay out the content of that one job as fully as the real ivi app does. There is no
full-screen frame component; the scroll container is `document.body`.

## Anatomy

The composed root pages (`HomeScreen`, `SeriesScreen`, `SubscriptionScreen`, `MyScreen`, …) are screens of the real app.
Start from the one of the same kind (Kinds of screens maps each kind of screen to its root
page, a showcase page under Screens): it shows which components that screen uses, in which order, with which props, and how much it
holds. Do not start from `ActorScreen` unless the screen is a person's filmography.

```tsx
const { PlayerAndActions, SeriesMetadataAndCta, SeasonsAndEpisodes, TabBarApp, Sticky } = window.Ivi;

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
```

Take every component name and prop from that component's own page in this system; the example only shows the
shape of a page.

- The fragment's direct children are sections plus the `Sticky` blocks.
- The body is sections only. A bare `Button` or a stray `<div>` of text belongs inside a section.
  Chrome is the exception: the bars go directly inside their `Sticky`.
- No wrapper `<div>` adding padding, margin or background around sections, no `style={{…}}`, no
  page-level classes. Layout goes through the sections' layout props (`Sections`).
- Page state (filters, selection) lives in `useState` / `useMemo` inside the page function.
- A screen inside the app has its chrome: a `Navbar` or the status bar at the top, and `TabBarApp`
  at the bottom on a top-level tab (feed, search, my ivi, account). A sheet, a player or a form
  opened from another screen has no tab bar. Copy the chrome of the root page of the same kind.

## `Sticky`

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
- Copy is a title, one metadata line and at most two lines of synopsis per item (`Texts`).

When the brief asks for less or more than the root page shows, follow the brief.

## A screen built in Claude

- **Components come from `window.Ivi`**, loaded from `components/bundle.js` after the two libraries in
  `components/lib/`, with `components/bundle.css` in the page. Do not re-create a component in markup.
- **Nothing checks a prop.** There is no type check here, so a wrong prop name or enum value renders
  silently wrong. Copy props from the component's own page and from the source of the root page.
- **Only the classes in `components/bundle.css` exist.** It is compiled, not a Tailwind runtime: a
  utility that no component uses is not in it. Layout goes through section props first.
- **Pictures are this system's uploads.** A component given a `/asset-manager/…` address resolves it to
  the upload by itself; write the address exactly as the asset group lists it.
