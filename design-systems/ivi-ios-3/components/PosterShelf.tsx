import type { TextBadgeVariant } from './TextBadge';
import type { ReactNode } from 'react';
import { ArrowIcon } from './ArrowIcon';
import { BlockHeader } from './BlockHeader';
import { CategoryTabs } from './CategoryTabs';
import { PosterApp } from './PosterApp';
import { Section } from './Section';
import { SlimPosterBlock } from './SlimPosterBlock';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type SubscriptionBrand = 'ivi' | 'amediateka' | 'paramount' | 'start' | 'currency_ruble' | 'tv' | 'pull' | 'reposition_ivi' | 'kinopoisk' | 'yandexPlus';
type SubscriptionStyle = 'brand' | 'white' | 'dark' | 'transparent' | 'linus' | 'azom' | 'gwyn' | 'danika';
type AgeValue = '0+' | '6+' | '12+' | '16+' | '18+';
type PosterShelfVariant = 'default' | 'subscription' | 'top10' | 'audio' | 'audioCollection';

type ShelfPoster = {
    title?: Text;
    subtitle?: Text;
    duration?: Text;
    collectionImages?: ImagePath[];
    rankImageSrc?: ImagePath;
    alt?: Text;
    onClick?: () => void;
    imageSrc: ImagePath;
    textBadgeText?: Text;
    textBadgeVariant?: TextBadgeVariant;
    subscriptionBadgeBrand?: SubscriptionBrand;
    subscriptionBadgeStyle?: SubscriptionStyle;
    ageValue?: AgeValue;
};

