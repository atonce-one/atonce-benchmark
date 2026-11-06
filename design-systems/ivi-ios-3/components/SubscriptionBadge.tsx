import { cssUrl, runtimeVars } from './internal/runtime';
import type { ComponentVariants, ImagePath, PropMeta, Text } from './types';

type BadgeStyle = 'linus' | 'azom' | 'gwyn' | 'danika';
type BadgeSize = 'azom' | 'alors' | 'okita' | 'rasro' | 'shutu' | 'zellu';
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

const SIZE_CLASS: Record<BadgeSize, string> = {
    azom: 'size-12',
    alors: 'size-10',
    okita: 'size-8',
    rasro: 'size-7',
    shutu: 'size-subscription-badge-shutu',
    zellu: 'size-subscription-badge-zellu',
};

const STYLE_CLASS: Record<BadgeStyle, string> = {
    linus: 'rounded-subscription-badge bg-subscription-badge-linus-bg text-icon-base-primary',
    azom: 'rounded-subscription-badge bg-subscription-badge-azom-bg text-text-inverse-primary',
    gwyn: 'rounded-subscription-badge bg-subscription-badge-gwyn-bg text-icon-base-primary',
    danika: 'rounded-none bg-transparent text-icon-base-primary',
};

// Artwork shown without any badge surface; the monochrome ink keeps the style colour.
const BARE_CLASS: Record<BadgeStyle, string> = {
    linus: 'rounded-none bg-transparent text-icon-base-primary',
    azom: 'rounded-none bg-transparent text-text-inverse-primary',
    gwyn: 'rounded-none bg-transparent text-icon-base-primary',
    danika: 'rounded-none bg-transparent text-icon-base-primary',
};

const PREVIEW_BRANDS: BadgeBrand[] = ['ivi', 'amediateka', 'paramount', 'start', 'currency_ruble', 'tv', 'pull', 'reposition_ivi', 'kinopoisk', 'yandexPlus'];
const PREVIEW_SIZES: BadgeSize[] = ['azom', 'alors', 'okita', 'rasro', 'shutu', 'zellu'];

/**
 * Part, not a section. A small square brand badge for a subscription service; not a text pill and not the subscription card.
 * Size and surface can change; it is still a badge. Do not confuse it with TextBadge or with SubscriptionCard.
 * Copy one of these:
 * - ivi · linus — <SubscriptionBadge brand="ivi" style="linus" />.
 * - Amediateka · white — <SubscriptionBadge brand="amediateka" style="azom" size="okita" />.
 * - Kinopoisk · no surface — <SubscriptionBadge brand="kinopoisk" style="danika" size="alors" />.
 * - Ruble · gwyn — <SubscriptionBadge brand="currency_ruble" style="gwyn" size="rasro" />.
 * - Yandex Plus · small — <SubscriptionBadge brand="yandexPlus" style="danika" size="zellu" />.
 * - Full-colour artwork — <SubscriptionBadge brand="start" imageSrc size="okita" />.
 * @labels ivi, component
 */
