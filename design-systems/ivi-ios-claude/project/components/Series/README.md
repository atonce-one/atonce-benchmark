Part, not a section. One episode, trailer or continue-watching card; not the shelf and not the full-width player.
The layout depends on its type. It sits in a shelf or in seasons. Do not confuse it with the whole ContinueWatching shelf or with Player.
Types: trailer, series, horizontalPoster, horizontalPosterLarge, horizontalPosterClosable, horizontalPosterFeed. Older codenames still work: horizontalPosterGak = horizontalPosterLarge, horizontalPosterKis = horizontalPosterClosable.
Copy one of these:
- Trailer — <Series type="trailer" posterUrl quality="4K" isFree />.
- Episode · current with badge — <Series type="series" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg" title="1 серия" description="Краткое описание серии в несколько строк." duration="48 мин" isCurrent badge="Новинка" />.
- Episode · locked premiere — <Series type="series" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg" title="2 серия" description="Премьера скоро." isLocked overlayDate="12 июня" overlayTime="20:00" />.
- Horizontal · with progress — <Series type="horizontalPoster" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg" title="Продолжить просмотр" seasonInfo="Сезон 2" remainingTime="осталось 12 мин" progress={45} />.
- Horizontal · no subtitles — <Series type="horizontalPoster" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg" title="Без субтитров" seasonInfo="Сезон 1" hasSubtitles={false} subtitlesLang="EN" progress={10} />.
- Wide · large — <Series type="horizontalPosterLarge" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg" title="Большой фильм" subtitle="2024, Боевик" remainingTime="12 мин" progress={70} />.
- Wide · closable with actions — <Series type="horizontalPosterClosable" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep6.jpg" title="Сериал" seasonInfo="3 серия" remainingTime="25 мин" progress={30} />.
- Feed · new episode — <Series type="horizontalPosterFeed" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" subtitle="Сезон 1, серия 2" progress={35} newLabel="New" />.

## Use

`window.Ivi.Series`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Trailer
(
            <Series
                type="trailer"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/trailer1.jpg"
                title="Официальный трейлер"
                duration="2 мин"
                quality="4K"
                isFree
            />
        )

// Episode · current with badge
(
            <Series
                type="series"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg"
                title="1 серия"
                description="Краткое описание серии в несколько строк."
                duration="48 мин"
                isCurrent
                badge="Новинка"
            />
        )

// Episode · locked premiere
(
            <Series
                type="series"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg"
                title="2 серия"
                description="Премьера скоро."
                isLocked
                overlayDate="12 июня"
                overlayTime="20:00"
            />
        )

// Horizontal · with progress
(
            <Series
                type="horizontalPoster"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg"
                title="Продолжить просмотр"
                seasonInfo="Сезон 2"
                remainingTime="осталось 12 мин"
                progress={45}
            />
        )

// Horizontal · no subtitles
(
            <Series
                type="horizontalPoster"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg"
                title="Без субтитров"
                seasonInfo="Сезон 1"
                hasSubtitles={false}
                subtitlesLang="EN"
                progress={10}
            />
        )

// Wide · Gak
(
            <Series
                type="horizontalPosterGak"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg"
                title="Большой фильм"
                subtitle="2024, Боевик"
                remainingTime="12 мин"
                progress={70}
            />
        )

// Wide · Kis with actions
(
            <Series
                type="horizontalPosterKis"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep6.jpg"
                title="Сериал"
                seasonInfo="3 серия"
                remainingTime="25 мин"
                progress={30}
            />
        )

// Feed · new episode
(
            <Series
                type="horizontalPosterFeed"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                subtitle="Сезон 1, серия 2"
                progress={35}
                newLabel="New"
            />
        )
```

## Props

```ts
type SeriesTypeCodename = 'trailer' | 'series' | 'horizontalPoster' | 'horizontalPosterGak' | 'horizontalPosterKis' | 'horizontalPosterFeed';

type SeriesBadgeVariant = 'success' | 'brand' | 'error' | 'info' | 'kids' | 'promoText' | 'neutral' | 'dark' | 'successText' | 'beirut' | 'madrid' | 'hanoi' | 'alexandria' | 'york' | 'rome' | 'dublin' | 'osaka' | 'shendi';

type SeriesProps = {
    newLabel?: Text;
    onClick?: () => void;
    loading?: 'eager' | 'lazy';
    type?: SeriesType;
    posterUrl: ImagePath;
    title: Text;
    duration?: Text;
    description?: Multiline;
    badge?: Text;
    badgeVariant?: SeriesBadgeVariant;
    quality?: Text;
    isFree?: boolean;
    isCurrent?: boolean;
    isLocked?: boolean;
    progress?: Range<0, 100>;
    seasonInfo?: Text;
    remainingTime?: Text;
    subtitlesLang?: Text;
    hasSubtitles?: boolean;
    className?: Text;
    overlayDate?: DateString;
    overlayTime?: Text;
    subtitle?: Text;
    showTextBadge?: boolean;
    showCloseCircle?: boolean;
    showContentActions?: boolean;
    onCloseClick?: () => void;
    onContentActionsClick?: () => void;
};

type SeriesTypeName = keyof typeof SERIES_TYPE_CODENAME;

type SeriesType = SeriesTypeName | SeriesTypeCodename;
```
