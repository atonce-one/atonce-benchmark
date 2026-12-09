import { useState } from 'react';
import type { ReactNode } from 'react';
import { SubscriptionBadge } from './SubscriptionBadge';
import { TextBadge } from './TextBadge';
import { useButtonInteraction } from './internal/use-button-interaction';
import type { ComponentVariants, ImagePath, Multiline, PropMeta, Text } from './types';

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

const SIZE_CLASS: Record<BrickTileSizeCodename, string> = {
    elnasa: 'h-brick-tile-elnasa-h w-brick-tile',
    phine: 'h-brick-tile-phine-h w-brick-tile',
    grysho: 'h-brick-tile-grysho-h w-brick-tile',
    zati: 'h-brick-tile-zati-h w-brick-tile',
    amlofe: 'flex h-brick-tile-amlofe-h w-brick-tile-amlofe flex-col items-start justify-center gap-2 bg-surface-base-plate p-4',
};

const BASIC_HEADER_CLASS: Record<BrickTileBasicSize, string> = {
    elnasa: 'text-subtitle',
    phine: 'text-title-s',
};

const BASIC_SUBHEADER_CLASS: Record<BrickTileBasicSize, string> = {
    elnasa: 'text-caption',
    phine: 'text-body',
};

const PROMO_INSET_CLASS: Record<BrickTilePromoSize, string> = {
    grysho: 'top-3 left-3',
    zati: 'top-4 left-4',
};

const PROMO_CONTENT_CLASS: Record<BrickTilePromoSize, string> = {
    grysho: 'inset-x-3 bottom-3',
    zati: 'inset-x-4 bottom-4',
};

const PROMO_HEADER_CLASS: Record<BrickTilePromoSize, string> = {
    grysho: 'text-body-l',
    zati: 'text-subtitle',
};

const PROMO_SUBHEADER_CLASS: Record<BrickTilePromoSize, string> = {
    grysho: 'text-caption',
    zati: 'text-body',
};

// Scale feedback only when the tile acts as a button.
const PRESS_CLASS = {
    static: '',
    interactive: 'hover:scale-102 active:scale-98 aria-disabled:scale-100',
};

const PLATE = 'absolute inset-0 rounded-lg bg-surface-base-plate';

const BRICK_TILE_SIZE_CODENAME = {
    'basic-small': 'elnasa',
    'basic-large': 'phine',
    'promo-small': 'grysho',
    'promo-large': 'zati',
    compact: 'amlofe',
} as const satisfies Record<string, BrickTileSizeCodename>;

type BrickTileSizeName = keyof typeof BRICK_TILE_SIZE_CODENAME;
type BrickTileSize = BrickTileSizeName | BrickTileSizeCodename;

const toBrickTileSizeCodename = (value: BrickTileSize): BrickTileSizeCodename =>
    value in BRICK_TILE_SIZE_CODENAME ? BRICK_TILE_SIZE_CODENAME[value as BrickTileSizeName] : (value as BrickTileSizeCodename);

/**
 * Part, not a section. One fixed-size promo or navigation tile, in a basic, promo or compact layout; not a wide poster and not a full promo card.
 * Sits in a profile column or a grid. Do not confuse it with a wide poster row or with PromoCard.
 * Sizes: basic-small, basic-large, promo-small, promo-large, compact. Older codenames still work: elnasa = basic-small, phine = basic-large, grysho = promo-small, zati = promo-large, amlofe = compact.
 * Copy one of these:
 * - Basic — <BrickTile size="basic-small" />.
 * - Basic · tall — <BrickTile size="basic-large" />.
 * - Promo · icon — <BrickTile size="promo-small" hasIcon />.
 * - Promo · subscriptions — <BrickTile size="promo-large" header="Подписки" subheader="Все сервисы в одном месте" subscriptionBadges={[{brand: 'ivi'}, {brand: 'amediateka'}]} />.
 * - Promo · badge — <BrickTile size="promo-large" />.
 * - Compact — <BrickTile size="compact" hasIcon />.
 * - Unavailable — <BrickTile size="basic-small" availability="unavailable" />.
 * @labels ivi, component
 */
