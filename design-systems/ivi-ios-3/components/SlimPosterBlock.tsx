import type { ReactNode } from 'react';
import type { GenreName } from './GenreIcon';
import { PosterApp } from './PosterApp';
import { SubscriptionBadge } from './SubscriptionBadge';
import { TextBadge } from './TextBadge';
import type { TextBadgeVariant } from './TextBadge';
import { useButtonInteraction } from './internal/use-button-interaction';
import type { ComponentVariants, ImagePath, PropMeta, Text } from './types';

type SlimPosterBlockType =
    | 'poster'
    | 'posterAlt'
    | 'teaserPoster'
    | 'collection'
    | 'miniPromo'
    | 'plate'
    | 'horizontalPosterAlt'
    | 'seriesAlt'
    | 'audio';
type SubtitleVariant = 'default' | 'paid' | 'subscription' | 'collection';
type HasIconType = 'none' | 'genre' | 'person' | 'collection' | 'horizontalPoster';
type SubscriptionBadgeType = 'ivi' | 'currency_ruble';
type CardType = Exclude<SlimPosterBlockType, 'audio'>;
type PosterType = 'poster' | 'posterAlt' | 'teaserPoster';

type SlimPosterBlockProps = {
    collectionLayout?: 'horizontal' | 'stacked';
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
    loading?: 'eager' | 'lazy';
    type?: SlimPosterBlockType;
    posterImage?: ImagePath;
    title?: Text;
    subtitle?: Text;
    textBadge?: Text;
    textBadgeVariant?: TextBadgeVariant;
    auxTextBadge?: Text;
    auxTextBadgeVariant?: TextBadgeVariant;
    subtitleVariant?: SubtitleVariant;
    subscriptionBadge?: SubscriptionBadgeType;
    hasIcon?: HasIconType;
    genre?: GenreName;
    iconSrc?: ImagePath;
    lockedOverlay?: boolean;
    dislikeOverlay?: boolean;
    stub?: boolean;
    plateContent?: 'posters' | 'icon';
    plateImages?: ImagePath[];
    episodeNumber?: Text;
    duration?: Text;
    scalable?: boolean;
    className?: Text;
};

const CONTAINER_WIDTH_CLASS: Record<CardType, string> = {
    poster: 'w-poster-slim',
    posterAlt: 'w-poster-slim',
    teaserPoster: 'w-poster-slim',
    collection: 'w-poster-collection',
    miniPromo: 'w-poster-mini-promo',
    plate: 'w-poster-plate',
    horizontalPosterAlt: 'w-poster-horizontal',
    seriesAlt: 'w-poster-slim',
};

const POSTER_WRAPPER_CLASS: Record<PosterType, string> = {
    poster: 'w-poster-slim h-poster-slim-h rounded-lg',
    posterAlt: 'w-poster-slim h-poster-slim-h rounded-poster-alt',
    teaserPoster: 'w-poster-slim h-poster-teaser-h rounded-lg',
};

const POSTER_RADIUS_CLASS: Record<PosterType, string> = {
    poster: 'rounded-lg',
    posterAlt: 'rounded-poster-alt',
    teaserPoster: 'rounded-lg',
};

const POSTER_TOP_BADGE_CLASS: Record<PosterType, string> = {
    poster: 'top-1',
    posterAlt: 'top-0',
    teaserPoster: 'top-1',
};

const SUBTITLE_CLASS: Record<SubtitleVariant, string> = {
    default: 'text-text-base-tertiary',
    paid: 'text-badge-alexandria',
    subscription: 'text-badge-madrid',
    collection: 'text-badge-york',
};

const ICON_PLATE_SRC: Record<Exclude<HasIconType, 'none' | 'horizontalPoster' | 'genre'>, string> = {
    person: '/asset-manager/ivi/ios/files/images/icons/default_person_64.svg',
    collection: '/asset-manager/ivi/ios/files/images/icons/default_collection_64.svg',
};

const STACK_CARD_CLASS = [
    'top-0 left-poster-stack-step-2 z-3 shadow-poster-stack after:pointer-events-none after:absolute after:inset-0 after:rounded-md after:border after:border-border-overlay-subtle',
    'top-poster-stack-step left-poster-stack-step z-2 backdrop-blur-poster-stack',
    'top-poster-stack-step-2 left-0 z-1',
];

