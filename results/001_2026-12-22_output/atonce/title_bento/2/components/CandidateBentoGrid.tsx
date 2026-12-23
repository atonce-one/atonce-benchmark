import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Actors } from '@ds/components/Actors';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { PosterApp } from '@ds/components/PosterApp';
import { RatingPlate } from '@ds/components/RatingPlate';
import { ScrollableTabs } from '@ds/components/ScrollableTabs';
import { Section } from '@ds/components/Section';
import { Series } from '@ds/components/Series';
import { TextBadge } from '@ds/components/TextBadge';
import type { Color, ComponentVariants, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type BentoTileSize = 'full' | 'half' | 'tall';
type BentoTileArrangement = 'stack' | 'columns' | 'rail';
type BentoTileTextLines = 2 | 3 | 4 | 5 | 6;

type BentoTile = {
    title?: Text;
    size?: BentoTileSize;
    controls?: ReactNode;
    text?: Multiline;
    textLines?: BentoTileTextLines;
    arrangement?: BentoTileArrangement;
    content?: ReactNode;
    /** Rail only. A changed key remounts the scroller, so new content opens at its start. */
    contentKey?: string;
};

type CandidateBentoGridProps = {
    tiles?: BentoTile[];
    expandLabel?: Text;
    collapseLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

type TileTextProps = {
    text: Multiline;
    lines?: BentoTileTextLines;
    expandLabel: Text;
    collapseLabel: Text;
};

const TILE_SIZE_CLASS: Record<BentoTileSize, string> = {
    full: 'col-span-2',
    half: 'col-span-1',
    tall: 'col-span-1 row-span-2',
};

const TEXT_LINES_CLASS: Record<BentoTileTextLines, string> = {
    2: 'line-clamp-2',
    3: 'line-clamp-3',
    4: 'line-clamp-4',
    5: 'line-clamp-5',
    6: 'line-clamp-6',
};

const FACTS = [
    { label: 'Country', value: 'United States' },
    { label: 'Director', value: 'Ben Stiller' },
    { label: 'Subtitles', value: 'English, Russian' },
];

const defaultTiles: BentoTile[] = [
    {
        title: 'Severance',
        text: '2022, sci-fi, thriller, 18+, 2 seasons',
        content: <Button style="primary" size={48} label="Watch" iconMode="noIcon" fullWidth />,
    },
    {
        title: 'Ratings',
        size: 'half',
        arrangement: 'columns',
        content: (
            <>
                <div className="flex flex-col items-center gap-1">
                    <RatingPlate rating={8.7} source="imdb" size="48" />
                    <span className="text-caption text-text-base-secondary">IMDb</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                    <RatingPlate rating={8.9} source="ivi" size="48" />
                    <span className="text-caption text-text-base-secondary">ivi</span>
                </div>
            </>
        ),
    },
    {
        title: 'Cast',
        size: 'half',
        arrangement: 'columns',
        content: (
            <>
                <Actors
                    name="Adam"
                    surname="Scott"
                    quantity="Actor"
                    photoUrl="/api/v0/assets/by-global-id/gid_asset_f04b9642ba0c4adf9c502b86d4179dc8/content"
                />
                <Actors
                    name="Britt"
                    surname="Lower"
                    quantity="Actor"
                    photoUrl="/api/v0/assets/by-global-id/gid_asset_1759604780e64b0083ac9766c7daaab4/content"
                />
            </>
        ),
    },
    {
        title: 'Synopsis',
        text: 'Mark leads a team of office workers whose memories have been surgically divided between their work and personal lives. When a former colleague appears outside of work, he sets out to learn the truth about their job, and finds that the company he trusted hides far more than it admits.',
        textLines: 3,
    },
    {
        title: 'Details',
        size: 'tall',
        content: FACTS.map((fact) => (
            <div key={fact.label} className="flex flex-col text-caption">
                <span className="text-text-base-secondary">{fact.label}</span>
                <span className="text-text-base-primary">{fact.value}</span>
            </div>
        )),
    },
    {
        title: 'Quality',
        size: 'half',
        content: (
            <div className="flex flex-wrap gap-1">
                <TextBadge variant="plate" label="4K" />
                <TextBadge variant="plate" label="HDR" />
            </div>
        ),
    },
    { title: 'Audio', size: 'half', text: 'English, Russian' },
    {
        title: 'Episodes',
        controls: (
            <ScrollableTabs
                ariaLabel="Seasons"
                showArrows={false}
                tabs={[
                    { id: 'season-1', title: 'Season 1' },
                    { id: 'season-2', title: 'Season 2' },
                ]}
            />
        ),
        arrangement: 'rail',
        content: (
            <>
                <Series
                    type="series"
                    title="Episode 2"
                    duration="53 min"
                    posterUrl="/api/v0/assets/by-global-id/gid_asset_7cd2ed404e0c456880c1ee8d58926884/content"
                />
                <Series
                    type="series"
                    title="Episode 3"
                    duration="56 min"
                    posterUrl="/api/v0/assets/by-global-id/gid_asset_aef7f77deb4d4683ad90d15d99d05ca8/content"
                />
                <Series
                    type="series"
                    title="Episode 4"
                    duration="46 min"
                    posterUrl="/api/v0/assets/by-global-id/gid_asset_ae4e5107048c4f9c89b15e729c33977e/content"
                />
            </>
        ),
    },
    {
        title: 'Similar titles',
        arrangement: 'rail',
        content: (
            <>
                <PosterApp
                    width={104}
                    alt="Project Hail Mary"
                    imageSrc="/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content"
                />
                <PosterApp
                    width={104}
                    alt="The Green Mile"
                    imageSrc="/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content"
                />
                <PosterApp
                    width={104}
                    alt="Sunset Boulevard"
                    imageSrc="/api/v0/assets/by-global-id/gid_asset_07428f912e1e4116a6c04448cf795e63/content"
                />
                <PosterApp
                    width={104}
                    alt="Cinema Paradiso"
                    imageSrc="/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content"
                />
            </>
        ),
    },
];

// The clamp is measured only while collapsed, so the last result keeps the collapse control visible.
const TileText = ({ text, lines, expandLabel, collapseLabel }: TileTextProps) => {
    const textId = useId();
    const textRef = useRef<HTMLParagraphElement>(null);
    const [expanded, setExpanded] = useState(false);
    const [overflowing, setOverflowing] = useState(false);

    useLayoutEffect(() => {
        const node = textRef.current;
        if (!node || !lines || expanded) return undefined;
        let active = true;
        const measure = () => {
            if (active) setOverflowing(node.scrollHeight > node.clientHeight + 1);
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(node);
        void document.fonts?.ready.then(measure);
        return () => {
            active = false;
            observer.disconnect();
        };
    }, [lines, expanded]);

    return (
        <div className="flex min-w-0 flex-col items-start gap-1">
            <p
                ref={textRef}
                id={textId}
                className={`w-full text-caption break-words text-text-base-secondary ${lines && !expanded ? TEXT_LINES_CLASS[lines] : ''}`}
            >
                {text}
            </p>
            {lines && overflowing && (
                <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={textId}
                    onClick={() => setExpanded((value) => !value)}
                    className="-my-1 cursor-pointer py-1 text-left text-caption font-medium text-text-base-primary tap-highlight-transparent hover:text-text-base-secondary focus-visible:underline"
                >
                    {expanded ? collapseLabel : expandLabel}
                </button>
            )}
        </div>
    );
};

const renderContent = (content: ReactNode, arrangement: BentoTileArrangement, contentKey?: string) => {
    if (arrangement === 'rail') {
        // The scroller is 16px taller than its clipping wrapper, which keeps the scrollbar out of sight.
        return (
            <div key={contentKey} className="-mx-3 overflow-hidden">
                <div className="-mb-4 flex items-start gap-2 overflow-x-auto px-3 pb-4 *:shrink-0">{content}</div>
            </div>
        );
    }
    if (arrangement === 'columns') {
        return <div className="grid grid-cols-2 items-start gap-2 *:min-w-0">{content}</div>;
    }
    return <div className="flex min-w-0 flex-col gap-2 *:max-w-full *:min-w-0">{content}</div>;
};

/**
 * Section. A two-column bento grid of plates in full, half and tall sizes, each with an optional heading, controls row, collapsible text and a slot for parts; not a shelf and not a grid of action planks.
 * It owns the gap, radius, padding and plate colour of every tile. Put parts in a tile, never another section or a second plate. Do not confuse it with QuickActionGrid.
 * Sizes: full, half, tall (half width, two rows). Arrangements of the slot: stack, columns, rail.
 * Copy one of these:
 * - Title detail — <CandidateBentoGrid />.
 * - Collapsed text — <CandidateBentoGrid tiles={[ {title: 'Synopsis', text: 'Mark leads a team of office workers whose memories have been surgically divided between their work and personal lives.', textLines: 2}, ]} />.
 * - Half tiles · columns — <CandidateBentoGrid tiles={[ {title: 'Cast', size: 'half', arrangement: 'columns', content: <><Actors name="Adam" surname="Scott" quantity="Actor" photo={false} /><Actors name="Britt" surname="Lower" quantity="Actor" photo={false} /></>}, {title: 'Audio', size: 'half', text: 'English, Russian'}, ]} />.
 * - Rail with controls — <CandidateBentoGrid tiles={[ {title: 'Similar titles', arrangement: 'rail', controls: <ScrollableTabs tabs={[ {id: 'films', title: 'Films'}, {id: 'series', title: 'Series'}, ]} />, content: <PosterApp width={104} imageSrc="/asset-manager/ivi/ios/files/posters/the_green_mile_1999.jpg" alt="The Green Mile" />}, ]} />.
 * - Tall tile — <CandidateBentoGrid tiles={[ {title: 'Details', size: 'tall', text: 'United States, directed by Ben Stiller'}, {title: 'Audio', size: 'half', text: 'English, Russian'}, {title: 'Subtitles', size: 'half', text: 'English'}, ]} />.
 * @labels ivi, section, candidate
 */
const CandidateBentoGrid = ({
    tiles = defaultTiles,
    expandLabel = 'Show more',
    collapseLabel = 'Show less',
    spacingTop = 0,
    spacingBottom = 6,
    sidePadding = 'Default',
    background = 'Transparent',
    gap = 'None',
    ...sectionProps
}: CandidateBentoGridProps) => {
    if (tiles.length === 0) return null;

    return (
        <Section
            {...sectionProps}
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            gap={gap}
        >
            <div className="grid w-full min-w-0 grid-cols-2 items-stretch gap-2 font-sans">
                {tiles.map((tile, index) => (
                    <div
                        key={index}
                        role="group"
                        aria-label={tile.title || undefined}
                        className={`flex min-w-0 flex-col gap-2 overflow-hidden rounded-lg bg-surface-base-plate p-3 text-text-base-primary ${TILE_SIZE_CLASS[tile.size ?? 'full']}`}
                    >
                        {tile.title && (
                            <div className="min-w-0">
                                <BlockHeader header={tile.title} size="body-large-medium" composition="plain" arrowMode="none" />
                            </div>
                        )}
                        {tile.controls && <div className="min-w-0">{tile.controls}</div>}
                        {tile.text && (
                            <TileText
                                key={tile.text}
                                text={tile.text}
                                lines={tile.textLines}
                                expandLabel={expandLabel}
                                collapseLabel={collapseLabel}
                            />
                        )}
                        {tile.content && renderContent(tile.content, tile.arrangement ?? 'stack', tile.contentKey)}
                    </div>
                ))}
            </div>
        </Section>
    );
};

export const candidateBentoGridMeta = {
    tiles: { label: 'Tiles' },
    expandLabel: { label: 'Expand label' },
    collapseLabel: { label: 'Collapse label' },
    gap: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateBentoGridProps>;

export const candidateBentoGridVariants = [
    { name: 'Title detail', element: <CandidateBentoGrid /> },
    {
        name: 'Collapsed text',
        element: (
            <CandidateBentoGrid
                tiles={[
                    {
                        title: 'Synopsis',
                        text: 'Mark leads a team of office workers whose memories have been surgically divided between their work and personal lives. When a former colleague appears outside of work, he sets out to learn the truth about their job.',
                        textLines: 2,
                    },
                ]}
            />
        ),
    },
    {
        name: 'Half tiles · columns',
        element: (
            <CandidateBentoGrid
                tiles={[
                    {
                        title: 'Cast',
                        size: 'half',
                        arrangement: 'columns',
                        content: (
                            <>
                                <Actors
                                    name="Adam"
                                    surname="Scott"
                                    quantity="Actor"
                                    photoUrl="/api/v0/assets/by-global-id/gid_asset_f04b9642ba0c4adf9c502b86d4179dc8/content"
                                />
                                <Actors
                                    name="Britt"
                                    surname="Lower"
                                    quantity="Actor"
                                    photoUrl="/api/v0/assets/by-global-id/gid_asset_1759604780e64b0083ac9766c7daaab4/content"
                                />
                            </>
                        ),
                    },
                    { title: 'Audio', size: 'half', text: 'English, Russian' },
                ]}
            />
        ),
    },
    {
        name: 'Rail with controls',
        element: (
            <CandidateBentoGrid
                tiles={[
                    {
                        title: 'Similar titles',
                        arrangement: 'rail',
                        controls: (
                            <ScrollableTabs
                                showArrows={false}
                                tabs={[
                                    { id: 'films', title: 'Films' },
                                    { id: 'series', title: 'Series' },
                                ]}
                            />
                        ),
                        content: (
                            <>
                                <PosterApp
                                    width={104}
                                    alt="Project Hail Mary"
                                    imageSrc="/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content"
                                />
                                <PosterApp
                                    width={104}
                                    alt="The Green Mile"
                                    imageSrc="/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content"
                                />
                                <PosterApp
                                    width={104}
                                    alt="Sunset Boulevard"
                                    imageSrc="/api/v0/assets/by-global-id/gid_asset_07428f912e1e4116a6c04448cf795e63/content"
                                />
                                <PosterApp
                                    width={104}
                                    alt="Cinema Paradiso"
                                    imageSrc="/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content"
                                />
                            </>
                        ),
                    },
                ]}
            />
        ),
    },
    {
        name: 'Tall tile',
        element: (
            <CandidateBentoGrid
                tiles={[
                    { title: 'Details', size: 'tall', text: 'United States, directed by Ben Stiller' },
                    { title: 'Audio', size: 'half', text: 'English, Russian' },
                    { title: 'Subtitles', size: 'half', text: 'English' },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="flex flex-col gap-6 bg-surface-base-page py-6 font-sans text-text-base-primary">
        {candidateBentoGridVariants.map((variant) => (
            <div key={variant.name} className="flex min-w-0 flex-col gap-2">
                <h3 className="px-4 text-caption text-text-base-secondary">{variant.name}</h3>
                {variant.element}
            </div>
        ))}
    </div>
);

export { CandidateBentoGrid };
export { Preview as CandidateBentoGridPreview };
