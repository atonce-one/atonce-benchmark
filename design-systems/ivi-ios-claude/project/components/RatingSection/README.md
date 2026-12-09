Section. The ratings block of a title card: «Рейтинг Иви» inside the page section; not the score chip alone.
RatingBlock sits inside it. Do not replace the section with one RatingPlate.
Copy one of these:
- Default — <RatingSection />.
- Detail layout — <RatingSection layout="detail" />.
- Rating count — <RatingSection content="rate" rating={9.1} />.
- Prompt to rate — <RatingSection content="newRate" />.

## Use

`window.Ivi.RatingSection`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Default
<RatingSection />

// Detail layout
<RatingSection layout="detail" />

// Rating count
<RatingSection content="rate" rating={9.1} />

// Prompt to rate
<RatingSection content="newRate" />
```

## Props

```ts
type RatingSectionProps = {
    layout?: 'default' | 'detail';
    onRate?: () => void;
    rating?: number;
    spectacularity?: number;
    content?: 'spectacularity' | 'spectacularity + rate' | 'rate' | 'newRate';
};
```
