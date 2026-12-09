import { useState } from 'react';
import type { ReactNode } from 'react';
import { AgeBadge } from './AgeBadge';
import { SubscriptionBadge } from './SubscriptionBadge';
import { TextBadge } from './TextBadge';
import type { TextBadgeVariant } from './TextBadge';
import { runtimeVars } from './internal/runtime';
import { useButtonInteraction } from './internal/use-button-interaction';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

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

const SHAPE_CLASS: Record<PosterAppShape, string> = {
    poster: 'aspect-poster overflow-visible rounded-md',
    square: 'aspect-square overflow-visible rounded-md bg-surface-base-weak-plate',
    ranked: 'aspect-poster-ranked overflow-hidden rounded-lg bg-surface-base-weak-plate',
};

const IMAGE_CLASS: Record<PosterAppShape, string> = {
    poster: 'h-full rounded-md',
    square: 'h-full rounded-md',
    ranked: 'h-poster-ranked-image rounded-lg',
};

const clampRank = (rank: number) => Math.max(1, Math.min(10, Math.round(Number.isFinite(rank) ? rank : 1)));

/**
 * Part, not a section. One vertical poster with optional text, subscription and age badges and a top-10 rank; not a shelf of posters.
 * Shelves and grids are built from these cards. Do not take the whole shelf.
 * Copy one of these:
 * - Default — <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/interstellar_2014.jpg" alt="Интерстеллар" />.
 * - With text badge — <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg" alt="Золотое дно" textBadgeText="Новинка" textBadgeVariant="brand" />.
 * - With subscription badge — <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/ronin.jpg" alt="Ронин" subscriptionBadgeBrand="amediateka" subscriptionBadgeStyle="white" />.
 * - With age badge — <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/the_green_mile_1999.jpg" alt="Зелёная миля" ageBadgeValue="18+" />.
 * - All badges — <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/your_name_2016.jpg" alt="Твоё имя" textBadgeText="Новинка" textBadgeVariant="brand" subscriptionBadgeBrand="ivi" ageBadgeValue="18+" />.
 * - Top-10 rank — <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/interstellar_2014.jpg" alt="Интерстеллар" rank={1} width={259} />.
 * - Square · audio — <PosterApp imageSrc="" format="square" width={163} />.
 * - Disabled — <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/interstellar_2014.jpg" alt="Интерстеллар" enabled={false} onClick={() => {}} />.
 * @labels ivi, component
 */
const PosterApp = ({
    loading = 'lazy',
    format = 'poster',
    rank,
    rankImageSrc,
    imageSrc,
    alt = '',
    width,
    showTextBadge = false,
    textBadgeText,
    textBadgeVariant = 'error',
    showSubscriptionBadge = false,
    subscriptionBadgeStyle = 'brand',
    subscriptionBadgeBrand,
    showAgeBadge = false,
    ageBadgeValue,
    className = '',
    onClick,
    ariaLabel,
    enabled = true,
}: PosterAppProps) => {
    const displayTextBadge = showTextBadge || Boolean(textBadgeText);
    const displaySubscriptionBadge = showSubscriptionBadge || Boolean(subscriptionBadgeBrand);
    const displayAgeBadge = showAgeBadge || Boolean(ageBadgeValue);
    const shape: PosterAppShape = rank != null ? 'ranked' : format === 'square' ? 'square' : 'poster';

    const interaction = useButtonInteraction({
        onClick,
        disabled: !enabled,
        ariaLabel: ariaLabel ?? (alt || 'Открыть постер'),
    });

    return (
        <div
            {...interaction}
            className={[
                'relative min-w-poster-app-min shrink-0',
                width ? 'w-runtime' : 'w-poster-app',
                SHAPE_CLASS[shape],
                className,
                interaction.className,
            ]
                .filter(Boolean)
                .join(' ')}
            style={runtimeVars({ width })}
        >
            {imageSrc && (
                <img
                    loading={loading}
                    decoding="async"
                    src={imageSrc}
                    alt={alt}
                    className={`absolute top-0 left-0 w-full object-cover ${IMAGE_CLASS[shape]}`}
                />
            )}
            {rank != null && (
                <div
                    className="absolute inset-x-0 bottom-0 flex h-poster-rank-fade items-end justify-center bg-poster-rank-fade pb-1 font-sans text-poster-rank font-bold text-text-base-primary italic"
                    aria-label={`Место ${clampRank(rank)}`}
                >
                    {rankImageSrc ? (
                        <img src={rankImageSrc} alt="" className="h-poster-rank-digit w-20 object-contain" />
                    ) : (
                        clampRank(rank)
                    )}
                </div>
            )}
            {displayTextBadge && textBadgeText && (
                <div className="absolute top-0 -left-1 z-2">
                    <TextBadge size="small" variant={textBadgeVariant} hasShadow>
                        {textBadgeText}
                    </TextBadge>
                </div>
            )}
            {displaySubscriptionBadge && (
                <div className="absolute bottom-1 left-1 z-2">
                    <SubscriptionBadge style={subscriptionBadgeStyle} size="22" brand={subscriptionBadgeBrand ?? 'ivi'} />
                </div>
            )}
            {displayAgeBadge && (
                <div className="absolute right-1.5 bottom-1.5 z-2">
                    <AgeBadge age={ageBadgeValue ?? '16+'} />
                </div>
            )}
        </div>
    );
};

