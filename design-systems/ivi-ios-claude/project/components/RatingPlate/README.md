Part, not a section. A square colour-coded score chip with one decimal; not the match flame and not an age pictogram.
The colour follows the source and, for ivi, the score. It sits inside the rating block and a medallion. Do not confuse it with the match flame.
Sizes (pixels): 64, 48, 44, 36. Older codenames still work: ash = 64, wyrms = 48, fiery = 44, rigid = 36.
Copy one of these:
- ivi · low score — <RatingPlate rating={6.1} source="ivi" />.
- Kinopoisk — <RatingPlate rating={8.2} source="kinopoisk" />.
- IMDb — <RatingPlate rating={7.7} source="imdb" />.
- Large · 64 — <RatingPlate rating={9.3} size="64" />.
- Small · 36 — <RatingPlate rating={9.3} size="36" />.

## Use

`window.Ivi.RatingPlate`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// ivi · high score
<RatingPlate rating={9.3} source="ivi" />

// ivi · low score
<RatingPlate rating={6.1} source="ivi" />

// Kinopoisk
<RatingPlate rating={8.2} source="kinopoisk" />

// IMDb
<RatingPlate rating={7.7} source="imdb" />

// Large · ash
<RatingPlate rating={9.3} size="ash" />

// Small · rigid
<RatingPlate rating={9.3} size="rigid" />
```

## Props

```ts
type RatingPlateSizeCodename = 'ash' | 'wyrms' | 'fiery' | 'rigid';

type RatingPlateSource = 'ivi' | 'kinopoisk' | 'imdb';

type RatingPlateProps = {
    size?: RatingPlateSize;
    source?: RatingPlateSource;
    rating: number;
    className?: Text;
};

type RatingPlateSizeName = keyof typeof RATING_PLATE_SIZE_CODENAME;

type RatingPlateSize = RatingPlateSizeName | RatingPlateSizeCodename;
```
