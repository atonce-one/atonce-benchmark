import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { GradeIcon } from '@ds/components/GradeIcon';
import { PosterApp } from '@ds/components/PosterApp';
import { Section } from '@ds/components/Section';
import type { TextBadgeVariant } from '@ds/components/TextBadge';
import type { Color, ComponentVariants, ImagePath, PropMeta, Range, Text } from '@ds/components/types';

type RecommendationItem = {
    imageSrc: ImagePath;
    title: Text;
    metadata?: Text;
    rating?: Text;
    textBadgeText?: Text;
    textBadgeVariant?: TextBadgeVariant;
    ageValue?: '0+' | '6+' | '12+' | '16+' | '18+';
};

type CandidateRecommendationGridProps = {
    header?: Text;
    items?: RecommendationItem[];
    onItemClick?: (item: RecommendationItem, index: number) => void;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

const recommendationGridDefaultItems: RecommendationItem[] = [
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content',
        title: 'Dune: Part Two',
        metadata: '2024, Sci-fi',
        rating: '8.5',
        textBadgeText: 'New',
        textBadgeVariant: 'success',
        ageValue: '12+',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content',
        title: 'Everything Everywhere All at Once',
        metadata: '2022, Comedy',
        rating: '7.8',
        ageValue: '18+',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_af82ae4a5abd47f4a81d010182a6d66b/content',
        title: 'The White Lotus',
        metadata: '3\u00a0seasons, Drama',
        rating: '8.0',
        textBadgeText: 'Hit',
        textBadgeVariant: 'brand',
        ageValue: '18+',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d6395cbc7e9c4bd79ee612d85a4b06b7/content',
        title: 'The Wild Robot',
        metadata: '2024, Family',
        rating: '8.2',
        ageValue: '6+',
    },
];

const SNIPPET = [
    'flex w-full min-w-0 flex-col gap-2 rounded-lg text-left font-sans',
    'cursor-pointer tap-highlight-transparent active:opacity-56',
    'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-text-base-primary',
].join(' ');

/** One tap target: poster, title and metadata line. Private to the grid. */
const RecommendationSnippet = ({ item, onClick }: { item: RecommendationItem; onClick: () => void }) => {
    const metadataId = useId();
    const hasMetadata = Boolean(item.rating || item.metadata);

    return (
        <button
            type="button"
            className={SNIPPET}
            aria-label={item.title}
            aria-describedby={hasMetadata ? metadataId : undefined}
            onClick={onClick}
        >
            <div className="w-full min-w-0 *:w-full *:min-w-0">
                <PosterApp
                    imageSrc={item.imageSrc}
                    alt=""
                    showTextBadge={Boolean(item.textBadgeText)}
                    textBadgeText={item.textBadgeText}
                    textBadgeVariant={item.textBadgeVariant}
                    showSubscriptionBadge={false}
                    showAgeBadge={Boolean(item.ageValue)}
                    ageBadgeValue={item.ageValue}
                />
            </div>
            <div className="flex w-full min-w-0 flex-col gap-0.5 px-1 pb-2">
                <span className="line-clamp-2 text-body font-medium text-text-base-primary-strong">{item.title}</span>
                {hasMetadata && (
                    <div id={metadataId} className="flex w-full min-w-0 items-center gap-1 text-caption">
                        {item.rating && (
                            <>
                                <GradeIcon name="rating_solid" size={12} />
                                <span className="shrink-0 font-medium text-text-base-primary-strong">{item.rating}</span>
                            </>
                        )}
                        {item.metadata && (
                            <span className="min-w-0 truncate font-regular text-text-base-tertiary">{item.metadata}</span>
                        )}
                    </div>
                )}
            </div>
        </button>
    );
};

/**
 * Section. A vertical two-column list of recommended films and series: poster, title and metadata under each, with an optional heading; not a sideways shelf and not a posters-only grid.
 * Omit header to continue the same list after another block: no heading, no empty space. Do not confuse it with SimilarContent (three columns, posters only) or with PosterShelf (scrolls sideways).
 * Copy one of these:
 * - First row with heading — <CandidateRecommendationGrid header="Recommended for you" items={[ {imageSrc: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content', title: 'Dune: Part Two', metadata: '2024, Sci-fi', rating: '8.5', textBadgeText: 'New', textBadgeVariant: 'success', ageValue: '12+'}, {imageSrc: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content', title: 'Everything Everywhere All at Once', metadata: '2022, Comedy', rating: '7.8', ageValue: '18+'}, ]} />.
 * - Continuation · no heading — <CandidateRecommendationGrid items={[ {imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content', title: 'Interstellar', metadata: '2014, Sci-fi', rating: '8.7', ageValue: '12+'}, {imageSrc: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content', title: 'Wednesday', metadata: '2 seasons, Mystery', rating: '8.0', ageValue: '16+'}, ]} />.
 * @labels ivi, section, candidate
 */
