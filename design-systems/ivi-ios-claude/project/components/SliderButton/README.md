Part, not a section. A swipe-to-confirm knob: a short drag returns, a long drag runs the action; not a labeled button.
A short drag springs back; a long drag runs the action and shows a loader. Do not confuse it with Button.
Copy one of these:
- Switch · at start — <SliderButton />.
- Switch · 25% — <SliderButton progress={25} readOnly />.
- Fixed · 50% — <SliderButton composition="fixed" progress={50} readOnly />.
- Disabled — <SliderButton disabled />.

## Use

`window.Ivi.SliderButton`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Switch · at start
<SliderButton />

// Switch · 25%
<SliderButton progress={25} readOnly />

// Fixed · 50%
<SliderButton composition="fixed" progress={50} readOnly />

// Completed · loading
<SliderButton progress={100} readOnly />

// Disabled
<SliderButton disabled />
```

## Props

```ts
type SliderButtonProps = {
    composition?: 'switch' | 'fixed';
    title?: Text;
    subtitle?: Text;
    progress?: Range<0, 100>;
    defaultProgress?: Range<0, 100>;
    onProgressChange?: (progress: number) => void;
    onComplete?: () => void;
    disabled?: boolean;
    readOnly?: boolean;
    ariaLabel?: Text;
    className?: Text;
};
```
