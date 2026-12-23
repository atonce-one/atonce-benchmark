Part, not a section. A small rounded facet for a genre, country, match, rating, person, award or top mark; not the square score chip alone.
These sit in a row on a card. Do not replace one with RatingPlate when the screen needs a fact facet.
Sizes: large, wide, compact, compact-laurel. Older codenames still work: cobra = large, zion = wide, falcon = compact, hefty = compact-laurel.
Variants: plate, transparent. Older codenames still work: daen = plate, senan = transparent.
Copy one of these:
- Genre — <Medallion icon="genre" genre="comedy" />.
- Country — <Medallion icon="country" country="usa" />.
- Match — <Medallion icon="match" matchPercent={95} />.
- Rating · Kinopoisk — <Medallion icon="rating-kinopoisk" rating={7.9} ratingSource="kinopoisk" />.
- Award — <Medallion icon="award" awardType="oscar" />.
- Top-10 · wide — <Medallion icon="top-10" topNumber={3} size="wide" />.
- Compact — <Medallion icon="rating-ivi" rating={8.4} size="compact" />.
- Transparent — <Medallion icon="genre" genre="thriller" variant="transparent" />.

## Use

`window.Ivi.Medallion`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Genre
<Medallion icon="genre" genre="comedy" />

// Country
<Medallion icon="country" country="usa" />

// Match
<Medallion icon="match" matchPercent={95} />

// Rating · Kinopoisk
<Medallion icon="rating-kinopoisk" rating={7.9} ratingSource="kinopoisk" />

// Award
<Medallion icon="award" awardType="oscar" />

// Top-10 · zion
<Medallion icon="top-10" topNumber={3} size="zion" />

// Compact · falcon
<Medallion icon="rating-ivi" rating={8.4} size="falcon" />

// Transparent · senan
<Medallion icon="genre" genre="thriller" variant="senan" />
```

## Props

```ts
type MedallionSizeCodename = 'cobra' | 'zion' | 'falcon' | 'hefty';

type MedallionIcon =
    | 'genre'
    | 'country'
    | 'match'
    | 'rating-ivi'
    | 'rating-kinopoisk'
    | 'rating-imdb'
    | 'avatar'
    | 'award'
    | 'top-10'
    | 'popular';

type MedallionStyleCodename = 'daen' | 'senan';

type GenreName =
    | 'action'
    | 'adult'
    | 'adventure'
    | 'american'
    | 'anime'
    | 'arthouse'
    | 'biography'
    | 'classic'
    | 'comedy'
    | 'comics'
    | 'criminal'
    | 'detective'
    | 'disaster'
    | 'documentary'
    | 'dorama'
    | 'drama'
    | 'erotica'
    | 'family'
    | 'fantastic'
    | 'fantasy'
    | 'feature_length'
    | 'foreign'
    | 'historical'
    | 'horror'
    | 'interview'
    | 'kids'
    | 'latino'
    | 'learning'
    | 'medicine'
    | 'melodrama'
    | 'military'
    | 'minidrama'
    | 'multiseries'
    | 'music'
    | 'musical'
    | 'mute'
    | 'mystic'
    | 'noir'
    | 'russian'
    | 'screening'
    | 'short_length'
    | 'soviet'
    | 'spectacle'
    | 'sport'
    | 'thriller'
    | 'turkish'
    | 'tv_show'
    | 'western';

type CountryCode =
    | 'can'
    | 'deu'
    | 'esp'
    | 'fra'
    | 'gbr'
    | 'ita'
    | 'kaz'
    | 'rus'
    | 'turk'
    | 'ukr'
    | 'usa'
    | 'usr'
    | 'uzb'
    | 'aze'
    | 'arm'
    | 'bel'
    | 'geo'
    | 'kyr'
    | 'mol'
    | 'taj'
    | 'tur';

type AwardType =
    | 'berlin'
    | 'british-afta'
    | 'cannes'
    | 'cesar'
    | 'default'
    | 'emmy'
    | 'golden-globe'
    | 'malina'
    | 'mtv'
    | 'nika'
    | 'oscar'
    | 'saguild'
    | 'saturn'
    | 'venecia';

type RatingSource = 'ivi' | 'kinopoisk' | 'imdb';

type MedallionProps = {
    size?: MedallionSize;
    icon?: MedallionIcon;
    variant?: MedallionStyle;
    genre?: GenreName;
    genreLabel?: Text;
    country?: CountryCode;
    countryLabel?: Text;
    matchPercent?: Range<0, 100>;
    matchLabel?: Text;
    rating?: Range<0, 10>;
    ratingSource?: RatingSource;
    ratingLabel?: Text;
    avatarSrc?: ImagePath;
    avatarLabel?: Text;
    awardType?: AwardType;
    awardVariant?: 'gold' | 'silver';
    awardLabel?: Text;
    topNumber?: Range<1, 10>;
    topLabel?: Text;
    popularLabel?: Text;
    className?: Text;
};

type MedallionSizeName = keyof typeof MEDALLION_SIZE_CODENAME;

type MedallionSize = MedallionSizeName | MedallionSizeCodename;

type MedallionStyleName = keyof typeof MEDALLION_STYLE_CODENAME;

type MedallionStyle = MedallionStyleName | MedallionStyleCodename;
```
