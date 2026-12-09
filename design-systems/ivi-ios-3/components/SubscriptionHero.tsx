import { BlockHeader } from './BlockHeader';
import { SubscriptionBadge } from './SubscriptionBadge';
import { Navbar } from './Navbar';
import { StatusBar } from './StatusBar';
import type { ComponentVariants, ImagePath, PropMeta, Text } from './types';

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

const POSITION_CLASS: Record<PosterPosition, string> = {
    farLeft:
        'top-subscription-hero-far-top -left-subscription-hero-far-left h-subscription-hero-far-h w-subscription-hero-far-w -rotate-10',
    farRight:
        'top-subscription-hero-far-top -right-subscription-hero-far-right h-subscription-hero-far-h w-subscription-hero-far-w rotate-10',
    nearLeft:
        'top-subscription-hero-near-top left-subscription-hero-near-left h-subscription-hero-near-h w-subscription-hero-near-w -rotate-4',
    nearRight:
        'top-subscription-hero-near-top right-subscription-hero-near-right h-subscription-hero-near-h w-subscription-hero-near-w rotate-4',
    centerPoster: 'top-0 left-subscription-hero-center-left h-full w-subscription-hero-center-w',
};

const PLAIN_IMAGE_CLASS = 'block size-full rounded-lg object-cover';

const EXPORTED_IMAGE_CLASS: Record<PosterPosition, string> = {
    farLeft: 'size-full',
    farRight: 'size-full',
    nearLeft:
        '-top-subscription-hero-near-crop-y -left-subscription-hero-near-crop-x h-subscription-hero-near-crop-h w-subscription-hero-near-crop-w',
    nearRight:
        '-top-subscription-hero-near-crop-y -left-subscription-hero-near-crop-x h-subscription-hero-near-crop-h w-subscription-hero-near-crop-w',
    centerPoster:
        '-top-subscription-hero-center-crop-y -left-subscription-hero-center-crop-x h-subscription-hero-center-crop-h w-subscription-hero-center-crop-w',
};

/**
 * Section. The subscription identity hero: a fan of posters, one centre poster, or the title only, usually without a logo; not a tariff card.
 * The logo is off. Set showLogo only for a partner brand with no posters, such as Amediateka. A fan of posters does not take a logo. Do not confuse it with the tariff card SubscriptionPack.
 * Copy one of these:
 * - Fan · exported artwork — <SubscriptionHero posters={[ {imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-1.png', alt: ''}, {imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-2.png', alt: ''}, {imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-3.png', alt: 'Первый отдел'}, {imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-4.png', alt: ''}, {imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-5.png', alt: ''}, ]} artworkMode="figmaFan" glowImageSrc="/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-glow.png" showLogo={false} />.
 * - Fan · plain posters — <SubscriptionHero posters={[ {imageSrc: '/asset-manager/ivi/ios/files/posters/sklif.jpg', alt: 'Склиф'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg', alt: 'Оперативная память'}, ]} showLogo={false} />.
 * - Single poster — <SubscriptionHero layout="single" posters={[{imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно'}]} showLogo={false} />.
 * - Title only — <SubscriptionHero layout="titleOnly" showLogo={false} />.
 * - Partner logo, rare — <SubscriptionHero layout="titleOnly" title="Подписка Amediateka" brand="amediateka" badgeStyle="azom" showLogo />.
 * @labels ivi, section
 */
