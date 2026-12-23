Part, not a section. One fixed-size promo or navigation tile, in a basic, promo or compact layout; not a wide poster and not a full promo card.
Sits in a profile column or a grid. Do not confuse it with a wide poster row or with PromoCard.
Sizes: basic-small, basic-large, promo-small, promo-large, compact. Older codenames still work: elnasa = basic-small, phine = basic-large, grysho = promo-small, zati = promo-large, amlofe = compact.
Copy one of these:
- Basic — <BrickTile size="basic-small" />.
- Basic · tall — <BrickTile size="basic-large" />.
- Promo · icon — <BrickTile size="promo-small" hasIcon />.
- Promo · subscriptions — <BrickTile size="promo-large" header="Подписки" subheader="Все сервисы в одном месте" subscriptionBadges={[{brand: 'ivi'}, {brand: 'amediateka'}]} />.
- Promo · badge — <BrickTile size="promo-large" />.
- Compact — <BrickTile size="compact" hasIcon />.
- Unavailable — <BrickTile size="basic-small" availability="unavailable" />.

## Use

`window.Ivi.BrickTile`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Basic
<BrickTile size="elnasa" header="4K Ultra HD" subheader="Лучшее качество" caption="От" captionNote="299 ₽" />

// Basic · tall
<BrickTile size="phine" header="Новинки недели" subheader="Свежие релизы" caption="12" captionNote="фильмов" />

// Promo · icon
<BrickTile size="grysho" header="Подписка Иви" subheader="Всё кино в одном месте" hasIcon />

// Promo · subscriptions
(
            <BrickTile
                size="zati"
                header="Подписки"
                subheader="Все сервисы в одном месте"
                subscriptionBadges={[{ brand: 'ivi' }, { brand: 'amediateka' }]}
            />
        )

// Promo · badge
<BrickTile size="zati" header="Горячее предложение" subheader="Только до конца недели" textBadge="−50%" />

// Compact
<BrickTile size="amlofe" header="Быстрый доступ к списку «Смотреть позже»" hasIcon />

// Unavailable
<BrickTile size="elnasa" header="Нет в наличии" subheader="Недоступно" availability="unavailable" />
```

## Props

```ts
type BrickTileSizeCodename = 'elnasa' | 'phine' | 'grysho' | 'zati' | 'amlofe';

type BrickTileAvailability = 'available' | 'unavailable';

type BrickTileBasicSize = 'elnasa' | 'phine';

type BrickTilePromoSize = 'grysho' | 'zati';

type BrickTileProps = {
    size?: BrickTileSize;
    availability?: BrickTileAvailability;
    header?: Text;
    subheader?: Multiline;
    caption?: Multiline;
    captionNote?: Text;
    hasIcon?: boolean;
    iconSrc?: ImagePath;
    subscriptionBadges?: Array<{
        style?: 'brand' | 'white' | 'dark' | 'transparent' | 'linus' | 'azom' | 'gwyn' | 'danika';
        brand?: 'ivi' | 'amediateka' | 'paramount' | 'start' | 'currency_ruble' | 'tv' | 'pull' | 'reposition_ivi' | 'kinopoisk' | 'yandexPlus';
    }>;
    textBadge?: Text;
    backgroundImage?: ImagePath;
    className?: Text;
    onClick?: () => void;
    ariaLabel?: Text;
};

type BrickTileSizeName = keyof typeof BRICK_TILE_SIZE_CODENAME;

type BrickTileSize = BrickTileSizeName | BrickTileSizeCodename;
```