const CandidateRecommendationGrid = ({
    header,
    items = recommendationGridDefaultItems,
    onItemClick,
    spacingTop = 0,
    spacingBottom = 4,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Small',
    className,
    ariaLabelledBy,
}: CandidateRecommendationGridProps) => {
    const headerId = useId();

    if (items.length === 0) return null;

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            className={className}
            ariaLabelledBy={ariaLabelledBy ?? (header ? headerId : undefined)}
        >
            {header && (
                <div id={headerId}>
                    <BlockHeader header={header} size="body-large-medium-relaxed" composition="plain" arrowMode="none" />
                </div>
            )}
            <ul role="list" className="grid grid-cols-2 items-start gap-2">
                {items.map((item, index) => (
                    <li key={`${item.title}-${index}`} className="min-w-0">
                        <RecommendationSnippet item={item} onClick={() => onItemClick?.(item, index)} />
                    </li>
                ))}
            </ul>
        </Section>
    );
};

export const candidateRecommendationGridMeta = {
    header: { hideable: true },
    items: { label: 'Titles' },
    onItemClick: { hidden: true },
    backgroundColor: { hideable: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateRecommendationGridProps>;

export const candidateRecommendationGridVariants = [
    {
        name: 'First row with heading',
        element: (
            <CandidateRecommendationGrid
                header="Recommended for you"
                items={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content',
                        title: 'Dune: Part Two',
                        metadata: '2024, Sci-fi',
                        rating: '8.5',
                        textBadgeText: 'New',
                        textBadgeVariant: 'success',
                        ageValue: '12+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content',
                        title: 'Everything Everywhere All at Once',
                        metadata: '2022, Comedy',
                        rating: '7.8',
                        ageValue: '18+',
                    },
                ]}
            />
        ),
    },
    {
        name: 'Continuation · no heading',
        element: (
            <CandidateRecommendationGrid
                items={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
                        title: 'Interstellar',
                        metadata: '2014, Sci-fi',
                        rating: '8.7',
                        ageValue: '12+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content',
                        title: 'Wednesday',
                        metadata: '2\u00a0seasons, Mystery',
                        rating: '8.0',
                        textBadgeText: 'Hit',
                        textBadgeVariant: 'brand',
                        ageValue: '16+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content',
                        title: 'The Green Mile',
                        metadata: '1999, Drama',
                        rating: '9.1',
                        ageValue: '16+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_680b47003b9b46c1a373a9f6dcd831fe/content',
                        title: 'Your Name',
                        metadata: '2016, Anime',
                        rating: '8.4',
                        ageValue: '12+',
                    },
                ]}
            />
        ),
    },
    {
        name: 'Without badges and ratings',
        element: (
            <CandidateRecommendationGrid
                header="Recommended for you"
                items={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
                        title: 'Oppenheimer',
                        metadata: '2023, Biography',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_a69130016f3440afba6bff7797ea8f37/content',
                        title: 'The Wolf of Wall Street',
                        metadata: '2013, Comedy',
                    },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const PREVIEW_CONTINUATION: RecommendationItem[] = [
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
        title: 'Interstellar',
        metadata: '2014, Sci-fi',
        rating: '8.7',
        ageValue: '12+',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content',
        title: 'Wednesday',
        metadata: '2\u00a0seasons, Mystery',
        rating: '8.0',
        textBadgeText: 'Hit',
        textBadgeVariant: 'brand',
        ageValue: '16+',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_a69130016f3440afba6bff7797ea8f37/content',
        title: 'The Wolf of Wall Street',
        metadata: '2013, Comedy',
        ageValue: '18+',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
        title: 'Oppenheimer',
    },
];

const PreviewGroup = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="px-4 text-callout font-medium text-text-base-tertiary">{title}</span>
        {children}
    </div>
);

const Preview = () => {
    const [chosenTitle, setChosenTitle] = useState('');

    return (
        <div className="flex flex-col gap-8 bg-surface-base-page font-sans">
            <PreviewGroup title={chosenTitle ? `First row — chosen: ${chosenTitle}` : 'First row — tap a title'}>
                <CandidateRecommendationGrid
                    header="Recommended for you"
                    items={recommendationGridDefaultItems.slice(0, 2)}
                    onItemClick={(item) => setChosenTitle(item.title)}
                />
            </PreviewGroup>
            <PreviewGroup title="Continuation — no heading, optional rating and metadata">
                <CandidateRecommendationGrid items={PREVIEW_CONTINUATION} onItemClick={(item) => setChosenTitle(item.title)} />
            </PreviewGroup>
        </div>
    );
};

export { CandidateRecommendationGrid };
export { Preview as CandidateRecommendationGridPreview };