const SubscriptionHero = ({
    title = 'Подписка Иви',
    brand = 'reposition_ivi',
    badgeStyle = 'brand',
    showLogo = false,
    layout = 'fan',
    posters = [],
    artworkMode = 'plain',
    glowImageSrc,
    showNavigation = false,
    onBackClick,
    className = '',
}: SubscriptionHeroProps) => {
    const images = posters.filter((p) => Boolean(p.imageSrc)).slice(0, 5);
    const hasMedia = layout !== 'titleOnly' && images.length > 0;
    const fan = layout === 'fan' && images.length >= 3;
    const exported = artworkMode === 'figmaFan' && fan;
    const center = images[Math.floor(images.length / 2)];
    const renderPoster = (index: number, position: PosterPosition) => (
        <div key={position} className={`absolute ${POSITION_CLASS[position]}`}>
            <img
                loading="eager"
                decoding="async"
                fetchPriority={position === 'centerPoster' ? 'high' : 'auto'}
                src={images[index]?.imageSrc}
                alt={images[index]?.alt || ''}
                draggable={false}
                className={
                    exported ? `absolute block max-w-none object-fill ${EXPORTED_IMAGE_CLASS[position]}` : PLAIN_IMAGE_CLASS
                }
            />
        </div>
    );
    return (
        <>
            {showNavigation && <StatusBar layout="compact" />}
            <section
                className={`relative isolate w-full min-w-0 overflow-clip bg-surface-base-page font-sans text-text-base-primary ${className}`}
            >
                {showNavigation && (
                    <div className="relative z-3">
                        <Navbar onBackClick={onBackClick} />
                    </div>
                )}
                {hasMedia && (
                    <div
                        className={`relative mx-auto aspect-392/284 w-full max-w-subscription-hero-gallery ${showNavigation ? '-mt-6' : ''}`}
                    >
                        <div className="absolute top-0 left-0 aspect-392/320 w-full">
                            {glowImageSrc && (
                                <img
                                    loading="eager"
                                    decoding="async"
                                    fetchPriority="low"
                                    className="pointer-events-none absolute -top-subscription-hero-glow-y -left-subscription-hero-glow-x h-subscription-hero-glow-h w-subscription-hero-glow-w max-w-none"
                                    src={glowImageSrc}
                                    alt=""
                                    aria-hidden="true"
                                />
                            )}
                            {fan ? (
                                <>
                                    {images.length === 5 && renderPoster(4, 'farRight')}
                                    {images.length >= 4 && renderPoster(0, 'farLeft')}
                                    {renderPoster(images.length >= 4 ? 1 : 0, 'nearLeft')}
                                    {renderPoster(images.length - (images.length === 5 ? 2 : 1), 'nearRight')}
                                    {renderPoster(Math.floor(images.length / 2), 'centerPoster')}
                                </>
                            ) : (
                                <div className={`absolute ${POSITION_CLASS.centerPoster}`}>
                                    <img
                                        loading="eager"
                                        decoding="async"
                                        fetchPriority="high"
                                        src={center?.imageSrc}
                                        alt={center?.alt || ''}
                                        draggable={false}
                                        className={PLAIN_IMAGE_CLASS}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                )}
                <div
                    className={`relative z-2 box-content flex min-h-8 items-center justify-center gap-2 px-6 pt-6 *:first:shrink-0 *:last:w-auto ${
                        hasMedia
                            ? 'before:pointer-events-none before:absolute before:inset-x-0 before:-top-subscription-hero-fade before:bottom-0 before:-z-1 before:bg-subscription-hero-fade'
                            : ''
                    }`}
                >
                    {showLogo && <SubscriptionBadge brand={brand} style={badgeStyle} size="okita" />}
                    <BlockHeader
                        header={title}
                        size="ferko"
                        className="max-w-full min-w-0 flex-initial text-center wrap-anywhere"
                    />
                </div>
            </section>
        </>
    );
};

export const subscriptionHeroMeta = {
    onBackClick: { hidden: true },
    className: { hidden: true },
    showLogo: { hidden: true },
    showNavigation: { hidden: true },
    glowImageSrc: { hideable: true, label: 'Glow' },
    posters: { hideable: true, label: 'Posters' },
    artworkMode: { label: 'Artwork' },
    badgeStyle: { label: 'Logo style' },
} satisfies PropMeta<SubscriptionHeroProps>;

export const subscriptionHeroVariants = [
    {
        name: 'Fan · exported artwork',
        element: (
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
        ),
    },
    {
        name: 'Fan · plain posters',
        element: (
            <SubscriptionHero
                posters={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/sklif.jpg', alt: 'Склиф' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg', alt: 'Оперативная память' },
                ]}
                showLogo={false}
            />
        ),
    },
    {
        name: 'Single poster',
        element: (
            <SubscriptionHero
                layout="single"
                posters={[{ imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно' }]}
                showLogo={false}
            />
        ),
    },
    {
        name: 'Title only',
        element: <SubscriptionHero layout="titleOnly" showLogo={false} />,
    },
    {
        name: 'Partner logo, rare',
        element: (
            <SubscriptionHero layout="titleOnly" title="Подписка Amediateka" brand="amediateka" badgeStyle="azom" showLogo />
        ),
    },
] satisfies ComponentVariants;

const PREVIEW_FAN: HeroPoster[] = [
    { imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-1.png', alt: '' },
    { imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-2.png', alt: '' },
    { imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-3.png', alt: 'Первый отдел' },
    { imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-4.png', alt: '' },
    { imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-5.png', alt: '' },
];

const PREVIEW_PLAIN: HeroPoster[] = [
    { imageSrc: '/asset-manager/ivi/ios/files/posters/sklif.jpg', alt: 'Склиф' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg', alt: 'Оперативная память' },
];

const PreviewHeading = ({ children }: { children: Text }) => (
    <h3 className="m-0 text-body-l font-bold">{children}</h3>
);

const Preview = () => (
    <div
        data-statusbar-preview
        className="grid max-w-subscription-hero-gallery gap-8 bg-surface-base-page p-6 font-sans text-text-base-secondary"
    >
        <PreviewHeading>Веер · исходные экспорты</PreviewHeading>
        <SubscriptionHero
            posters={PREVIEW_FAN}
            artworkMode="figmaFan"
            glowImageSrc="/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-glow.png"
            showLogo={false}
        />
        <PreviewHeading>Веер · обычные постеры</PreviewHeading>
        <SubscriptionHero posters={PREVIEW_PLAIN} showLogo={false} />
        <PreviewHeading>Один постер</PreviewHeading>
        <SubscriptionHero layout="single" posters={PREVIEW_PLAIN.slice(1, 2)} showLogo={false} />
        <PreviewHeading>Только название</PreviewHeading>
        <SubscriptionHero layout="titleOnly" showLogo={false} />
        <PreviewHeading>Логотип партнёра, редко</PreviewHeading>
        <SubscriptionHero layout="titleOnly" title="Подписка Amediateka" brand="amediateka" badgeStyle="azom" showLogo />
    </div>
);

export { SubscriptionHero };
export { Preview as SubscriptionHeroPreview };