export const posterAppMeta = {
    format: { label: 'Format' },
    rank: { hideable: true },
    rankImageSrc: { hideable: true, label: 'Rank image' },
    loading: { hidden: true },
    imageSrc: { label: 'Artwork' },
    alt: { hidden: true },
    width: { label: 'Width' },
    showTextBadge: { hidden: true },
    textBadgeText: { hideable: true, label: 'Badge' },
    textBadgeVariant: { label: 'Badge colour' },
    showSubscriptionBadge: { hidden: true },
    subscriptionBadgeStyle: { label: 'Subscription style' },
    subscriptionBadgeBrand: { hideable: true, label: 'Subscription' },
    showAgeBadge: { hidden: true },
    ageBadgeValue: { hideable: true, label: 'Age' },
    className: { hidden: true },
    onClick: { hidden: true },
    ariaLabel: { hidden: true },
    enabled: { hidden: true },
} satisfies PropMeta<PosterAppProps>;

export const posterAppVariants = [
    {
        name: 'Default',
        element: <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/interstellar_2014.jpg" alt="Интерстеллар" />,
    },
    {
        name: 'With text badge',
        element: (
            <PosterApp
                imageSrc="/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg"
                alt="Золотое дно"
                textBadgeText="Новинка"
                textBadgeVariant="madrid"
            />
        ),
    },
    {
        name: 'With subscription badge',
        element: (
            <PosterApp
                imageSrc="/asset-manager/ivi/ios/files/posters/ronin.jpg"
                alt="Ронин"
                subscriptionBadgeBrand="amediateka"
                subscriptionBadgeStyle="azom"
            />
        ),
    },
    {
        name: 'With age badge',
        element: (
            <PosterApp
                imageSrc="/asset-manager/ivi/ios/files/posters/the_green_mile_1999.jpg"
                alt="Зелёная миля"
                ageBadgeValue="18+"
            />
        ),
    },
    {
        name: 'All badges',
        element: (
            <PosterApp
                imageSrc="/asset-manager/ivi/ios/files/posters/your_name_2016.jpg"
                alt="Твоё имя"
                textBadgeText="Новинка"
                textBadgeVariant="madrid"
                subscriptionBadgeBrand="ivi"
                ageBadgeValue="18+"
            />
        ),
    },
    {
        name: 'Top-10 rank',
        element: (
            <PosterApp
                imageSrc="/asset-manager/ivi/ios/files/posters/interstellar_2014.jpg"
                alt="Интерстеллар"
                rank={1}
                width={259}
            />
        ),
    },
    { name: 'Square · audio', element: <PosterApp imageSrc="" alt="Аудиокнига" format="square" width={163} /> },
    {
        name: 'Disabled',
        element: (
            <PosterApp
                imageSrc="/asset-manager/ivi/ios/files/posters/interstellar_2014.jpg"
                alt="Интерстеллар"
                enabled={false}
                onClick={() => {}}
            />
        ),
    },
] satisfies ComponentVariants;