const BrickTile = ({
    size: sizeProp = 'basic-small',
    availability = 'available',
    header,
    subheader,
    caption,
    captionNote,
    hasIcon = false,
    iconSrc = '/asset-manager/ivi/ios/files/images/quality-4k.svg',
    subscriptionBadges,
    textBadge,
    backgroundImage,
    className = '',
    onClick,
    ariaLabel,
}: BrickTileProps) => {
    const size = toBrickTileSizeCodename(sizeProp);
    const isCompactSize = size === 'amlofe';
    const isBasicSize = size === 'elnasa' || size === 'phine';
    const isUnavailable = availability === 'unavailable';
    const hasSubscriptionBadges = subscriptionBadges && subscriptionBadges.length > 0;
    const hasTextBadge = !!textBadge;

    const interaction = useButtonInteraction({
        onClick,
        disabled: isUnavailable,
        ariaLabel: ariaLabel ?? header ?? 'Открыть карточку',
    });

    const tileClasses = [
        'relative shrink-0 overflow-hidden rounded-lg font-sans transition-transform duration-200 motion-reduce:transition-none',
        SIZE_CLASS[size],
        PRESS_CLASS[onClick ? 'interactive' : 'static'],
        isUnavailable ? 'opacity-48' : '',
        className,
        interaction.className,
    ]
        .filter(Boolean)
        .join(' ');

    if (isCompactSize) {
        return (
            <div {...interaction} className={tileClasses}>
                {hasIcon && <img src="/asset-manager/ivi/ios/files/images/bricktile-flash.svg" alt="" className="size-4 shrink-0" />}
                <p className="m-0 line-clamp-3 w-full text-body-relaxed font-regular text-text-base-primary-strong">{header}</p>
            </div>
        );
    }

    if (isBasicSize) {
        return (
            <div {...interaction} className={tileClasses}>
                <div className={PLATE} />
                <p
                    className={`absolute inset-x-4 top-3 m-0 font-bold whitespace-pre-wrap text-text-base-primary ${BASIC_HEADER_CLASS[size]}`}
                >
                    {header || 'Header'}
                </p>
                {subheader && (
                    <p
                        className={`absolute inset-x-4 top-10 m-0 font-regular whitespace-pre-wrap text-text-base-tertiary ${BASIC_SUBHEADER_CLASS[size]}`}
                    >
                        {subheader}
                    </p>
                )}
                <div className="absolute bottom-3 left-4 flex items-baseline gap-1 overflow-hidden">
                    {caption && <span className="text-body font-medium text-text-base-primary">{caption}</span>}
                    {captionNote && <span className="text-caption font-regular text-text-base-tertiary">{captionNote}</span>}
                </div>
            </div>
        );
    }

    return (
        <div {...interaction} className={tileClasses}>
            <div className={PLATE} />

            {backgroundImage && (
                <div className="pointer-events-none absolute top-0 right-0 size-full overflow-hidden">
                    <img src={backgroundImage} alt="" className="absolute top-0 right-0 h-full w-auto max-w-none" width={640} height={320} />
                </div>
            )}

            {hasIcon && (
                <div className={`absolute size-8 ${PROMO_INSET_CLASS[size]}`}>
                    <img src={iconSrc} alt="" className="size-full opacity-56" />
                </div>
            )}

            {hasSubscriptionBadges && (
                <div className={`absolute flex gap-1 ${PROMO_INSET_CLASS[size]}`}>
                    {subscriptionBadges.map((badge, index) => (
                        <SubscriptionBadge key={index} style={badge.style || 'brand'} size="28" brand={badge.brand || 'ivi'} />
                    ))}
                </div>
            )}

            {hasTextBadge && (
                <div className={`absolute ${PROMO_INSET_CLASS[size]}`}>
                    <TextBadge variant="madrid" size="medium" hasShadow>
                        {textBadge}
                    </TextBadge>
                </div>
            )}

            <div className={`absolute flex flex-col gap-1 ${PROMO_CONTENT_CLASS[size]}`}>
                {header && (
                    <p className={`m-0 font-medium whitespace-pre-wrap text-text-base-primary ${PROMO_HEADER_CLASS[size]}`}>{header}</p>
                )}
                {subheader && (
                    <p className={`m-0 font-regular whitespace-pre-wrap text-text-base-tertiary ${PROMO_SUBHEADER_CLASS[size]}`}>
                        {subheader}
                    </p>
                )}
            </div>
        </div>
    );
};

