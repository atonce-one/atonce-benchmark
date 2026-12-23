Part, not a section. The heading row of a shelf: title, optional subtitle, thumbnail, badge and arrow; not the shelf itself.
Shelves use this row as their title. Do not pick the heading instead of the shelf, and do not use it as a person hero.
Sizes (text style), besides page, pageLarge, section and group: subtitle-medium, title-bold-large, body-large-medium, title-bold, subtitle-bold, title-medium, body-large-medium-relaxed, title-medium-relaxed, title-bold-wrap, subtitle-bold-wrap. Older codenames still work: elkas = subtitle-medium, zylros = title-bold-large, barros = body-large-medium, barxiron = title-bold, sylnan = subtitle-bold, sarben = title-medium, elsys = body-large-medium-relaxed, prinys = title-medium-relaxed, ferko = title-bold-wrap, ferkoSmall = subtitle-bold-wrap.
Compositions: plain, subheader, subheader-white, overline, thumbnail, thumbnail-caption, thumbnail-overline, top-badge. Older codenames still work: tebhat = plain, chep = subheader, chepWhite = subheader-white, nigbo = overline, ullaz = thumbnail, zel = thumbnail-caption, apken = thumbnail-overline, vaal = top-badge.
Copy one of these:
- Row heading · subtitle-medium — <BlockHeader header="Продолжить просмотр" />.
- With arrow — <BlockHeader header="Новинки подписки" arrowMode="insideTitle" />.
- Group label — <BlockHeader header="Настройки и поддержка" size="group" />.
- Section with subheader — <BlockHeader header="Родительский контроль" size="section" composition="subheader" subheader="Пин-код защищает от переключения во взрослые аккаунты и от случайных покупок" />.
- Page title — <BlockHeader header="Поиск стал умнее" size="page" />.
- Thumbnail · thumbnail-caption — <BlockHeader header="Пророк" title="История Александра Пушкина" composition="thumbnail-caption" thumbnail="/asset-manager/ivi/ios/files/images/avatar-preview.png" arrowMode="outsideTitle" />.
- Favourite · title-medium — <BlockHeader header="Избранное" size="title-medium" favoriteIcon arrowMode="insideTitle" />.
- Dropdown row — <BlockHeader header="Годы" size="body-large-medium-relaxed" arrowMode="outsideTitle" arrowDirection="down" fullWidth />.

## Use

`window.Ivi.BlockHeader`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Row heading · elkas
<BlockHeader header="Продолжить просмотр" />

// With arrow
<BlockHeader header="Новинки подписки" arrowMode="insideTitle" />

// Group label
<BlockHeader header="Настройки и поддержка" size="group" />

// Section with subheader
(
            <BlockHeader
                header="Родительский контроль"
                size="section"
                composition="chep"
                subheader="Пин-код защищает от переключения во взрослые аккаунты и от случайных покупок"
            />
        )

// Page title
<BlockHeader header="Поиск стал умнее" size="page" />

// Thumbnail · zel
(
            <BlockHeader
                header="Пророк"
                title="История Александра Пушкина"
                composition="zel"
                thumbnail="/asset-manager/ivi/ios/files/images/avatar-preview.png"
                arrowMode="outsideTitle"
            />
        )

// Favourite · sarben
<BlockHeader header="Избранное" size="sarben" favoriteIcon arrowMode="insideTitle" />

// Dropdown row
<BlockHeader header="Годы" size="elsys" arrowMode="outsideTitle" arrowDirection="down" fullWidth />
```

## Props

```ts
type BlockHeaderSizeCodename =
    | 'elkas'
    | 'zylros'
    | 'barros'
    | 'komus'
    | 'barxiron'
    | 'sylnan'
    | 'sarben'
    | 'sarbenSmall'
    | 'elsys'
    | 'prinys'
    | 'ferko'
    | 'ferkoSmall'
    | 'page'
    | 'pageLarge'
    | 'section'
    | 'group';

type BlockHeaderCompositionCodename = 'tebhat' | 'chep' | 'chepWhite' | 'nigbo' | 'ullaz' | 'zel' | 'apken' | 'vaal';

type BlockHeaderArrowMode = 'none' | 'outsideTitle' | 'insideTitle';

type BlockHeaderArrowDirection = 'right' | 'down';

type BlockHeaderProps = {
    header: Text;
    subheader?: Multiline;
    title?: Text;
    size?: BlockHeaderSize;
    composition?: BlockHeaderComposition;
    arrowMode?: BlockHeaderArrowMode;
    arrowDirection?: BlockHeaderArrowDirection;
    fullWidth?: boolean;
    thumbnail?: ImagePath;
    topBadge?: ImagePath;
    favoriteIcon?: boolean;
    className?: Text;
    onClick?: () => void;
};

type BlockHeaderSlots = {
    header: string;
    headerH1: string;
    subheader: string;
    subheaderWhite: string;
    title: string;
    arrow: string;
    thumbnail: string;
    topBadge: string;
};

type BlockHeaderSizeName = keyof typeof BLOCK_HEADER_SIZE_CODENAME;

type BlockHeaderSize = BlockHeaderSizeName | BlockHeaderSizeCodename;

type BlockHeaderCompositionName = keyof typeof BLOCK_HEADER_COMPOSITION_CODENAME;

type BlockHeaderComposition = BlockHeaderCompositionName | BlockHeaderCompositionCodename;
```
