Part, not a section. A row of pagination dots under media; not the carousel and not the player.
They show the current slide under a frame or a slider. Do not replace a carousel or a player with the dots.
Copy one of these:
- Five slides — <SlidePoints count={5} />.
- Middle active — <SlidePoints count={3} activeIndex={1} />.
- Single slide — <SlidePoints count={1} />.
- Interactive — <SlidePoints count={5} activeIndex={2} />.
- Disabled — <SlidePoints count={5} activeIndex={2} disabled />.

## Use

`window.Ivi.SlidePoints`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Five slides
<SlidePoints count={5} />

// Middle active
<SlidePoints count={3} activeIndex={1} />

// Single slide
<SlidePoints count={1} />

// Interactive
<SlidePoints count={5} activeIndex={2} onChange={() => undefined} />

// Disabled
<SlidePoints count={5} activeIndex={2} onChange={() => undefined} disabled />
```

## Props

```ts
type SlidePointsProps = {
    count: Range<0, 50>;
    activeIndex?: Range<0, 50>;
    onChange?: (index: number) => void;
    disabled?: boolean;
    label?: Text;
};

type PointState = 'active' | 'idle';
```
