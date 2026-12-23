Section. The title-page facts: name, match, rating, genres, synopsis and the watch button; not the player above it.
It stands under the player, not instead of it. Do not confuse it with the languages-and-quality table.
Copy one of these:
- Series page — <SeriesMetadataAndCta />.
- Detail · with match — <SeriesMetadataAndCta layout="detail" matchPercent={84} overline="" />.
- Long title · no rating — <SeriesMetadataAndCta layout="detail" matchPercent={100} rating="" title="Длинное название сериала" meta={['2022–2024', '12 сезонов', '16+']} />.
- Title art — <SeriesMetadataAndCta title="Хирург" titleImageSrc="/asset-manager/ivi/ios/files/images/home/surgeon-logo.png" overline="Эксклюзив Иви" ctaSubtitle="" />.

## Use

`window.Ivi.SeriesMetadataAndCta`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Series page
<SeriesMetadataAndCta />

// Detail · with match
<SeriesMetadataAndCta layout="detail" matchPercent={84} overline="" />

// Long title · no rating
(
            <SeriesMetadataAndCta
                layout="detail"
                matchPercent={100}
                rating=""
                title="Длинное название сериала"
                meta={['2022–2024', '12 сезонов', '16+']}
            />
        )

// Title art
(
            <SeriesMetadataAndCta
                title="Хирург"
                titleImageSrc="/asset-manager/ivi/ios/files/images/home/surgeon-logo.png"
                overline="Эксклюзив Иви"
                ctaSubtitle=""
            />
        )
```

## Props

```ts
type SeriesMetadataAndCtaProps = {
    title?: Text;
    titleImageSrc?: ImagePath;
    overline?: Text;
    rating?: Text;
    matchPercent?: Range<0, 100>;
    meta?: Text[];
    genres?: Text[];
    description?: Multiline;
    ctaTitle?: Text;
    ctaSubtitle?: Text;
    onPlay?: () => void;
    layout?: 'default' | 'detail';
};
```
