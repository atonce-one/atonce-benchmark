import { useId, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { PosterApp } from '@ds/components/PosterApp';
import { Section } from '@ds/components/Section';
import type { TextBadgeVariant } from '@ds/components/TextBadge';
import type { Color, ComponentVariants, ImagePath, PropMeta, Range, Text } from '@ds/components/types';

type RecommendationAge = '0+' | '6+' | '12+' | '16+' | '18+';

type RecommendationItem = {
    id: Text;
    imageSrc: ImagePath;
    title: Text;
    subtitle: Text;
    textBadgeText?: Text;
    textBadgeVariant?: TextBadgeVariant;
    ageBadgeValue?: RecommendationAge;
    enabled?: boolean;
};

type CandidateRecommendationGridProps = {
    title?: Text;
    items?: RecommendationItem[];
    onClick?: (item: RecommendationItem) => void;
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
        id: 'project-hail-mary',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
        title: 'Project Hail Mary',
        subtitle: '2026, sci-fi',
        textBadgeText: 'New',
        textBadgeVariant: 'brand',
        ageBadgeValue: '12+',
    },
    {
        id: 'succession',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content',
        title: 'Succession',
        subtitle: '2018, drama, 4\u00A0seasons',
        ageBadgeValue: '18+',
    },
    {
        id: 'fellowship-of-the-ring',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_76084a5936cd436aaf43db96c2210a65/content',
        title: 'The Lord of the Rings: The Fellowship of the Ring',
        subtitle: '2001, fantasy',
        ageBadgeValue: '12+',
    },
    {
        id: 'your-name',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_680b47003b9b46c1a373a9f6dcd831fe/content',
        title: 'Your Name',
        subtitle: '2016, anime',
        textBadgeText: 'Hit',
        textBadgeVariant: 'success',
    },
];

/**
 * Section. A two-column feed of film and series snippets (poster, title, one metadata line) with an optional heading; not a sideways shelf and not a bare poster grid.
 * Each snippet is one button. Do not confuse it with SimilarContent, which shows posters without titles in three columns.
 * Omit title and nothing is left above the grid, so a feed split by another block can go on below it.
 * The row gap equals spacingBottom={6}: two grids stacked with spacingTop={0} read as one feed.
 * Copy one of these:
 * - First row with heading — <CandidateRecommendationGrid title="Recommended for you" items={[ {id: 'interstellar', imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content', title: 'Interstellar', subtitle: '2014, sci-fi'}, {id: 'dark-knight', imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content', title: 'The Dark Knight', subtitle: '2008, action', ageBadgeValue: '16+'}, ]} />.
 * - Continued feed without heading — <CandidateRecommendationGrid spacingTop={0} />.
 * @labels ivi, section, candidate
 */
const CandidateRecommendationGrid = ({
    title,
    items = recommendationGridDefaultItems,
    onClick,
    spacingTop = 0,
    spacingBottom = 6,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Small',
    className,
    ariaLabelledBy,
}: CandidateRecommendationGridProps) => {
    const headingId = useId();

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
            ariaLabelledBy={ariaLabelledBy ?? (title ? headingId : undefined)}
        >
            {title && (
                <div id={headingId}>
                    <BlockHeader header={title} size="body-large-medium" composition="plain" arrowMode="none" />
                </div>
            )}
            <ul role="list" className="grid grid-cols-2 gap-x-3 gap-y-6">
                {items.map((item) => (
                    <li key={item.id} className="min-w-0">
                        <button
                            type="button"
                            disabled={item.enabled === false}
                            aria-label={[item.title, item.subtitle, item.textBadgeText, item.ageBadgeValue].filter(Boolean).join(', ')}
                            onClick={() => onClick?.(item)}
                            className="flex w-full min-w-0 cursor-pointer flex-col gap-2 rounded-md text-left font-sans tap-highlight-transparent transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-base-primary active:opacity-80 disabled:cursor-default disabled:opacity-48"
                        >
                            {/* PosterApp has a fixed width of its own; the column sets it here. */}
                            <div className="w-full *:w-full *:min-w-0">
                                <PosterApp
                                    imageSrc={item.imageSrc}
                                    alt=""
                                    textBadgeText={item.textBadgeText}
                                    textBadgeVariant={item.textBadgeVariant}
                                    ageBadgeValue={item.ageBadgeValue}
                                    className="bg-surface-base-plate"
                                />
                            </div>
                            <div className="w-full min-w-0">
                                <div className="truncate text-callout font-medium text-text-base-primary">{item.title}</div>
                                <div className="truncate text-caption text-text-base-secondary">{item.subtitle}</div>
                            </div>
                        </button>
                    </li>
                ))}
            </ul>
        </Section>
    );
};