const SubscriptionBadge = ({ style = 'linus', size = 'azom', brand = 'ivi', className = '', imageSrc, imageAlt }: SubscriptionBadgeProps) => {
    const renderSvg = (src: string, alt: string, boxClass: string, monochrome = false) => {
        if (monochrome || (style === 'azom' && brand !== 'yandexPlus' && brand !== 'reposition_ivi')) {
            return (
                <span
                    role={alt ? 'img' : undefined}
                    aria-label={alt || undefined}
                    aria-hidden={alt ? undefined : true}
                    className={[boxClass, 'block bg-current mask-runtime-image mask-alpha'].join(' ')}
                    style={runtimeVars({ image: cssUrl(src) })}
                />
            );
        }
        return <img src={src} alt={alt} className={boxClass} />;
    };

    const renderBrandContent = () => {
        switch (brand) {
            case 'ivi':
                return renderSvg('/asset-manager/ivi/ios/files/images/subscription/ivi-white.svg', 'ivi', 'block object-contain h-1/2 w-subscription-badge-ivi-w', false);
            case 'amediateka':
                return renderSvg('/asset-manager/ivi/ios/files/images/subscription/amediateka.svg', 'amediateka', 'block object-contain h-3/5 w-subscription-badge-amediateka-w', true);
            case 'paramount':
                return renderSvg('/asset-manager/ivi/ios/files/images/subscription/paramount.svg', 'paramount', 'block object-contain h-subscription-badge-paramount-h w-subscription-badge-paramount-w', true);
            case 'start':
                return renderSvg('/asset-manager/ivi/ios/files/images/subscription/start.svg', 'start', 'block object-contain h-subscription-badge-start-h w-3/4', true);
            case 'currency_ruble':
                return renderSvg('/asset-manager/ivi/ios/files/images/subscription/ruble.svg', 'ruble', 'block object-contain h-subscription-badge-ruble-h w-subscription-badge-ruble-w', true);
            case 'tv':
                return renderSvg('/asset-manager/ivi/ios/files/images/subscription/tv.svg', 'tv', 'block object-contain h-subscription-badge-tv-h w-subscription-badge-tv-w', true);
            case 'pull':
                return (
                    <div className="absolute inset-0 flex items-center justify-center">
                        {renderSvg(
                            '/asset-manager/ivi/ios/files/images/subscription/pull-icon.svg',
                            'pull',
                            'absolute top-subscription-badge-pull-inset left-subscription-badge-pull-inset h-subscription-badge-pull-h w-subscription-badge-pull-w object-contain',
                            true,
                        )}
                        {renderSvg(
                            '/asset-manager/ivi/ios/files/images/subscription/pull-dot.svg',
                            '',
                            'absolute bottom-subscription-badge-pull-inset left-1/2 size-1/8 -translate-x-1/2',
                            true,
                        )}
                    </div>
                );
            case 'reposition_ivi':
                return renderSvg('/asset-manager/ivi/ios/files/images/subscription/reposition-ivi.svg', 'ivi', 'size-full object-contain', false);
            case 'kinopoisk':
                return (
                    <div className="absolute inset-0 overflow-hidden">
                        {style !== 'azom' && (
                            <img
                                src="/asset-manager/ivi/ios/files/images/subscription/kinopoisk-bg.svg"
                                alt=""
                                className="absolute inset-0 size-full object-cover"
                            />
                        )}
                        {renderSvg(
                            '/asset-manager/ivi/ios/files/images/subscription/kinopoisk-icon.svg',
                            'kinopoisk',
                            'absolute top-subscription-badge-kinopoisk-top left-subscription-badge-kinopoisk-left size-subscription-badge-kinopoisk-icon object-contain',
                            false,
                        )}
                    </div>
                );
            case 'yandexPlus':
                return renderSvg('/asset-manager/ivi/ios/files/images/subscription/yandexplus.svg', 'yandex plus', 'size-full object-cover', false);
            default:
                return null;
        }
    };

    const bare = Boolean(imageSrc) || brand === 'yandexPlus' || brand === 'reposition_ivi';

    return (
        <div
            className={[
                'relative flex shrink-0 items-center justify-center overflow-hidden',
                SIZE_CLASS[size],
                bare ? BARE_CLASS[style] : STYLE_CLASS[style],
                className,
            ].join(' ')}
        >
            {imageSrc ? <img className="size-full object-contain" src={imageSrc} alt={imageAlt ?? brand} /> : renderBrandContent()}
        </div>
    );
};

export const subscriptionBadgeMeta = {
    className: { hidden: true },
    imageSrc: { hideable: true },
    imageAlt: { hideable: true },
} satisfies PropMeta<SubscriptionBadgeProps>;

export const subscriptionBadgeVariants = [
    { name: 'ivi · linus', element: <SubscriptionBadge brand="ivi" style="linus" /> },
    { name: 'Amediateka · white', element: <SubscriptionBadge brand="amediateka" style="azom" size="okita" /> },
    { name: 'Kinopoisk · no surface', element: <SubscriptionBadge brand="kinopoisk" style="danika" size="alors" /> },
    { name: 'Ruble · gwyn', element: <SubscriptionBadge brand="currency_ruble" style="gwyn" size="rasro" /> },
    { name: 'Yandex Plus · small', element: <SubscriptionBadge brand="yandexPlus" style="danika" size="zellu" /> },
    {
        name: 'Full-colour artwork',
        element: (
            <SubscriptionBadge
                brand="start"
                imageSrc="/asset-manager/ivi/ios/files/images/start-full-color.svg.svg"
                size="okita"
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-weak-plate p-6">
        <div className="flex flex-col gap-3">
            <span className="font-sans text-callout leading-normal font-medium text-text-base-tertiary">
                Точное полноцветное изображение · без заливки и тонирования
            </span>
            <div className="flex flex-wrap items-center gap-2">
                <SubscriptionBadge brand="start" imageSrc="/asset-manager/ivi/ios/files/images/start-full-color.svg.svg" size="okita" />
                <SubscriptionBadge brand="amediateka" imageSrc="/asset-manager/ivi/ios/files/images/amediateka-full-color.svg.svg" size="okita" />
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="font-sans text-callout leading-normal font-medium text-text-base-tertiary">Styles</span>
            <div className="flex flex-wrap items-center gap-2">
                <SubscriptionBadge brand="ivi" style="linus" size="azom" />
                <SubscriptionBadge brand="ivi" style="azom" size="azom" />
                <SubscriptionBadge brand="ivi" style="gwyn" size="azom" />
                <SubscriptionBadge brand="ivi" style="danika" size="azom" />
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="font-sans text-callout leading-normal font-medium text-text-base-tertiary">Sizes</span>
            <div className="flex flex-wrap items-center gap-2">
                {PREVIEW_SIZES.map((badgeSize) => (
                    <SubscriptionBadge key={badgeSize} brand="ivi" style="linus" size={badgeSize} />
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="font-sans text-callout leading-normal font-medium text-text-base-tertiary">Brands</span>
            <div className="flex flex-wrap items-center gap-2">
                {PREVIEW_BRANDS.map((badgeBrand) => (
                    <SubscriptionBadge key={badgeBrand} brand={badgeBrand} style="linus" size="okita" />
                ))}
            </div>
        </div>
    </div>
);

export { SubscriptionBadge };
export { Preview as SubscriptionBadgePreview };
