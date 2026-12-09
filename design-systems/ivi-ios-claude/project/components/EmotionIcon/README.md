Part, not a section. A coloured reaction face for a rating or feedback; not a heart, star or thumb glyph.
Sits in a rating block and in a more-like-this question. Do not confuse it with GradeIcon.
name is any glyph from this component's union. Copy a row for the size or the tint:
- Like · 32 — <EmotionIcon name="like" />.
- Neutral · 56 — <EmotionIcon name="neutral" size={56} />.
- Claim · fixed 32 — <EmotionIcon name="claim" size={72} />.

## Use

`window.Ivi.EmotionIcon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Like · 32
<EmotionIcon name="like" />

// Love · 32
<EmotionIcon name="love" />

// Dislike · 32
<EmotionIcon name="dislike" />

// Neutral · 56
<EmotionIcon name="neutral" size={56} />

// Claim · fixed 32
<EmotionIcon name="claim" size={72} />
```

## Props

```ts
type EmotionName = "claim" | "negative" | "dislike" | "neutral" | "like" | "love";

type EmotionIconSize = 16 | 20 | 32 | 40 | 56 | 64 | 72;

type EmotionIconProps = {
    name: EmotionName;
    size?: EmotionIconSize;
    className?: Text;
};
```
