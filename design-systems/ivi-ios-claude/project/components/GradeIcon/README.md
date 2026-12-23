Part, not a section. A grade glyph: heart, rating star or thumb; not a reaction face and not an age pictogram.
Sits next to a score or a helpful vote. Do not confuse it with EmotionIcon or with the 0+ pictogram.
name is any glyph from this component's union. Copy a row for the size or the tint:
- Heart · 20 — <GradeIcon name="heart" size={20} />.
- Rating · 16 — <GradeIcon name="rating_solid" />.
- Thumb up · 32 — <GradeIcon name="thumb_up_solid" size={32} />.

## Use

`window.Ivi.GradeIcon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Heart · 20
<GradeIcon name="heart" size={20} />

// Rating · 16
<GradeIcon name="rating_solid" />

// Thumb up · 32
<GradeIcon name="thumb_up_solid" size={32} />

// Thumb down · 32
<GradeIcon name="thumb_down_solid" size={32} />
```

## Props

```ts
type GradeName = "heart" | "heart_solid" | "rating" | "rating_half" | "rating_solid" | "thumb_up" | "thumb_up_solid" | "thumb_down" | "thumb_down_solid";

type GradeIconSize = 12 | 16 | 20 | 32 | 40 | 56;

type GradeIconProps = {
    name: GradeName;
    size?: GradeIconSize;
    className?: Text;
};
```
