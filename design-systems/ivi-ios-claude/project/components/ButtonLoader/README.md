Part, not a section. A spinning loader glyph for a button, field or avatar; not the button itself.
It only shows progress inside a button, a field or an avatar. Do not choose it instead of Button.
Copy one of these:
- Inherits slot · 16 — <ButtonLoader />.
- Small · 16 — <ButtonLoader size={16} />.
- Medium · 20 — <ButtonLoader size={20} />.

## Use

`window.Ivi.ButtonLoader`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Inherits slot · 16
<ButtonLoader />

// Small · 16
<ButtonLoader size={16} />

// Medium · 20
<ButtonLoader size={20} />
```

## Props

```ts
type ButtonLoaderSize = 16 | 20;

type ButtonLoaderProps = {
    size?: ButtonLoaderSize;
    className?: Text;
};
```
