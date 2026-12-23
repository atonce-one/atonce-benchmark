Part, not a section. An on-screen keyboard key (backspace, shift, space); not an arrow and not a player control.
A key from the on-screen keyboard. Do not replace it with ArrowIcon or with a player button.
name is any glyph from this component's union. Copy a row for the size or the tint:
- Backspace · 20 — <KeyIcon name="backspace" />.
- Backspace · 32 — <KeyIcon name="backspace" size={32} />.

## Use

`window.Ivi.KeyIcon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Backspace · 20
<KeyIcon name="backspace" />

// Shift · 20
<KeyIcon name="shift" />

// Space · 20
<KeyIcon name="space" />

// Backspace · 32
<KeyIcon name="backspace" size={32} />
```

## Props

```ts
type KeyName = "backspace" | "backspace_key" | "shift" | "shift_solid" | "space";

type KeyIconSize = 16 | 20 | 32;

type KeyIconProps = {
    name: KeyName;
    size?: KeyIconSize;
    className?: Text;
};
```
