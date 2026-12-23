Part, not a section. A small square brand badge for a subscription service; not a text pill and not the subscription card.
Size and surface can change; it is still a badge. Do not confuse it with TextBadge or with SubscriptionCard.
Styles: brand, white, dark, transparent. Older codenames still work: linus = brand, azom = white, gwyn = dark, danika = transparent.
Sizes (pixels): 48, 40, 32, 28, 22, 18. Older codenames still work: azom = 48, alors = 40, okita = 32, rasro = 28, shutu = 22, zellu = 18.
Copy one of these:
- ivi · brand — <SubscriptionBadge brand="ivi" style="brand" />.
- Amediateka · white — <SubscriptionBadge brand="amediateka" style="white" size="32" />.
- Kinopoisk · no surface — <SubscriptionBadge brand="kinopoisk" style="transparent" size="40" />.
- Ruble · dark — <SubscriptionBadge brand="currency_ruble" style="dark" size="28" />.
- Yandex Plus · small — <SubscriptionBadge brand="yandexPlus" style="transparent" size="18" />.
- Full-colour artwork — <SubscriptionBadge brand="start" imageSrc="/asset-manager/ivi/ios/files/images/start-full-color.svg.svg" size="32" />.

## Use

`window.Ivi.SubscriptionBadge`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// ivi · linus
<SubscriptionBadge brand="ivi" style="linus" />

// Amediateka · white
<SubscriptionBadge brand="amediateka" style="azom" size="okita" />

// Kinopoisk · no surface
<SubscriptionBadge brand="kinopoisk" style="danika" size="alors" />

// Ruble · gwyn
<SubscriptionBadge brand="currency_ruble" style="gwyn" size="rasro" />

// Yandex Plus · small
<SubscriptionBadge brand="yandexPlus" style="danika" size="zellu" />

// Full-colour artwork
(
            <SubscriptionBadge
                brand="start"
                imageSrc="/asset-manager/ivi/ios/files/images/start-full-color.svg.svg"
                size="okita"
            />
        )
```

## Props

```ts
type BadgeStyleCodename = 'linus' | 'azom' | 'gwyn' | 'danika';

type BadgeSizeCodename = 'azom' | 'alors' | 'okita' | 'rasro' | 'shutu' | 'zellu';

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

type SubscriptionBadgeProps = {
    imageSrc?: ImagePath;
    imageAlt?: Text;
    style?: BadgeStyle;
    size?: BadgeSize;
    brand?: BadgeBrand;
    className?: Text;
};

type BadgeStyleName = keyof typeof BADGE_STYLE_CODENAME;

type BadgeStyle = BadgeStyleName | BadgeStyleCodename;

type BadgeSizeName = keyof typeof BADGE_SIZE_CODENAME;

type BadgeSize = BadgeSizeName | BadgeSizeCodename;
```