const PREVIEW_POSTERS = [
    { src: '/asset-manager/ivi/ios/files/posters/interstellar_2014.jpg', alt: 'Интерстеллар' },
    { src: '/asset-manager/ivi/ios/files/posters/the_lord_of_the_rings_the_fellowship_of_the_ring_2001.jpg', alt: 'Властелин колец: Братство кольца' },
    { src: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно' },
    { src: '/asset-manager/ivi/ios/files/posters/the_dark_knight_2008.jpg', alt: 'Тёмный рыцарь' },
    { src: '/asset-manager/ivi/ios/files/posters/avengers_endgame_2019.jpg', alt: 'Мстители: Финал' },
    { src: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин' },
    { src: '/asset-manager/ivi/ios/files/posters/the_godfather_1972.jpg', alt: 'Крёстный отец' },
    { src: '/asset-manager/ivi/ios/files/posters/zhelty-glaz-tigra.jpg', alt: 'Жёлтый глаз тигра' },
    { src: '/asset-manager/ivi/ios/files/posters/the_super_mario_galaxy_movie_2026.jpg', alt: 'Супер Марио: Галактическое кино' },
    { src: '/asset-manager/ivi/ios/files/posters/t34.jpg', alt: 'Т-34' },
    { src: '/asset-manager/ivi/ios/files/posters/the_green_mile_1999.jpg', alt: 'Зелёная миля' },
    { src: '/asset-manager/ivi/ios/files/posters/your_name_2016.jpg', alt: 'Твоё имя' },
];

const PreviewSection = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="text-callout font-medium text-text-base-tertiary">{title}</span>
        <div className="flex flex-wrap items-start gap-4">{children}</div>
    </div>
);

const Preview = () => {
    const [message, setMessage] = useState('Выберите карточку мышью или клавиатурой');
    const [p0, p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11] = PREVIEW_POSTERS;
    return (
        <div className="flex flex-col gap-8 bg-surface-base-page p-6 font-sans">
            <PreviewSection title="Default">
                <PosterApp imageSrc={p0.src} alt={p0.alt} />
                <PosterApp imageSrc={p1.src} alt={p1.alt} width={140} />
            </PreviewSection>
            <PreviewSection title="Text Badge">
                <PosterApp imageSrc={p2.src} alt={p2.alt} showTextBadge textBadgeText="Новинка" textBadgeVariant="hanoi" />
                <PosterApp imageSrc={p3.src} alt={p3.alt} showTextBadge textBadgeText="Хит" textBadgeVariant="madrid" />
                <PosterApp imageSrc={p4.src} alt={p4.alt} showTextBadge textBadgeText="Эксклюзив" textBadgeVariant="alexandria" />
            </PreviewSection>
            <PreviewSection title="Subscription Badge">
                <PosterApp imageSrc={p5.src} alt={p5.alt} showSubscriptionBadge subscriptionBadgeBrand="ivi" />
                <PosterApp imageSrc={p6.src} alt={p6.alt} showSubscriptionBadge subscriptionBadgeBrand="amediateka" subscriptionBadgeStyle="azom" />
                <PosterApp imageSrc={p7.src} alt={p7.alt} showSubscriptionBadge subscriptionBadgeBrand="kinopoisk" subscriptionBadgeStyle="gwyn" />
            </PreviewSection>
            <PreviewSection title="Age Badge">
                <PosterApp imageSrc={p8.src} alt={p8.alt} showAgeBadge ageBadgeValue="6+" />
                <PosterApp imageSrc={p9.src} alt={p9.alt} showAgeBadge ageBadgeValue="16+" />
                <PosterApp imageSrc={p10.src} alt={p10.alt} showAgeBadge ageBadgeValue="18+" />
            </PreviewSection>
            <PreviewSection title="Combined">
                <PosterApp
                    imageSrc={p11.src}
                    alt={p11.alt}
                    showTextBadge
                    textBadgeText="Новинка"
                    textBadgeVariant="madrid"
                    showSubscriptionBadge
                    subscriptionBadgeBrand="ivi"
                    showAgeBadge
                    ageBadgeValue="18+"
                />
            </PreviewSection>
            <div className="flex flex-col gap-3">
                <span className="text-callout text-text-base-tertiary">Interaction · active / disabled</span>
                <div className="flex flex-wrap gap-4">
                    <PosterApp imageSrc={p0.src} alt={p0.alt} onClick={() => setMessage('Карточка выбрана')} />
                    <PosterApp imageSrc={p0.src} alt={p0.alt} enabled={false} onClick={() => setMessage('Недоступное действие')} />
                </div>
                <span role="status" className="text-caption text-text-base-secondary">
                    {message}
                </span>
            </div>
            <PreviewSection title="Top-10 · audio">
                <PosterApp imageSrc={p0.src} alt={p0.alt} rank={1} width={259} />
                <PosterApp imageSrc={p1.src} alt={p1.alt} rank={10} width={259} />
                <PosterApp imageSrc="" alt="Аудиокнига" format="square" width={163} />
            </PreviewSection>
        </div>
    );
};

export { PosterApp };
export { Preview as PosterAppPreview };
