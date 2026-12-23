Part, not a section. A small personal-match percentage with a flame; not the square rating chip and not a reaction face.
A short match line, such as a percentage that fits this viewer, in the title facts. Do not confuse it with RatingPlate or with a reaction face.
Copy one of these:
- Medium — <MatchRating percent={84} />.
- Small — <MatchRating percent={100} size="small" />.
- Without flame — <MatchRating percent={56} showIcon={false} />.
- Disabled — <MatchRating percent={84} disabled />.

## Use

`window.Ivi.MatchRating`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Medium
<MatchRating percent={84} />

// Small
<MatchRating percent={100} size="small" />

// Without flame
<MatchRating percent={56} showIcon={false} />

// Disabled
<MatchRating percent={84} disabled />
```

## Props

```ts
type MatchRatingProps = {
    percent: Range<0, 100>;
    size?: 'small' | 'medium';
    showIcon?: boolean;
    disabled?: boolean;
};
```
