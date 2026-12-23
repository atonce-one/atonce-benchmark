Section. An upsell shelf: a heading over subscription or promo cards the user does not have yet; not the user's own subscriptions.
A heading plus cards of other plans. Do not confuse it with MySubscriptions, which shows plans the user already has.
Copy one of these:
- List of upsell cards — <MoreSubscriptions />.
- Promo carousel — <MoreSubscriptions layout="carousel" header="Больше сериалов и фильмов" subheader="Подключите подписку партнёра" promoCards={[ {title: 'Смотри только на Иви', subtitle: 'Оригинальные драмы, комедии, детский и семейный контент', posters: [ {imageSrc: '/asset-manager/ivi/ios/files/posters/sklif.jpg', alt: 'Склиф'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg', alt: 'Оперативная память'}, ],}, {title: 'Амедиатека', brand: 'amediateka', subtitle: 'Сериалы HBO и премьеры мировых студий', buttonText: 'Подключить', posters: [ {imageSrc: '/asset-manager/ivi/ios/files/posters/alisa.jpg', alt: 'Алиса в стране чудес'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/clouds_2020.jpg', alt: 'Облака'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/belorussky-vokzal.jpg', alt: 'Белорусский вокзал'}, ],}, ]} />.

## Use

`window.Ivi.MoreSubscriptions`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// List of upsell cards
<MoreSubscriptions />

// Promo carousel
(
            <MoreSubscriptions
                layout="carousel"
                header="Больше сериалов и фильмов"
                subheader="Подключите подписку партнёра"
                promoCards={[
                    {
                        title: 'Смотри только на Иви',
                        subtitle: 'Оригинальные драмы, комедии, детский и семейный контент',
                        posters: [
                            { imageSrc: '/asset-manager/ivi/ios/files/posters/sklif.jpg', alt: 'Склиф' },
                            { imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно' },
                            { imageSrc: '/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg', alt: 'Оперативная память' },
                        ],
                    },
                    {
                        title: 'Амедиатека',
                        brand: 'amediateka',
                        subtitle: 'Сериалы HBO и премьеры мировых студий',
                        buttonText: 'Подключить',
                        posters: [
                            { imageSrc: '/asset-manager/ivi/ios/files/posters/alisa.jpg', alt: 'Алиса в стране чудес' },
                            { imageSrc: '/asset-manager/ivi/ios/files/posters/clouds_2020.jpg', alt: 'Облака' },
                            { imageSrc: '/asset-manager/ivi/ios/files/posters/belorussky-vokzal.jpg', alt: 'Белорусский вокзал' },
                        ],
                    },
                ]}
            />
        )
```

## Props

```ts
type SubscriptionBrand =
    | "ivi"
    | "amediateka"
    | "paramount"
    | "start"
    | "currency_ruble"
    | "tv"
    | "pull"
    | "reposition_ivi"
    | "kinopoisk"
    | "yandexPlus";

type SubscriptionBadgeStyle = "brand" | "white" | "dark" | "transparent" | "linus" | "azom" | "gwyn" | "danika";

type SubscriptionStatus = "noStatus" | "active" | "unactive";

type SubscriptionButtonStyle = "primary" | "player" | "kioshi" | "iekichi";

type SubscriptionBadgeItem = {
    brand: SubscriptionBrand;
    style?: SubscriptionBadgeStyle;
};

type PosterItem = {
    imageSrc: ImagePath;
    alt?: Text;
};

type MoreSubscriptionCard = {
    title: Text;
    description: Multiline;
    status?: SubscriptionStatus;
    statusText?: Text;
    subscriptionBadges?: SubscriptionBadgeItem[];
    textBadges?: Text[];
    showButton?: boolean;
    buttonText?: Text;
    buttonStyle?: SubscriptionButtonStyle;
    showPosterBlock?: boolean;
    posters?: PosterItem[];
};

type MoreSubscriptionsProps = {
    layout?: 'list' | 'carousel';
    promoCards?: SubscriptionPromoCardProps[];
    header?: Text;
    subheader?: Text;
    cards?: MoreSubscriptionCard[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
```
