Section. A titled edge-to-edge shelf of posters, top-10 cards or audio covers; not one poster.
The card inside is PosterApp or SlimPosterBlock. Do not pick one card instead of the shelf.
Copy one of these:
- Watchlist — <PosterShelf />.
- Subscription · filters — <PosterShelf variant="subscription" filters={<CategoryTabs variant="subscription" />} showSeeAll /> (status selected).
- Top-10 — <PosterShelf variant="top10" />.
- Audio — <PosterShelf variant="audio" header="Детективы с зимним настроением" posters={[ {imageSrc: '', title: 'Снеговик', subtitle: 'Иван Литвинов', duration: '11 ч 44 мин'}, {imageSrc: '', title: 'У каждого свои секреты', duration: '12 ч 48 мин', textBadgeText: 'Эксклюзив'}, ]} />.
- Audio collections — <PosterShelf variant="audioCollection" header="Подборки аудио" posters={[ {imageSrc: '', title: 'Аудио про спокойствие', subtitle: '7 аудиокниг'}, {imageSrc: '', title: 'Кинематограф и сериаломания', subtitle: '24 аудиокниги'}, ]} />.

## Use

`window.Ivi.PosterShelf`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Watchlist
<PosterShelf header="Смотреть позже" />

// Subscription · filters
(
            <PosterShelf
                variant="subscription"
                header="Новое в подписке"
                filters={
                    <CategoryTabs
                        variant="subscription"
                        items={[
                            { label: 'Сериалы', status: 'selected', showIcon: false },
                            { label: 'Фильмы', showIcon: false },
                            { label: 'Мини-драмы', showIcon: false },
                        ]}
                    />
                }
                showSeeAll
            />
        )

// Top-10
<PosterShelf variant="top10" header="Топ-10" />

// Audio
(
            <PosterShelf
                variant="audio"
                header="Детективы с зимним настроением"
                posters={[
                    { imageSrc: '', title: 'Снеговик', subtitle: 'Иван Литвинов', duration: '11 ч 44 мин' },
                    { imageSrc: '', title: 'У каждого свои секреты', duration: '12 ч 48 мин', textBadgeText: 'Эксклюзив' },
                ]}
            />
        )

// Audio collections
(
            <PosterShelf
                variant="audioCollection"
                header="Подборки аудио"
                posters={[
                    { imageSrc: '', title: 'Аудио про спокойствие', subtitle: '7 аудиокниг' },
                    { imageSrc: '', title: 'Кинематограф и сериаломания', subtitle: '24 аудиокниги' },
                ]}
            />
        )
```

## Props

```ts
type SubscriptionBrand = 'ivi' | 'amediateka' | 'paramount' | 'start' | 'currency_ruble' | 'tv' | 'pull' | 'reposition_ivi' | 'kinopoisk' | 'yandexPlus';

type SubscriptionStyle = 'brand' | 'white' | 'dark' | 'transparent' | 'linus' | 'azom' | 'gwyn' | 'danika';

type AgeValue = '0+' | '6+' | '12+' | '16+' | '18+';

type PosterShelfVariant = 'default' | 'subscription' | 'top10' | 'audio' | 'audioCollection';

type ShelfPoster = {
    title?: Text;
    subtitle?: Text;
    duration?: Text;
    collectionImages?: ImagePath[];
    rankImageSrc?: ImagePath;
    alt?: Text;
    onClick?: () => void;
    imageSrc: ImagePath;
    textBadgeText?: Text;
    textBadgeVariant?: TextBadgeVariant;
    subscriptionBadgeBrand?: SubscriptionBrand;
    subscriptionBadgeStyle?: SubscriptionStyle;
    ageValue?: AgeValue;
};

type PosterShelfProps = {
    headerImageSrc?: ImagePath;
    variant?: PosterShelfVariant;
    filters?: ReactNode;
    showSeeAll?: boolean;
    onSeeAll?: () => void;
    header?: Text;
    posters?: ShelfPoster[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

type SlimBadgeVariant = (typeof SLIM_BADGE_VARIANTS)[number];
```
