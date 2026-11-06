---
tags: [components, pages]
description: Anything that is still loading says so with aria-busy="true", or the exported screen shows the placeholder instead of the content.
---

# A loading state the export can wait for

A screen on the canvas is an export of the page, taken once the page looks settled. The export
already waits for what the browser can see: network requests, images, fonts, layout height. It
cannot see a component that is "loading" behind a timer or its own JavaScript — a map drawing tiles,
a skeleton that swaps itself for content, a chart that mounts after a delay. Exported as they are,
those screens show "Loading the map…" where the map should be.

## The contract

```tsx
<div className={styles.map} aria-busy={ready ? undefined : true}>
  {ready ? <MapCanvas /> : <MapPlaceholder />}
</div>
```

- **`aria-busy="true"` on the element while it is loading, removed the moment its content is in
  place.** The export holds the frame while the page keeps changing — a map drawing tiles for ten
  seconds is waited for — and gives up only when a busy element stops changing for a few seconds. It
  then measures the page again, so content that appears late still counts for the screen's height.
- Put it on the component that owns the loading state, not on the page: a screen composed of
  finished components needs nothing.
- It is also the correct accessibility semantics — screen readers announce a busy region as loading —
  so there is nothing export-specific to remove later.
- Do not fake readiness: a component that clears `aria-busy` before its content is drawn exports the
  gap it was hiding.
- Progress means the DOM changes. A spinner animated with CSS costs nothing; one animated from
  JavaScript (a class or text toggled every frame) counts as progress and keeps the export waiting for
  its whole budget even when the content will never arrive — animate placeholders with CSS.
- The element can live inside a shadow root or a same-origin iframe; the export looks there too.
- Clear the attribute even on an element you then hide: a hidden `aria-busy="true"` still costs the
  export a few seconds of waiting on every capture.
