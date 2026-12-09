Part, not a section. A quality mark (HD, 4K, HDR, Dolby, 5.1); not a subscription-benefit glyph and not an age pictogram.
Sits on a poster or in the languages table. Do not confuse it with a subscription benefit or with an age badge.
name is any glyph from this component's union. Copy a row for the size or the tint:
- 4K · 32 — <QualityIcon name="4k" />.
- HDR · 56 — <QualityIcon name="hdr" size={56} />.

## Use

`window.Ivi.QualityIcon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// 4K · 32
<QualityIcon name="4k" />

// Full HD · 32
<QualityIcon name="1080" />

// Dolby Atmos · 32
<QualityIcon name="dolby_atmos" />

// HDR · 56
<QualityIcon name="hdr" size={56} />
```

## Props

```ts
type QualityName = "5_1" | "720" | "1080" | "3d" | "4k" | "dolby_atmos" | "dolby" | "hd" | "hdr10" | "hdr10plus" | "hdr";

type QualityIconSize = 32 | 56;

type QualityIconProps = {
    name: QualityName;
    size?: QualityIconSize;
    className?: Text;
};
```
