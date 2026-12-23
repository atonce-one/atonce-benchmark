Part, not a section. A directional arrow or guide-sign glyph; not a playback control and not a close or add symbol.
Sits in a header, a shelf title or a button. Do not confuse it with PlayerIcon or with the plus and close marks in SymbolIcon.
name is any glyph from this component's union. Copy a row for the size or the tint:
- Left · 20 — <ArrowIcon name="left" size={20} />.
- Default size · 16 — <ArrowIcon name="down" />.
- Guide sign · 56 — <ArrowIcon name="guide_sign_up_right" size={56} />.
- Tinted · tertiary — <ArrowIcon name="right" size={16} color="currentColor" className="text-icon-base-tertiary" />.

## Use

`window.Ivi.ArrowIcon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Left · 20
<ArrowIcon name="left" size={20} />

// Right · 20
<ArrowIcon name="right" size={20} />

// Default size · 16
<ArrowIcon name="down" />

// Guide sign · 56
<ArrowIcon name="guide_sign_up_right" size={56} />

// Tinted · tertiary
<ArrowIcon name="right" size={16} color="currentColor" className="text-icon-base-tertiary" />
```

## Props

```ts
type ArrowName = "left" | "right" | "up" | "down" | "left_straight" | "right_straight" | "up_straight" | "down_straight" | "right_circle" | "round_right" | "round_right_outline" | "filled_left" | "filled_right" | "filled_top" | "tail_up" | "tail_up_right" | "guide_sign_up_left" | "guide_sign_up_right" | "guide_sign_down_left" | "guide_sign_down_left_alt" | "guide_sign_down_right";

type ArrowIconSize = 8 | 12 | 16 | 20 | 32 | 40 | 56 | 64 | 72;

type ArrowIconProps = {
    color?: Color;
    name: ArrowName;
    size?: ArrowIconSize;
    className?: Text;
};
```
