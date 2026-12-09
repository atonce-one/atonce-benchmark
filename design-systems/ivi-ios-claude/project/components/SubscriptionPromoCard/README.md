Part, not a section. One subscription promotion of a fixed card width: overlapping posters or a single image, logos, copy and a button. Never a full-width page section.
It lives inside MoreSubscriptions, in the carousel or the list. A lone card leaves an empty band on the right. Do not place it as a page child, and do not confuse it with SubscriptionHero.
Copy one of these:
- The shelf, not this card alone — <MoreSubscriptions layout="carousel" header="Больше сериалов и фильмов" subheader="Подключите подписку партнёра" promoCards={[ {title: 'Смотри только на Иви', subtitle: 'Оригинальные драмы, комедии, детский и семейный контент', posters: [ {imageSrc: '/asset-manager/ivi/ios/files/posters/sklif.jpg', alt: 'Склиф'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg', alt: 'Оперативная память'}, ],}, {title: 'Амедиатека', brand: 'amediateka', subtitle: 'Сериалы HBO и премьеры мировых студий', buttonText: 'Подключить', posters: [ {imageSrc: '/asset-manager/ivi/ios/files/posters/alisa.jpg', alt: 'Алиса в стране чудес'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/clouds_2020.jpg', alt: 'Облака'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/belorussky-vokzal.jpg', alt: 'Белорусский вокзал'}, ],}, ]} />.
- Posters — <SubscriptionPromoCard posters={[ {imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/po-bratski.jpg', alt: 'По-братски'}, ]} subtitle="Оригинальные драмы, комедии, детский и семейный контент российского производства последних лет" />.
- Image — <SubscriptionPromoCard mediaType="image" imageSrc="/asset-manager/ivi/ios/files/images/football-guys.png" imageAlt="Футболисты" subtitle="Оригинальные драмы, комедии, детский и семейный контент российского производства последних лет" />.
- Text only — <SubscriptionPromoCard mediaType="none" />.
- Two logos — <SubscriptionPromoCard posters={[ {imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/po-bratski.jpg', alt: 'По-братски'}, ]} extraBrand="start" buttonText="Подключить" />.
- Compact price · 24 — <SubscriptionPromoCard title="Яндекс Плюс" brand="yandexPlus" posters={[ {imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/po-bratski.jpg', alt: 'По-братски'}, ]} buttonSize={24} buttonText="449 ₽ в месяц" />.
- Disabled — <SubscriptionPromoCard posters={[ {imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/po-bratski.jpg', alt: 'По-братски'}, ]} state="disabled" />.

## Use

`window.Ivi.SubscriptionPromoCard`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Posters
(
            <SubscriptionPromoCard
                posters={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/po-bratski.jpg', alt: 'По-братски' },
                ]}
                subtitle="Оригинальные драмы, комедии, детский и семейный контент российского производства последних лет"
            />
        )

// Image
(
            <SubscriptionPromoCard
                mediaType="image"
                imageSrc="/asset-manager/ivi/ios/files/images/football-guys.png"
                imageAlt="Футболисты"
                subtitle="Оригинальные драмы, комедии, детский и семейный контент российского производства последних лет"
            />
        )

// Text only
(
            <SubscriptionPromoCard
                mediaType="none"
                subtitle="Оригинальные драмы, комедии, детский и семейный контент российского производства последних лет"
            />
        )

// Two logos
(
            <SubscriptionPromoCard
                posters={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/po-bratski.jpg', alt: 'По-братски' },
                ]}
                extraBrand="start"
                buttonText="Подключить"
            />
        )

// Compact price · 24
(
            <SubscriptionPromoCard
                title="Яндекс Плюс"
                brand="yandexPlus"
                posters={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/po-bratski.jpg', alt: 'По-братски' },
                ]}
                buttonSize={24}
                buttonText="449 ₽ в месяц"
            />
        )

// Disabled
(
            <SubscriptionPromoCard
                posters={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/po-bratski.jpg', alt: 'По-братски' },
                ]}
                state="disabled"
            />
        )
```

## Props

```ts
type BadgeBrand =
    | 'ivi'
    | 'amediateka'
    | 'paramount'
    | 'start'
    | 'currency_ruble'
    | 'tv'
    | 'pull'
    | 'reposition_ivi'
    | 'kinopoisk'
    | 'yandexPlus';

type PromoPoster = {
    imageSrc: ImagePath;
    alt?: Text;
};

type SubscriptionPromoCardProps = {
    loading?: 'eager' | 'lazy';
    title?: Text;
    subtitle?: Multiline;
    mediaType?: 'posters' | 'image' | 'none';
    posters?: PromoPoster[];
    imageSrc?: ImagePath;
    imageAlt?: Text;
    brand?: BadgeBrand;
    extraBrand?: BadgeBrand;
    subscriptionLogo?: ReactNode;
    extraSubscriptionLogo?: ReactNode;
    hasButton?: boolean;
    buttonText?: Text;
    buttonSize?: 24 | 32;
    state?: 'idle' | 'pressed' | 'disabled';
    onClick?: () => void;
    onButtonClick?: () => void;
    className?: Text;
};
```
