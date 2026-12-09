Part, not a section. A small content-type pictogram for a feed label or tile; not a genre glyph and not a general interface icon.
Use it in a feed caption or on a tile. Do not replace it with a genre icon or with a general interface icon.
name is any glyph from this component's union. Copy a row for the size or the tint:
- Puzzle · 16 — <ContentTypeIcon name="puzzle" />.
- Oscar · 32 — <ContentTypeIcon name="oscar" size={32} />.
- Feed label · info — <ContentTypeIcon name="blinking_eyes" size={12} color="currentColor" className="text-text-info-primary" />.

## Use

`window.Ivi.ContentTypeIcon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Puzzle · 16
<ContentTypeIcon name="puzzle" />

// Oscar · 32
<ContentTypeIcon name="oscar" size={32} />

// Feed label · info
<ContentTypeIcon name="blinking_eyes" size={12} color="currentColor" className="text-text-info-primary" />

// Feed label · kids
<ContentTypeIcon name="magnet" size={12} color="currentColor" className="text-text-kids-primary" />
```

## Props

```ts
type ContentTypeName = "magnet" | "balloon" | "puzzle" | "blinking_eyes" | "unicorn" | "meteorite" | "matchstick" | "happy_face" | "whirlpool" | "cookie" | "cherry" | "medal" | "parchment" | "oscar" | "wreath_duo";

type ContentTypeIconSize = 12 | 16 | 20 | 32 | 40 | 56 | 64 | 72;

type ContentTypeIconProps = {
    name: ContentTypeName;
    color?: Color;
    size?: ContentTypeIconSize;
    className?: Text;
};
```
