Part, not a section. One vertical poster with optional text, subscription and age badges and a top-10 rank; not a shelf of posters.
Shelves and grids are built from these cards. Do not take the whole shelf.
Copy one of these:
- Default — <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/interstellar_2014.jpg" alt="Интерстеллар" />.
- With text badge — <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg" alt="Золотое дно" textBadgeText="Новинка" textBadgeVariant="brand" />.
- With subscription badge — <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/ronin.jpg" alt="Ронин" subscriptionBadgeBrand="amediateka" subscriptionBadgeStyle="white" />.
- With age badge — <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/the_green_mile_1999.jpg" alt="Зелёная миля" ageBadgeValue="18+" />.
- All badges — <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/your_name_2016.jpg" alt="Твоё имя" textBadgeText="Новинка" textBadgeVariant="brand" subscriptionBadgeBrand="ivi" ageBadgeValue="18+" />.
- Top-10 rank — <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/interstellar_2014.jpg" alt="Интерстеллар" rank={1} width={259} />.
- Square · audio — <PosterApp imageSrc="" format="square" width={163} />.
- Disabled — <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/interstellar_2014.jpg" alt="Интерстеллар" enabled={false} onClick={() => {}} />.

## Use

`window.Ivi.PosterApp`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Default
<PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/interstellar_2014.jpg" alt="Интерстеллар" />

// With text badge
(
            <PosterApp
                imageSrc="/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg"
                alt="Золотое дно"
                textBadgeText="Новинка"
                textBadgeVariant="madrid"
            />
        )

// With subscription badge
(
            <PosterApp
                imageSrc="/asset-manager/ivi/ios/files/posters/ronin.jpg"
                alt="Ронин"
                subscriptionBadgeBrand="amediateka"
                subscriptionBadgeStyle="azom"
            />
        )

// With age badge
(
            <PosterApp
                imageSrc="/asset-manager/ivi/ios/files/posters/the_green_mile_1999.jpg"
                alt="Зелёная миля"
                ageBadgeValue="18+"
            />
        )

// All badges
(
            <PosterApp
                imageSrc="/asset-manager/ivi/ios/files/posters/your_name_2016.jpg"
                alt="Твоё имя"
                textBadgeText="Новинка"
                textBadgeVariant="madrid"
                subscriptionBadgeBrand="ivi"
                ageBadgeValue="18+"
            />
        )

// Top-10 rank
(
            <PosterApp
                imageSrc="/asset-manager/ivi/ios/files/posters/interstellar_2014.jpg"
                alt="Интерстеллар"
                rank={1}
                width={259}
            />
        )

// Square · audio
<PosterApp imageSrc="" alt="Аудиокнига" format="square" width={163} />

// Disabled
(
            <PosterApp
                imageSrc="/asset-manager/ivi/ios/files/posters/interstellar_2014.jpg"
                alt="Интерстеллар"
                enabled={false}
                onClick={() => {}}
            />
        )
```

## Props

```ts
type SubscriptionStyle = 'brand' | 'white' | 'dark' | 'transparent' | 'linus' | 'azom' | 'gwyn' | 'danika';

type SubscriptionBrand = 'ivi' | 'amediateka' | 'paramount' | 'start' | 'currency_ruble' | 'tv' | 'pull' | 'reposition_ivi' | 'kinopoisk' | 'yandexPlus';

type AgeValue = '0+' | '6+' | '12+' | '16+' | '18+';

type PosterAppShape = 'poster' | 'square' | 'ranked';

type PosterAppProps = {
    format?: 'poster' | 'square';
    rank?: Range<1, 10>;
    rankImageSrc?: ImagePath;
    loading?: 'eager' | 'lazy';
    imageSrc: ImagePath;
    alt?: Text;
    width?: number;
    showTextBadge?: boolean;
    textBadgeText?: Text;
    textBadgeVariant?: TextBadgeVariant;
    showSubscriptionBadge?: boolean;
    subscriptionBadgeStyle?: SubscriptionStyle;
    subscriptionBadgeBrand?: SubscriptionBrand;
    showAgeBadge?: boolean;
    ageBadgeValue?: AgeValue;
    className?: Text;
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
};
```
