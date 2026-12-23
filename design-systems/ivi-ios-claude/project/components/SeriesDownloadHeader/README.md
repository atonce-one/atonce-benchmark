Section. The download header of a series: title, current quality and language, and season chips; not the episode rows.
The episode list comes after it. Do not replace it with EpisodeDownloadList.
Copy one of these:
- Compact · seasons — <SeriesDownloadHeader seasons={[ {id: 's1', label: '1 сезон'}, {id: 's2', label: '2 сезон'}, {id: 's3', label: '3 сезон'}, ]} />.
- Settings · series — <SeriesDownloadHeader layout="settings" title="Загрузка" seriesTitle="Блеск" subtitle="Full HD 1080, Русский" description="Загрузка включает в себя все доступные субтитры. Офлайн-просмотр будет доступен только с выбранным качеством видео и языком" seasons={[ {id: 's1', label: '1 сезон'}, {id: 's2', label: '2 сезон'}, {id: 's3', label: '3 сезон'}, ]} spacingBottom={6} />.
- Settings · film — <SeriesDownloadHeader layout="settings" seasons={[]} />.
- Settings · no quality line — <SeriesDownloadHeader layout="settings" subtitle="" seasons={[]} />.

## Use

`window.Ivi.SeriesDownloadHeader`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Compact · seasons
(
            <SeriesDownloadHeader
                seasons={[
                    { id: 's1', label: '1 сезон' },
                    { id: 's2', label: '2 сезон' },
                    { id: 's3', label: '3 сезон' },
                ]}
            />
        )

// Settings · series
(
            <SeriesDownloadHeader
                layout="settings"
                title="Загрузка"
                seriesTitle="Блеск"
                subtitle="Full HD 1080, Русский"
                description="Загрузка включает в себя все доступные субтитры. Офлайн-просмотр будет доступен только с выбранным качеством видео и языком"
                seasons={[
                    { id: 's1', label: '1 сезон' },
                    { id: 's2', label: '2 сезон' },
                    { id: 's3', label: '3 сезон' },
                ]}
                spacingBottom={6}
            />
        )

// Settings · film
<SeriesDownloadHeader layout="settings" title="Загрузка" seriesTitle="Фильм" subtitle="HD 720, Русский" seasons={[]} />

// Settings · no quality line
<SeriesDownloadHeader layout="settings" title="Загрузка" subtitle="" seriesTitle="Без настроек" seasons={[]} />
```

## Props

```ts
type SeasonChip = {
    id: Text;
    label: Text;
};

type SeriesDownloadHeaderProps = {
    layout?: 'compact' | 'settings';
    seriesTitle?: Text;
    settingsLabel?: Text;
    description?: Multiline;
    onSettingsClick?: () => void;
    onSeasonChange?: (index: number) => void;
    title?: Text;
    subtitle?: Text;
    showChevron?: boolean;
    seasons?: SeasonChip[];
    activeIndex?: number;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
```
