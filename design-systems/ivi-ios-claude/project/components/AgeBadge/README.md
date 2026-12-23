Part, not a section. A fixed 28×16 pictogram of a Russian age rating (0+, 6+, 12+, 16+, 18+); not a text pill.
Place it on a poster or in title metadata, and pass age. Do not put it in a Cell leading slot beside a setting label: that row's rating is Cell meta text. Do not confuse it with TextBadge, and do not use it as a block.
Pass age (0+, 6+, 12+, 16+ or 18+). The frame does not change. Copy:
- For everyone · 0+ — <AgeBadge age="0+" />.

## Use

`window.Ivi.AgeBadge`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// For everyone · 0+
<AgeBadge age="0+" />

// Teen · 12+
<AgeBadge age="12+" />

// Adults · 18+
<AgeBadge age="18+" />
```

## Props

```ts
type AgeRating = '0+' | '6+' | '12+' | '16+' | '18+';

type AgeBadgeProps = {
    age: AgeRating;
    className?: Text;
};
```
