Part, not a section. A subscription-benefit glyph (no ads, exclusive, quality, original audio, kids); not a genre icon and not a quality mark.
Sits on a tariff card or in a benefits list. Do not replace it with GenreIcon or QualityIcon.
name is any glyph from this component's union. Copy a row for the size or the tint:
- No ads · 20 — <AdvantageIcon name="no_ads" size={20} />.
- Default size · 16 — <AdvantageIcon name="cup" />.
- Tinted · brand — <AdvantageIcon name="quality" size={32} color="currentColor" className="text-text-brand-primary" />.

## Use

`window.Ivi.AdvantageIcon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// No ads · 20
<AdvantageIcon name="no_ads" size={20} />

// Exclusive · 20
<AdvantageIcon name="exclusive" size={20} />

// Default size · 16
<AdvantageIcon name="cup" />

// Tinted · brand
<AdvantageIcon name="quality" size={32} color="currentColor" className="text-text-brand-primary" />
```

## Props

```ts
type AdvantageName = "cup" | "exclusive" | "quality" | "kids_avatar" | "lang_original" | "movies" | "no_ads";

type AdvantageIconSize = 12 | 16 | 20 | 32 | 40 | 56 | 72;

type AdvantageIconProps = {
    color?: Color;
    name: AdvantageName;
    size?: AdvantageIconSize;
    className?: Text;
};
```