type PosterShelfProps = {
    headerImageSrc?: ImagePath;
    variant?: PosterShelfVariant;
    filters?: ReactNode;
    showSeeAll?: boolean;
    onSeeAll?: () => void;
    header?: Text;
    posters?: ShelfPoster[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

const posterShelfDefaultPosters: ShelfPoster[] = [
    { imageSrc: '/asset-manager/ivi/ios/files/posters/inception_2010.jpg', ageValue: '16+' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/parasite_2019.jpg', ageValue: '18+' },
    {
        imageSrc: '/asset-manager/ivi/ios/files/posters/the_shawshank_redemption_1994.jpg',
        textBadgeText: "Editors' Pick",
        textBadgeVariant: 'hanoi',
        ageValue: '16+',
    },
    {
        imageSrc: '/asset-manager/ivi/ios/files/posters/whiplash_2014.jpg',
        subscriptionBadgeBrand: 'ivi',
        subscriptionBadgeStyle: 'brand',
        ageValue: '16+',
    },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/spirited_away_2001.jpg', ageValue: '6+' },
];

const CAROUSEL = 'flex w-full items-start gap-2 overflow-x-auto *:shrink-0 *:snap-start';

const CAROUSEL_CLASS: Record<PosterShelfVariant, string> = {
    default: '*:first:ml-4 *:last:mr-4',
    subscription: 'scrollbar-none *:first:ml-0 *:last:mr-3',
    top10: 'snap-x snap-proximity *:first:ml-0 *:last:mr-3',
    audio: 'snap-x snap-proximity *:first:ml-0 *:last:mr-3',
    audioCollection: 'snap-x snap-proximity *:first:ml-0 *:last:mr-3',
};

const SLIM_BADGE_VARIANTS = ['brand', 'success', 'kids', 'info', 'neutral', 'madrid', 'beirut', 'york', 'alexandria', 'dublin'] as const;
type SlimBadgeVariant = (typeof SLIM_BADGE_VARIANTS)[number];
const toSlimBadgeVariant = (variant?: TextBadgeVariant): SlimBadgeVariant | 'error' =>
    SLIM_BADGE_VARIANTS.find((item) => item === variant) ?? 'error';

/**
 * Section. A titled edge-to-edge shelf of posters, top-10 cards or audio covers; not one poster.
 * The card inside is PosterApp or SlimPosterBlock. Do not pick one card instead of the shelf.
 * Copy one of these:
 * - Watchlist — <PosterShelf />.
 * - Subscription · filters — <PosterShelf variant="subscription" filters={<CategoryTabs variant="subscription" />} showSeeAll /> (status selected).
 * - Top-10 — <PosterShelf variant="top10" />.
 * - Audio — <PosterShelf variant="audio" header="Детективы с зимним настроением" posters={[ {imageSrc: '', title: 'Снеговик', subtitle: 'Иван Литвинов', duration: '11 ч 44 мин'}, {imageSrc: '', title: 'У каждого свои секреты', duration: '12 ч 48 мин', textBadgeText: 'Эксклюзив'}, ]} />.
 * - Audio collections — <PosterShelf variant="audioCollection" header="Подборки аудио" posters={[ {imageSrc: '', title: 'Аудио про спокойствие', subtitle: '7 аудиокниг'}, {imageSrc: '', title: 'Кинематограф и сериаломания', subtitle: '24 аудиокниги'}, ]} />.
 * @labels ivi, section
 */
const PosterShelf = ({
    variant = 'default',
    headerImageSrc,
    filters,
    showSeeAll = false,
    onSeeAll,
    header = 'Watchlist',
    posters = posterShelfDefaultPosters,
    spacingTop = 0,
    spacingBottom = 8,
}: PosterShelfProps) => {
    const feed = variant === 'top10' || variant === 'audio' || variant === 'audioCollection';
    if (feed)
        return (
            <Section spacingTop={spacingTop} spacingBottom={spacingBottom} sidePadding="None" gap="Medium">
                <div className="px-3">
                    {headerImageSrc ? (
                        <img
                            src={headerImageSrc}
                            className="block h-12 w-poster-shelf-heading max-w-full object-contain object-left"
                            alt={header}
                        />
                    ) : (
                        <BlockHeader
                            header={header}
                            size="elkas"
                            composition="tebhat"
                            arrowMode={variant === 'top10' ? 'none' : 'outsideTitle'}
                            onClick={onSeeAll}
                            fullWidth
                        />
                    )}
                </div>
                <div className={`${CAROUSEL} ${CAROUSEL_CLASS[variant]}`}>
                    {(variant === 'top10' ? posters.slice(0, 10) : posters).map((poster, index) =>
                        variant === 'top10' ? (
                            <PosterApp
                                key={index}
                                imageSrc={poster.imageSrc}
                                alt={poster.alt}
                                width={259}
                                rank={index + 1}
                                rankImageSrc={poster.rankImageSrc}
                                onClick={poster.onClick}
                            />
                        ) : (
                            <SlimPosterBlock
                                key={index}
                                type={variant === 'audio' ? 'audio' : 'collection'}
                                collectionLayout="stacked"
                                posterImage={poster.imageSrc}
                                title={poster.title ?? poster.alt ?? ''}
                                subtitle={poster.subtitle}
                                duration={poster.duration}
                                plateImages={poster.collectionImages}
                                textBadge={poster.textBadgeText}
                                textBadgeVariant={toSlimBadgeVariant(poster.textBadgeVariant)}
                                onClick={poster.onClick}
                            />
                        ),
                    )}
                </div>
            </Section>
        );

    const subscription = variant === 'subscription';
    return (
        <Section spacingTop={spacingTop} spacingBottom={spacingBottom} gap="Small" sidePadding={subscription ? 'None' : 'Default'}>
            <div className={subscription ? 'px-3' : ''}>
                <BlockHeader
                    header={header}
                    size={subscription ? 'ferko' : 'elsys'}
                    composition="tebhat"
                    arrowMode="outsideTitle"
                    onClick={onSeeAll}
                    fullWidth
                />
            </div>
            {filters}
            <Section sidePadding={subscription ? 'None' : 'Escape'} spacingTop={0} spacingBottom={0} gap="None">
                <div className={`${CAROUSEL} ${CAROUSEL_CLASS[variant]}`}>
                    {posters.map((poster, index) => (
                        <PosterApp
                            key={index}
                            imageSrc={poster.imageSrc}
                            alt={poster.alt}
                            onClick={poster.onClick}
                            width={subscription ? 143 : undefined}
                            showTextBadge={Boolean(poster.textBadgeText)}
                            textBadgeText={poster.textBadgeText}
                            textBadgeVariant={poster.textBadgeVariant}
                            showSubscriptionBadge={Boolean(poster.subscriptionBadgeBrand)}
                            subscriptionBadgeBrand={poster.subscriptionBadgeBrand}
                            subscriptionBadgeStyle={poster.subscriptionBadgeStyle}
                            showAgeBadge={Boolean(poster.ageValue)}
                            ageBadgeValue={poster.ageValue}
                        />
                    ))}
                    {showSeeAll && (
                        <button
                            type="button"
                            className="flex w-poster-shelf-see-all cursor-pointer self-stretch flex-col items-center justify-center gap-3 rounded-md border-0 bg-surface-base-plate text-body font-medium text-text-base-secondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-text-base-primary"
                            onClick={onSeeAll}
                        >
                            <ArrowIcon name="right" size={32} color="currentColor" className="text-text-base-secondary" />
                            <span>Смотреть всё</span>
                        </button>
                    )}
                </div>
            </Section>
        </Section>
    );
};

export const posterShelfMeta = {
    variant: { label: 'Style' },
    headerImageSrc: { hideable: true, label: 'Header image' },
    filters: { hidden: true },
    showSeeAll: { hidden: true },
    onSeeAll: { hidden: true },
    header: { hideable: true },
    posters: { label: 'Posters' },
} satisfies PropMeta<PosterShelfProps>;

export const posterShelfVariants = [
    { name: 'Watchlist', element: <PosterShelf header="Смотреть позже" /> },
    {
        name: 'Subscription · filters',
        element: (
            <PosterShelf
                variant="subscription"
                header="Новое в подписке"
                filters={
                    <CategoryTabs
                        variant="subscription"
                        items={[
                            { label: 'Сериалы', status: 'selected', showIcon: false },
                            { label: 'Фильмы', showIcon: false },
                            { label: 'Мини-драмы', showIcon: false },
                        ]}
                    />
                }
                showSeeAll
            />
        ),
    },
    { name: 'Top-10', element: <PosterShelf variant="top10" header="Топ-10" /> },
    {
        name: 'Audio',
        element: (
            <PosterShelf
                variant="audio"
                header="Детективы с зимним настроением"
                posters={[
                    { imageSrc: '', title: 'Снеговик', subtitle: 'Иван Литвинов', duration: '11 ч 44 мин' },
                    { imageSrc: '', title: 'У каждого свои секреты', duration: '12 ч 48 мин', textBadgeText: 'Эксклюзив' },
                ]}
            />
        ),
    },
    {
        name: 'Audio collections',
        element: (
            <PosterShelf
                variant="audioCollection"
                header="Подборки аудио"
                posters={[
                    { imageSrc: '', title: 'Аудио про спокойствие', subtitle: '7 аудиокниг' },
                    { imageSrc: '', title: 'Кинематограф и сериаломания', subtitle: '24 аудиокниги' },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <PosterShelf />
        <PosterShelf variant="subscription" header="Новое в подписке" filters={<CategoryTabs variant="subscription" />} showSeeAll />
        <PosterShelf variant="top10" header="Топ-10" />
        <PosterShelf
            variant="audio"
            header="Детективы с зимним настроением"
            posters={[
                { imageSrc: '', title: 'Снеговик', subtitle: 'Иван Литвинов', duration: '11 ч 44 мин' },
                { imageSrc: '', title: 'У каждого свои секреты', duration: '12 ч 48 мин', textBadgeText: 'Эксклюзив' },
            ]}
        />
        <PosterShelf
            variant="audioCollection"
            header="Подборки аудио"
            posters={[
                { imageSrc: '', title: 'Аудио про спокойствие', subtitle: '7 аудиокниг' },
                { imageSrc: '', title: 'Кинематограф и сериаломания', subtitle: '24 аудиокниги' },
            ]}
        />
        <PosterShelf variant="audio" header="Пустая подборка" posters={[]} />
    </div>
);

export { PosterShelf };
export { Preview as PosterShelfPreview };
