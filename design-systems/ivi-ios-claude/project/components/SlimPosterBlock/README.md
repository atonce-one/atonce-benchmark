Part, not a section. One poster card whose shape follows its layout (poster, top-10, audio and others); not the shelf.
It sits in PosterShelf. Do not pick the shelf, and do not confuse it with the person card PosterUprightBlock.
Copy one of these:
- Poster · new — <SlimPosterBlock type="poster" posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" subtitle="Бесплатно" textBadge="Новинка" />.
- Poster · subscription badge — <SlimPosterBlock type="posterAlt" posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" textBadge="4K" subscriptionBadge="ivi" />.
- Teaser — <SlimPosterBlock type="teaserPoster" posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" subtitle="Скоро" />.
- Episode — <SlimPosterBlock type="seriesAlt" posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg" episodeNumber="1 серия" duration="48 мин" textBadge="HD" />.
- Locked — <SlimPosterBlock type="poster" posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" subtitle="По подписке" subtitleVariant="subscription" lockedOverlay />.
- Plate · posters — <SlimPosterBlock type="plate" title="Подборка" subtitle="Постеры" plateContent="posters" plateImages={[ '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg', '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg', '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg', ]} />.
- Audio — <SlimPosterBlock type="audio" posterImage="" />.
- Loading — <SlimPosterBlock type="poster" stub />.

## Use

`window.Ivi.SlimPosterBlock`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Poster · new
(
            <SlimPosterBlock
                type="poster"
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                subtitle="Бесплатно"
                textBadge="Новинка"
            />
        )

// Poster · subscription badge
(
            <SlimPosterBlock
                type="posterAlt"
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                textBadge="4K"
                subscriptionBadge="ivi"
            />
        )

// Teaser
(
            <SlimPosterBlock
                type="teaserPoster"
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                subtitle="Скоро"
            />
        )

// Episode
(
            <SlimPosterBlock
                type="seriesAlt"
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg"
                episodeNumber="1 серия"
                duration="48 мин"
                textBadge="HD"
            />
        )

// Locked
(
            <SlimPosterBlock
                type="poster"
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                subtitle="По подписке"
                subtitleVariant="subscription"
                lockedOverlay
            />
        )

// Plate · posters
(
            <SlimPosterBlock
                type="plate"
                title="Подборка"
                subtitle="Постеры"
                plateContent="posters"
                plateImages={[
                    '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg',
                    '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg',
                    '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg',
                ]}
            />
        )

// Audio
<SlimPosterBlock type="audio" posterImage="" title="Снеговик" subtitle="Иван Литвинов" duration="11 ч 44 мин" textBadge="Эксклюзив" />

// Loading
<SlimPosterBlock type="poster" stub />
```

## Props

```ts
type SlimPosterBlockType =
    | 'poster'
    | 'posterAlt'
    | 'teaserPoster'
    | 'collection'
    | 'miniPromo'
    | 'plate'
    | 'horizontalPosterAlt'
    | 'seriesAlt'
    | 'audio';

type SubtitleVariant = 'default' | 'paid' | 'subscription' | 'collection';

type HasIconType = 'none' | 'genre' | 'person' | 'collection' | 'horizontalPoster';

type SubscriptionBadgeType = 'ivi' | 'currency_ruble';

type CardType = Exclude<SlimPosterBlockType, 'audio'>;

type PosterType = 'poster' | 'posterAlt' | 'teaserPoster';

type SlimPosterBlockProps = {
    collectionLayout?: 'horizontal' | 'stacked';
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
    loading?: 'eager' | 'lazy';
    type?: SlimPosterBlockType;
    posterImage?: ImagePath;
    title?: Text;
    subtitle?: Text;
    textBadge?: Text;
    textBadgeVariant?: TextBadgeVariant;
    auxTextBadge?: Text;
    auxTextBadgeVariant?: TextBadgeVariant;
    subtitleVariant?: SubtitleVariant;
    subscriptionBadge?: SubscriptionBadgeType;
    hasIcon?: HasIconType;
    genre?: GenreName;
    iconSrc?: ImagePath;
    lockedOverlay?: boolean;
    dislikeOverlay?: boolean;
    stub?: boolean;
    plateContent?: 'posters' | 'icon';
    plateImages?: ImagePath[];
    episodeNumber?: Text;
    duration?: Text;
    scalable?: boolean;
    className?: Text;
};
```