const TEXT_WRAPPER = 'flex w-full min-w-0 flex-col';
const TITLE = 'truncate text-body font-medium text-text-base-primary-strong';
const SUBTITLE = 'truncate text-caption font-regular';
const AUDIO_SUBTITLE = 'text-caption font-regular text-text-base-tertiary';
const IMAGE = 'block size-full object-cover';
const OVERLAY = 'absolute inset-0 z-3 flex bg-poster-overlay';
const BADGE_SLOT = 'absolute z-2';

/**
 * Part, not a section. One poster card whose shape follows its layout (poster, top-10, audio and others); not the shelf.
 * It sits in PosterShelf. Do not pick the shelf, and do not confuse it with the person card PosterUprightBlock.
 * Copy one of these:
 * - Poster · new — <SlimPosterBlock type="poster" posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" subtitle="Бесплатно" textBadge="Новинка" />.
 * - Poster · subscription badge — <SlimPosterBlock type="posterAlt" posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" textBadge="4K" subscriptionBadge="ivi" />.
 * - Teaser — <SlimPosterBlock type="teaserPoster" posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" subtitle="Скоро" />.
 * - Episode — <SlimPosterBlock type="seriesAlt" posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg" episodeNumber="1 серия" duration="48 мин" textBadge="HD" />.
 * - Locked — <SlimPosterBlock type="poster" posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" subtitle="По подписке" subtitleVariant="subscription" lockedOverlay />.
 * - Plate · posters — <SlimPosterBlock type="plate" title="Подборка" subtitle="Постеры" plateContent="posters" plateImages={[ '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg', '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg', '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg', ]} />.
 * - Audio — <SlimPosterBlock type="audio" posterImage="" />.
 * - Loading — <SlimPosterBlock type="poster" stub />.
 * @labels ivi, component
 */
