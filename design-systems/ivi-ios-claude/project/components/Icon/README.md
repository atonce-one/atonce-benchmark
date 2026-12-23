Part, not a section. The general ivi interface icon, the same set as DefaultIcon; not a genre, arrow, player or status symbol.
Same family as DefaultIcon. Do not choose it when the screen needs a genre, an arrow, a player control or a status symbol.
name is any glyph from this component's union. Copy a row for the size or the tint:
- Search · 20 — <Icon name="search" size={20} />.
- Tinted · tertiary — <Icon name="similar" size={32} color="currentColor" className="text-icon-base-tertiary" />.

## Use

`window.Ivi.Icon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Search · 20
<Icon name="search" size={20} />

// Download · 20
<Icon name="download" size={20} />

// Settings · 20
<Icon name="settings" size={20} />

// Tinted · tertiary
<Icon name="similar" size={32} color="currentColor" className="text-icon-base-tertiary" />
```

## Props

```ts
type IconProps = {
    name: DefaultIconName;
    size?: 8 | 12 | 16 | 20 | 32 | 40 | 56 | 64 | 72;
    bg?: 'light' | 'dark';
    color?: Color;
    className?: Text;
};
```
