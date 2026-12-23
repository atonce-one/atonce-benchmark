Section. A title-page table of languages, subtitles and quality badges; not one badge and not a settings row.
A label on the left and values on the right. Do not replace it with one badge or with Cell.
Copy one of these:
- Default — <InfoLanguagesSubtitlesQuality />.
- Detail page — <InfoLanguagesSubtitlesQuality layout="detail" />.
- Many qualities — <InfoLanguagesSubtitlesQuality layout="detail" languages="русский, английский, оригинальный" subtitles="русские" qualities={['4K', 'HDR', 'Full HD', 'HD', '5.1', 'Dolby Atmos']} />.

## Use

`window.Ivi.InfoLanguagesSubtitlesQuality`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Default
<InfoLanguagesSubtitlesQuality />

// Detail page
<InfoLanguagesSubtitlesQuality layout="detail" />

// Many qualities
(
            <InfoLanguagesSubtitlesQuality
                layout="detail"
                languages="русский, английский, оригинальный"
                subtitles="русские"
                qualities={['4K', 'HDR', 'Full HD', 'HD', '5.1', 'Dolby Atmos']}
            />
        )
```

## Props

```ts
type InfoLayout = 'default' | 'detail';

type InfoLanguagesSubtitlesQualityProps = {
    layout?: InfoLayout;
    languages?: Text;
    subtitles?: Text;
    qualities?: Text[];
};
```