export const candidateRecommendationGridMeta = {
    title: { label: 'Heading', hideable: true },
    items: { label: 'Snippets' },
    onClick: { hidden: true },
    backgroundColor: { hideable: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateRecommendationGridProps>;

export const candidateRecommendationGridVariants = [
    {
        name: 'First row with heading',
        element: (
            <CandidateRecommendationGrid
                title="Recommended for you"
                items={[
                    {
                        id: 'interstellar',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
                        title: 'Interstellar',
                        subtitle: '2014, sci-fi',
                        textBadgeText: 'Hit',
                        textBadgeVariant: 'brand',
                    },
                    {
                        id: 'dark-knight',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content',
                        title: 'The Dark Knight',
                        subtitle: '2008, action',
                        ageBadgeValue: '16+',
                    },
                ]}
            />
        ),
    },
    { name: 'Continued without heading', element: <CandidateRecommendationGrid spacingTop={0} /> },
    {
        name: 'Long titles, no badges',
        element: (
            <CandidateRecommendationGrid
                title="Epic adventures"
                items={[
                    {
                        id: 'fellowship-of-the-ring',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_76084a5936cd436aaf43db96c2210a65/content',
                        title: 'The Lord of the Rings: The Fellowship of the Ring',
                        subtitle: '2001, fantasy, adventure, drama',
                    },
                    {
                        id: 'back-to-the-future',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cbf6208cc653403fb57a6528b98805d5/content',
                        title: 'Back to the Future',
                        subtitle: '1985, adventure',
                    },
                ]}
            />
        ),
    },
    {
        name: 'Disabled snippet',
        element: (
            <CandidateRecommendationGrid
                items={[
                    {
                        id: 'green-mile',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content',
                        title: 'The Green Mile',
                        subtitle: '1999, drama',
                        ageBadgeValue: '16+',
                    },
                    {
                        id: 'interstellar',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
                        title: 'Interstellar',
                        subtitle: '2014, sci-fi',
                        enabled: false,
                    },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const PreviewLabel = ({ text }: { text: string }) => (
    <div className="px-4 pb-3 font-sans text-callout font-medium text-text-base-tertiary">{text}</div>
);

const Preview = () => {
    const [message, setMessage] = useState('Tap a snippet');
    const handleClick = (item: RecommendationItem) => setMessage(`Opened: ${item.title}`);
    return (
        <div className="flex flex-col gap-8 bg-surface-base-page py-6">
            <div>
                <PreviewLabel text="With heading" />
                <CandidateRecommendationGrid title="Recommended for you" onClick={handleClick} />
                <div role="status" className="px-4 font-sans text-caption text-text-base-secondary">
                    {message}
                </div>
            </div>
            <div>
                <PreviewLabel text="One feed in two parts" />
                <CandidateRecommendationGrid
                    title="Recommended for you"
                    items={recommendationGridDefaultItems.slice(0, 2)}
                    onClick={handleClick}
                />
                <CandidateRecommendationGrid items={recommendationGridDefaultItems.slice(2)} onClick={handleClick} />
            </div>
            <div>
                <PreviewLabel text="Disabled" />
                <CandidateRecommendationGrid
                    items={recommendationGridDefaultItems.slice(0, 2).map((item) => ({ ...item, enabled: false }))}
                    onClick={handleClick}
                />
            </div>
        </div>
    );
};

export { CandidateRecommendationGrid };
export { Preview as CandidateRecommendationGridPreview };