export const brickTileMeta = {
    size: { label: 'Layout' },
    availability: { label: 'Availability' },
    className: { hidden: true },
    onClick: { hidden: true },
    ariaLabel: { hidden: true },
    hasIcon: { hidden: true },
    subheader: { hideable: true },
    caption: { hideable: true },
    captionNote: { hideable: true },
    iconSrc: { hideable: true, label: 'Icon' },
    textBadge: { hideable: true },
    backgroundImage: { hideable: true },
    subscriptionBadges: { hideable: true },
} satisfies PropMeta<BrickTileProps>;

export const brickTileVariants = [
    { name: 'Basic', element: <BrickTile size="elnasa" header="4K Ultra HD" subheader="Лучшее качество" caption="От" captionNote="299 ₽" /> },
    { name: 'Basic · tall', element: <BrickTile size="phine" header="Новинки недели" subheader="Свежие релизы" caption="12" captionNote="фильмов" /> },
    { name: 'Promo · icon', element: <BrickTile size="grysho" header="Подписка Иви" subheader="Всё кино в одном месте" hasIcon /> },
    {
        name: 'Promo · subscriptions',
        element: (
            <BrickTile
                size="zati"
                header="Подписки"
                subheader="Все сервисы в одном месте"
                subscriptionBadges={[{ brand: 'ivi' }, { brand: 'amediateka' }]}
            />
        ),
    },
    { name: 'Promo · badge', element: <BrickTile size="zati" header="Горячее предложение" subheader="Только до конца недели" textBadge="−50%" /> },
    { name: 'Compact', element: <BrickTile size="amlofe" header="Быстрый доступ к списку «Смотреть позже»" hasIcon /> },
    {
        name: 'Unavailable',
        element: <BrickTile size="elnasa" header="Нет в наличии" subheader="Недоступно" availability="unavailable" />,
    },
] satisfies ComponentVariants;

const PreviewSection = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="text-callout font-medium text-text-base-tertiary">{title}</span>
        <div className="flex flex-wrap items-start gap-4">{children}</div>
    </div>
);

const Preview = () => {
    const [message, setMessage] = useState('Выберите карточку мышью или клавиатурой');
    return (
        <div className="flex flex-col gap-8 bg-surface-base-page p-6 font-sans">
            <PreviewSection title="Basic — elnasa / phine">
                <BrickTile size="elnasa" header="4K Ultra HD" subheader="Best quality" caption="From" captionNote="₽299" />
                <BrickTile size="phine" header="New this week" subheader="Fresh releases" caption="12" captionNote="titles" />
            </PreviewSection>
            <PreviewSection title="Promo — grysho / zati">
                <BrickTile size="grysho" header="Premium" subheader="Unlock everything" hasIcon />
                <BrickTile size="zati" header="Subscriptions" subheader="All in one place" subscriptionBadges={[{ brand: 'ivi' }, { brand: 'amediateka' }]} />
                <BrickTile size="zati" header="Hot deal" subheader="Limited offer" textBadge="-50%" />
            </PreviewSection>
            <PreviewSection title="Compact — amlofe">
                <BrickTile size="amlofe" header="Fast access to your watchlist" hasIcon />
                <BrickTile size="amlofe" header="No icon variant" />
            </PreviewSection>
            <PreviewSection title="Unavailable">
                <BrickTile size="elnasa" header="Sold out" subheader="Not available" availability="unavailable" />
            </PreviewSection>
            <div className="flex flex-col gap-3">
                <span className="text-callout text-text-base-tertiary">Interaction · active / disabled</span>
                <div className="flex flex-wrap gap-4">
                    <BrickTile size="amlofe" header="Открыть карточку" onClick={() => setMessage('Карточка выбрана')} />
                    <BrickTile
                        size="amlofe"
                        header="Открыть карточку"
                        availability="unavailable"
                        onClick={() => setMessage('Недоступное действие')}
                    />
                </div>
                <span role="status" className="text-caption text-text-base-secondary">
                    {message}
                </span>
            </div>
        </div>
    );
};

export { BrickTile };
export { Preview as BrickTilePreview };