const SlimPosterBlock = ({
    loading = 'lazy',
    collectionLayout = 'horizontal',
    onClick,
    ariaLabel,
    enabled = true,
    type = 'poster',
    posterImage = '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg',
    title = '13 клиническая',
    subtitle = 'Бесплатно',
    textBadge,
    textBadgeVariant = 'brand',
    auxTextBadge,
    auxTextBadgeVariant = 'kids',
    subtitleVariant = 'default',
    subscriptionBadge,
    hasIcon = 'none',
    genre,
    iconSrc,
    lockedOverlay = false,
    dislikeOverlay = false,
    stub = false,
    plateContent = 'posters',
    plateImages,
    episodeNumber,
    duration,
    scalable = false,
    className = '',
}: SlimPosterBlockProps) => {
    const audioInteraction = useButtonInteraction({ onClick, disabled: !enabled || stub, ariaLabel: ariaLabel ?? title });

    if (type === 'audio') {
        return (
            <div
                {...audioInteraction}
                className={['w-poster-audio flex-none font-sans text-text-base-primary', className, audioInteraction.className]
                    .filter(Boolean)
                    .join(' ')}
                aria-busy={stub}
            >
                <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-surface-base-weak-plate *:size-full">
                    <PosterApp imageSrc={stub ? '' : posterImage} alt={title} format="square" width={163} loading={loading} />
                    {textBadge && (
                        <div className="absolute top-1.5 left-1.5 *:font-bold">
                            <TextBadge size="small" variant={textBadgeVariant}>
                                {textBadge}
                            </TextBadge>
                        </div>
                    )}
                </div>
                <div className="flex flex-col gap-0.5 px-2 pt-1.5">
                    <span className="truncate text-body font-regular">{title}</span>
                    {subtitle && <span className={AUDIO_SUBTITLE}>{subtitle}</span>}
                    {duration && <span className={AUDIO_SUBTITLE}>{duration}</span>}
                </div>
            </div>
        );
    }

    if (type === 'collection' && collectionLayout === 'stacked') {
        const images = (plateImages?.length ? plateImages : posterImage ? [posterImage] : []).slice(0, 3);
        return (
            <div
                {...audioInteraction}
                className={[
                    'flex w-poster-stack flex-none flex-col items-center gap-6 overflow-hidden rounded-lg bg-surface-base-plate p-5 font-sans text-text-base-primary',
                    className,
                    audioInteraction.className,
                ]
                    .filter(Boolean)
                    .join(' ')}
                aria-busy={stub}
            >
                <div className="relative isolate w-poster-stack-art max-w-full pt-3" aria-hidden="true">
                    {!stub && images[0] && (
                        <img
                            className="absolute top-1/2 left-1/2 -z-1 aspect-square w-poster-stack-card -translate-x-1/2 -translate-y-1/2 object-cover opacity-40 blur-poster-ambient"
                            src={images[0]}
                            alt=""
                            loading={loading}
                            decoding="async"
                        />
                    )}
                    <div className="relative aspect-square w-full">
                        {[2, 1, 0].map((index) => (
                            <div
                                key={index}
                                className={`absolute aspect-square w-poster-stack-card rounded-md bg-surface-base-plate ${STACK_CARD_CLASS[index]}`}
                            >
                                {!stub && images[index] && (
                                    <img
                                        className="block size-full rounded-md object-cover"
                                        src={images[index]}
                                        alt=""
                                        loading={loading}
                                        decoding="async"
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex w-full flex-col gap-0.5">
                    <span className="line-clamp-2 min-h-10 text-body font-regular">{title}</span>
                    {subtitle && <span className={AUDIO_SUBTITLE}>{subtitle}</span>}
                </div>
            </div>
        );
    }

    const posterType: PosterType = type === 'posterAlt' || type === 'teaserPoster' ? type : 'poster';
    const posterAltScalable = type === 'posterAlt' && scalable;
    const containerClasses = [
        'flex min-w-0 flex-col gap-2 pl-1 -ml-1',
        posterAltScalable ? 'w-full' : CONTAINER_WIDTH_CLASS[type],
        className,
    ]
        .filter(Boolean)
        .join(' ');
    const subtitleClasses = `${SUBTITLE} ${SUBTITLE_CLASS[subtitleVariant]}`;

    const renderSubscriptionBadge = (): ReactNode =>
        subscriptionBadge && (
            <div className={`${BADGE_SLOT} bottom-1.5 left-1.5`}>
                {subscriptionBadge === 'ivi' ? (
                    <SubscriptionBadge brand="ivi" style="brand" size="22" />
                ) : (
                    <SubscriptionBadge brand={subscriptionBadge} style="azom" size="shutu" />
                )}
            </div>
        );

    const renderPosterContent = () => {
        if (stub) {
            return (
                <div className="relative h-poster-slim-h w-poster-slim overflow-hidden rounded-lg bg-surface-base-weak-plate">
                    <div className="absolute inset-0 animate-poster-shimmer bg-poster-shimmer motion-reduce:animate-none" />
                </div>
            );
        }

        if (hasIcon !== 'none') {
            const iconPlateIcon = 'relative size-16 opacity-56';
            return (
                <div className="relative flex h-poster-slim-h w-poster-slim items-center justify-center overflow-hidden rounded-lg">
                    <div className="absolute inset-0 bg-surface-base-weak-plate" />
                    {hasIcon === 'genre' && (
                        <img
                            src={iconSrc || `/asset-manager/ivi/ios/files/images/icons/genre_${genre ?? 'comedy'}_${genre === 'minidrama' ? 24 : 64}.svg`}
                            alt=""
                            className={iconPlateIcon}
                        />
                    )}
                    {(hasIcon === 'person' || hasIcon === 'collection') && (
                        <img src={ICON_PLATE_SRC[hasIcon]} alt="" className={iconPlateIcon} />
                    )}
                    {hasIcon === 'horizontalPoster' && (
                        <div className="absolute inset-x-0 top-poster-thumb-band h-poster-thumb-band overflow-hidden">
                            <img loading={loading} decoding="async" src={posterImage} alt="" className="size-full object-cover" />
                        </div>
                    )}
                </div>
            );
        }

        const badgeSize = type === 'posterAlt' ? 'klemud' : 'medium';
        const overlayRadius = POSTER_RADIUS_CLASS[posterType];

        return (
            <div
                className={[
                    'relative shrink-0 overflow-visible',
                    posterAltScalable ? 'aspect-152/232 h-auto w-full rounded-poster-alt' : POSTER_WRAPPER_CLASS[posterType],
                ].join(' ')}
            >
                <img
                    loading={loading}
                    decoding="async"
                    src={posterImage}
                    alt={title}
                    className={`${IMAGE} ${POSTER_RADIUS_CLASS[posterType]}`}
                />

                {textBadge && (
                    <div className={`${BADGE_SLOT} -left-1 ${POSTER_TOP_BADGE_CLASS[posterType]}`}>
                        <TextBadge variant={textBadgeVariant} size={badgeSize} hasShadow>
                            {textBadge}
                        </TextBadge>
                    </div>
                )}

                {auxTextBadge && (
                    <div className={`${BADGE_SLOT} bottom-1 -left-1`}>
                        <TextBadge variant={auxTextBadgeVariant} size={badgeSize} hasShadow>
                            {auxTextBadge}
                        </TextBadge>
                    </div>
                )}

                {renderSubscriptionBadge()}

                {lockedOverlay && (
                    <div className={`${OVERLAY} items-center justify-center ${overlayRadius}`}>
                        <img
                            src="/asset-manager/ivi/ios/files/images/icons/default_lock_32.svg"
                            alt=""
                            className="size-8 brightness-0 invert"
                        />
                    </div>
                )}

                {dislikeOverlay && (
                    <div className={`${OVERLAY} items-start justify-end p-2 ${overlayRadius}`}>
                        <img
                            src="/asset-manager/ivi/ios/files/images/icons/default_hide_32.svg"
                            alt=""
                            className="size-8 brightness-0 invert"
                        />
                    </div>
                )}
            </div>
        );
    };

    const renderPlateContent = () => {
        const plateWrapper = 'relative flex aspect-264/170 w-full items-center justify-center overflow-hidden rounded-lg';
        const plateBackground = <div className="absolute inset-0 bg-surface-base-weak-plate" />;
        if (plateContent === 'icon') {
            return (
                <div className={plateWrapper}>
                    {plateBackground}
                    <img
                        src="/asset-manager/ivi/ios/files/images/icons/default_collection_64.svg"
                        alt=""
                        className="relative size-16 opacity-56"
                    />
                </div>
            );
        }

        return (
            <div className={plateWrapper}>
                {plateBackground}
                {plateImages && plateImages.length > 0 && (
                    <div className="relative flex gap-1 p-8">
                        {plateImages.slice(0, 3).map((img, index) => (
                            <img
                                loading={loading}
                                decoding="async"
                                key={index}
                                src={img}
                                alt=""
                                className="h-poster-plate-thumb-h w-poster-plate-thumb rounded-poster-alt object-cover"
                            />
                        ))}
                    </div>
                )}
            </div>
        );
    };

    const renderCollectionContent = () => (
        <div className="relative h-poster-collection-h w-full overflow-hidden rounded-lg">
            <img loading={loading} decoding="async" src={posterImage} alt={title} className={IMAGE} />
        </div>
    );

    const renderMiniPromoContent = () => (
        <div className="relative h-poster-mini-promo-h w-poster-mini-promo shrink-0 overflow-visible rounded-lg">
            <img loading={loading} decoding="async" src={posterImage} alt={title} className={`${IMAGE} rounded-lg`} />
            {textBadge && (
                <div className={`${BADGE_SLOT} top-1 -left-1`}>
                    <TextBadge variant={textBadgeVariant} size="medium" hasShadow>
                        {textBadge}
                    </TextBadge>
                </div>
            )}
            {auxTextBadge && (
                <div className={`${BADGE_SLOT} bottom-1 -left-1`}>
                    <TextBadge variant={auxTextBadgeVariant} size="medium" hasShadow>
                        {auxTextBadge}
                    </TextBadge>
                </div>
            )}
        </div>
    );

    const renderHorizontalPosterAltContent = () => (
        <div className="relative h-poster-horizontal-h w-poster-horizontal shrink-0 overflow-hidden rounded-lg">
            <img loading={loading} decoding="async" src={posterImage} alt={title} className={`${IMAGE} rounded-lg`} />
            {textBadge && (
                <div className={`${BADGE_SLOT} top-0.5 left-1.5`}>
                    <TextBadge variant={textBadgeVariant} size="small" hasShadow={false}>
                        {textBadge}
                    </TextBadge>
                </div>
            )}
            {renderSubscriptionBadge()}
            {lockedOverlay && (
                <div className={`${OVERLAY} items-center justify-center rounded-lg`}>
                    <img
                        src="/asset-manager/ivi/ios/files/images/icons/default_lock_20.svg"
                        alt=""
                        className="size-5 brightness-0 invert"
                    />
                </div>
            )}
        </div>
    );

    const renderSeriesAltContent = () => (
        <div className="relative h-poster-episode-h w-poster-slim shrink-0 overflow-hidden rounded-lg">
            <img loading={loading} decoding="async" src={posterImage} alt={title} className={`${IMAGE} rounded-lg`} />
            {textBadge && (
                <div className={`${BADGE_SLOT} bottom-1.5 left-1.5`}>
                    <TextBadge variant={textBadgeVariant} size="small">
                        {textBadge}
                    </TextBadge>
                </div>
            )}
        </div>
    );

    const renderContent = () => {
        switch (type) {
            case 'plate':
                return renderPlateContent();
            case 'collection':
                return renderCollectionContent();
            case 'miniPromo':
                return renderMiniPromoContent();
            case 'horizontalPosterAlt':
                return renderHorizontalPosterAltContent();
            case 'seriesAlt':
                return renderSeriesAltContent();
            default:
                return renderPosterContent();
        }
    };

    const renderText = () => {
        if (type === 'seriesAlt') {
            return (
                <div className={TEXT_WRAPPER}>
                    <span className={TITLE}>{episodeNumber || title}</span>
                    <span className={`${SUBTITLE} text-text-base-tertiary`}>{duration || subtitle}</span>
                </div>
            );
        }

        if (type === 'teaserPoster') {
            return (
                <div className={TEXT_WRAPPER}>
                    <span className={subtitleClasses}>{subtitle}</span>
                </div>
            );
        }

        if (stub) {
            return (
                <div className={TEXT_WRAPPER}>
                    <div className="h-5 w-full rounded-sm bg-surface-base-weak-plate" />
                    <div className="h-2.5 w-3/4 rounded-sm bg-surface-base-weak-plate" />
                </div>
            );
        }

        return (
            <div className={TEXT_WRAPPER}>
                <span className={TITLE}>{title}</span>
                <span className={subtitleClasses}>{subtitle}</span>
            </div>
        );
    };

    const typesWithoutText = ['posterAlt', 'horizontalPosterAlt'];
    const showText = !typesWithoutText.includes(type);

    if (type === 'plate' && plateContent === 'icon') {
        return (
            <div className={containerClasses}>
                {renderText()}
                {renderContent()}
            </div>
        );
    }

    return (
        <div className={containerClasses}>
            {renderContent()}
            {showText && renderText()}
        </div>
    );
};

export const slimPosterBlockMeta = {
    type: { label: 'Layout' },
    collectionLayout: { label: 'Collection layout' },
    loading: { hidden: true },
    onClick: { hidden: true },
    ariaLabel: { hidden: true },
    enabled: { hidden: true },
    className: { hidden: true },
    hasIcon: { hidden: true },
    posterImage: { label: 'Artwork' },
    textBadge: { hideable: true },
    auxTextBadge: { hideable: true },
    subscriptionBadge: { hideable: true },
    genre: { label: 'Genre', hideable: true },
    iconSrc: { hidden: true },
    plateImages: { hideable: true, label: 'Plate images' },
    episodeNumber: { hideable: true },
    duration: { hideable: true },
    subtitle: { hideable: true },
} satisfies PropMeta<SlimPosterBlockProps>;

export const slimPosterBlockVariants = [
    {
        name: 'Poster · new',
        element: (
            <SlimPosterBlock
                type="poster"
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                subtitle="Бесплатно"
                textBadge="Новинка"
            />
        ),
    },
    {
        name: 'Poster · subscription badge',
        element: (
            <SlimPosterBlock
                type="posterAlt"
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                textBadge="4K"
                subscriptionBadge="ivi"
            />
        ),
    },
    {
        name: 'Teaser',
        element: (
            <SlimPosterBlock
                type="teaserPoster"
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                subtitle="Скоро"
            />
        ),
    },
    {
        name: 'Episode',
        element: (
            <SlimPosterBlock
                type="seriesAlt"
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg"
                episodeNumber="1 серия"
                duration="48 мин"
                textBadge="HD"
            />
        ),
    },
    {
        name: 'Locked',
        element: (
            <SlimPosterBlock
                type="poster"
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                subtitle="По подписке"
                subtitleVariant="subscription"
                lockedOverlay
            />
        ),
    },
    {
        name: 'Plate · posters',
        element: (
            <SlimPosterBlock
                type="plate"
                title="Подборка"
                subtitle="Постеры"
                plateContent="posters"
                plateImages={[
                    '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg',
                    '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg',
                    '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg',
                ]}
            />
        ),
    },
    {
        name: 'Audio',
        element: <SlimPosterBlock type="audio" posterImage="" title="Снеговик" subtitle="Иван Литвинов" duration="11 ч 44 мин" textBadge="Эксклюзив" />,
    },
    { name: 'Loading', element: <SlimPosterBlock type="poster" stub /> },
] satisfies ComponentVariants;

const DEMO_POSTER = '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg';
const DEMO_STILL = '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg';

const PreviewSection = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="text-callout font-medium text-text-base-tertiary">{title}</span>
        <div className="flex flex-wrap items-start gap-6">{children}</div>
    </div>
);

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-6 font-sans">
        <PreviewSection title="Poster / PosterAlt / TeaserPoster">
            <SlimPosterBlock type="poster" posterImage={DEMO_POSTER} title="Название" subtitle="Бесплатно" textBadge="Новинка" />
            <SlimPosterBlock type="posterAlt" posterImage={DEMO_POSTER} textBadge="4K" subscriptionBadge="ivi" />
            <SlimPosterBlock type="teaserPoster" posterImage={DEMO_POSTER} subtitle="Скоро" />
        </PreviewSection>
        <PreviewSection title="Subtitle Variants">
            <SlimPosterBlock type="poster" posterImage={DEMO_POSTER} title="Default" subtitle="Бесплатно" subtitleVariant="default" />
            <SlimPosterBlock type="poster" posterImage={DEMO_POSTER} title="Paid" subtitle="Платно" subtitleVariant="paid" />
            <SlimPosterBlock type="poster" posterImage={DEMO_POSTER} title="Subscription" subtitle="По подписке" subtitleVariant="subscription" />
            <SlimPosterBlock type="poster" posterImage={DEMO_POSTER} title="Collection" subtitle="Подборка" subtitleVariant="collection" />
        </PreviewSection>
        <PreviewSection title="MiniPromo / SeriesAlt">
            <SlimPosterBlock type="miniPromo" posterImage={DEMO_STILL} title="Промо" textBadge="Сегодня" />
            <SlimPosterBlock type="seriesAlt" posterImage={DEMO_POSTER} episodeNumber="1 серия" duration="48 мин" textBadge="HD" />
        </PreviewSection>
        <PreviewSection title="HorizontalPosterAlt">
            <SlimPosterBlock type="horizontalPosterAlt" posterImage={DEMO_STILL} textBadge="Эфир" subscriptionBadge="ivi" />
        </PreviewSection>
        <PreviewSection title="Icon Plates">
            <SlimPosterBlock type="poster" title="Жанр" subtitle="Комедии" hasIcon="genre" />
            <SlimPosterBlock type="poster" title="Персона" subtitle="Актёр" hasIcon="person" />
            <SlimPosterBlock type="poster" title="Коллекция" subtitle="Подборка" hasIcon="collection" />
        </PreviewSection>
        <PreviewSection title="Plate">
            <SlimPosterBlock type="plate" title="Подборка" subtitle="Постеры" plateContent="posters" plateImages={[DEMO_POSTER, DEMO_POSTER, DEMO_POSTER]} />
            <SlimPosterBlock type="plate" title="Подборка" subtitle="Иконка" plateContent="icon" />
        </PreviewSection>
        <PreviewSection title="Overlays / Stub">
            <SlimPosterBlock type="poster" posterImage={DEMO_POSTER} title="Locked" subtitle="По подписке" lockedOverlay />
            <SlimPosterBlock type="poster" posterImage={DEMO_POSTER} title="Dislike" subtitle="Скрыто" dislikeOverlay />
            <SlimPosterBlock type="poster" stub />
        </PreviewSection>
        <div className="flex flex-wrap gap-3">
            <SlimPosterBlock type="audio" posterImage="" title="Снеговик" subtitle="Иван Литвинов" duration="11 ч 44 мин" textBadge="Эксклюзив" />
            <SlimPosterBlock type="audio" posterImage="" title="Аудиокнига с очень длинным названием" duration="12 ч 48 мин" enabled={false} onClick={() => {}} />
            <SlimPosterBlock
                type="collection"
                collectionLayout="stacked"
                posterImage=""
                title="Аудио про спокойствие и поиск душевной гармонии"
                subtitle="7 аудиокниг"
            />
            <SlimPosterBlock type="audio" posterImage="" title="Снеговик" stub />
        </div>
    </div>
);

export { SlimPosterBlock };
export { Preview as SlimPosterBlockPreview };
