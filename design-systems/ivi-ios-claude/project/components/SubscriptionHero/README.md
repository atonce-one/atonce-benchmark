Section. The subscription identity hero: a fan of posters, one centre poster, or the title only, usually without a logo; not a tariff card.
The logo is off. Set showLogo only for a partner brand with no posters, such as Amediateka. A fan of posters does not take a logo. Do not confuse it with the tariff card SubscriptionPack.
Copy one of these:
- Fan · exported artwork — <SubscriptionHero posters={[ {imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-1.png', alt: ''}, {imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-2.png', alt: ''}, {imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-3.png', alt: 'Первый отдел'}, {imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-4.png', alt: ''}, {imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-5.png', alt: ''}, ]} artworkMode="figmaFan" glowImageSrc="/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-glow.png" showLogo={false} />.
- Fan · plain posters — <SubscriptionHero posters={[ {imageSrc: '/asset-manager/ivi/ios/files/posters/sklif.jpg', alt: 'Склиф'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg', alt: 'Оперативная память'}, ]} showLogo={false} />.
- Single poster — <SubscriptionHero layout="single" posters={[{imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно'}]} showLogo={false} />.
- Title only — <SubscriptionHero layout="titleOnly" showLogo={false} />.
- Partner logo, rare — <SubscriptionHero layout="titleOnly" title="Подписка Amediateka" brand="amediateka" badgeStyle="azom" showLogo />.

## Use

`window.Ivi.SubscriptionHero`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Fan · exported artwork
(
            <SubscriptionHero
                posters={[
                    { imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-1.png', alt: '' },
                    { imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-2.png', alt: '' },
                    { imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-3.png', alt: 'Первый отдел' },
                    { imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-4.png', alt: '' },
                    { imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-5.png', alt: '' },
                ]}
                artworkMode="figmaFan"
                glowImageSrc="/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-glow.png"
                showLogo={false}
            />
        )

// Fan · plain posters
(
            <SubscriptionHero
                posters={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/sklif.jpg', alt: 'Склиф' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg', alt: 'Оперативная память' },
                ]}
                showLogo={false}
            />
        )

// Single poster
(
            <SubscriptionHero
                layout="single"
                posters={[{ imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно' }]}
                showLogo={false}
            />
        )

// Title only
<SubscriptionHero layout="titleOnly" showLogo={false} />

// Partner logo, rare
(
            <SubscriptionHero layout="titleOnly" title="Подписка Amediateka" brand="amediateka" badgeStyle="azom" showLogo />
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

type BadgeStyle = 'brand' | 'white' | 'dark' | 'transparent' | 'linus' | 'azom' | 'gwyn' | 'danika';

type HeroPoster = {
    imageSrc: ImagePath;
    alt?: Text;
};

type SubscriptionHeroProps = {
    title?: Text;
    brand?: BadgeBrand;
    badgeStyle?: BadgeStyle;
    showLogo?: boolean;
    layout?: 'fan' | 'single' | 'titleOnly';
    posters?: HeroPoster[];
    artworkMode?: 'plain' | 'figmaFan';
    glowImageSrc?: ImagePath;
    showNavigation?: boolean;
    onBackClick?: () => void;
    className?: Text;
};

type PosterPosition = 'farLeft' | 'farRight' | 'nearLeft' | 'nearRight' | 'centerPoster';
```
