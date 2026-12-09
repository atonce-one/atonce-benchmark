Part, not a section. One award medal with an optional name, nomination and year; not a subscription glyph and not a rating chip.
Sits in the awards row of a title or a person. Do not confuse it with a subscription benefit or with RatingPlate.
Sizes: large, medium, small. Older codenames still work: torhen = large, artos = medium, cregan = small.
Copy one of these:
- Medal — <Awards type="oscar" />.
- Gold with label — <Awards type="oscar" variant="gold" showLabel />.
- Silver with label — <Awards type="oscar" variant="silver" showLabel />.
- Large · nomination and year — <Awards type="emmy" size="large" showLabel year="2023" />.
- Small — <Awards type="cannes" size="small" showLabel />.

## Use

`window.Ivi.Awards`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Medal
<Awards type="oscar" />

// Gold with label
<Awards type="oscar" variant="gold" showLabel />

// Silver with label
<Awards type="oscar" variant="silver" showLabel />

// Large · nomination and year
<Awards type="emmy" size="torhen" showLabel nomination="Лучшая драма" year="2023" />

// Small · cregan
<Awards type="cannes" size="cregan" showLabel />
```

## Props

```ts
type AwardsType =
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

type AwardsVariant = 'gold' | 'silver';

type AwardsSizeCodename = 'torhen' | 'artos' | 'cregan';

type AwardsProps = {
    type?: AwardsType;
    variant?: AwardsVariant;
    size?: AwardsSize;
    year?: Text;
    nomination?: Text;
    showLabel?: boolean;
    className?: Text;
};

type AwardsSizeName = keyof typeof AWARDS_SIZE_CODENAME;

type AwardsSize = AwardsSizeName | AwardsSizeCodename;
```
