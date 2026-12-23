import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Actors } from '@ds/components/Actors';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { GradeIcon } from '@ds/components/GradeIcon';
import { PosterApp } from '@ds/components/PosterApp';
import { RatingPlate } from '@ds/components/RatingPlate';
import { Section } from '@ds/components/Section';
import { Series } from '@ds/components/Series';
import { TextBadge } from '@ds/components/TextBadge';
import type { Color, ComponentVariants, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type BentoTileSize = 'full' | 'half' | 'halfTall';
type BentoContentLayout = 'stack' | 'twoColumns' | 'threeColumns' | 'rail';
type BentoTextLines = 1 | 2 | 3;

type BentoTile = {
    size?: BentoTileSize;
    title?: Text;
    text?: Multiline;
    textLines?: BentoTextLines;
    contentLayout?: BentoContentLayout;
    content?: ReactNode;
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
    className?: Text;
    ariaLabelledBy?: Text;
};

type IndexedTile = { tile: BentoTile; index: number };

// The rail cancels the tile padding, so it scrolls to the tile's edges and the tile radius clips it.
const CONTENT_LAYOUT_CLASS: Record<BentoContentLayout, string> = {
    stack: 'flex flex-col gap-2',
    twoColumns: 'grid grid-cols-2 items-start gap-2 *:min-w-0',
    threeColumns: 'grid grid-cols-3 items-start gap-2 *:w-full *:min-w-0',
    rail: '-mx-3 flex flex-row items-start gap-2 overflow-x-auto px-3 scrollbar-none *:shrink-0',
};

const TEXT_LINES_CLASS: Record<BentoTextLines, string> = {
    1: 'line-clamp-1',
    2: 'line-clamp-2',
    3: 'line-clamp-3',
};

// Full tiles take a row of their own; consecutive half tiles share one two-column grid.
// A half tile left without a neighbour gets its own row, so the grid has no hole.
const toRows = (tiles: BentoTile[]) => {
    const rows: IndexedTile[][] = [];
    let halves: IndexedTile[] = [];
    const flush = () => {
        if (halves.length === 0) return;
        const cells = halves.reduce((sum, { tile }) => sum + (tile.size === 'halfTall' ? 2 : 1), 0);
        const lastIsAlone = halves.length > 2 && cells % 2 === 1 && halves[halves.length - 1]?.tile.size === 'half';
        if (lastIsAlone) {
            rows.push(halves.slice(0, -1), halves.slice(-1));
        } else {
            rows.push(halves);
        }
        halves = [];
    };
    tiles.forEach((tile, index) => {
        if (tile.size === 'half' || tile.size === 'halfTall') {
            halves.push({ tile, index });
        } else {
            flush();
            rows.push([{ tile, index }]);
        }
    });
    flush();
    return rows;
};

type TileTextProps = {
    text: Multiline;
    textLines?: BentoTextLines;
    expandLabel: Text;
    collapseLabel: Text;
};

const TileText = ({ text, textLines, expandLabel, collapseLabel }: TileTextProps) => {
    const textId = useId();
    const textRef = useRef<HTMLParagraphElement>(null);
    const [expanded, setExpanded] = useState(false);
    const [overflowing, setOverflowing] = useState(true);

    // The control is useful only when the clamp really hides something.
    useEffect(() => {
        const node = textRef.current;
        if (!node || !textLines || expanded) return undefined;
        const measure = () => setOverflowing(node.scrollHeight > node.clientHeight + 1);
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(node);
        return () => observer.disconnect();
    }, [text, textLines, expanded]);

    return (
        <div className="flex min-w-0 flex-col items-start gap-1">
            <p
                ref={textRef}
                id={textId}
                className={`w-full break-words text-body-relaxed text-text-base-secondary ${textLines && !expanded ? TEXT_LINES_CLASS[textLines] : ''}`}
            >
                {text}
            </p>
            {textLines && overflowing && (
                <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={textId}
                    onClick={() => setExpanded((value) => !value)}
                    className="-my-3 cursor-pointer py-3 text-left text-caption font-medium text-text-base-primary transition-opacity tap-highlight-transparent active:opacity-72"
                >
                    {expanded ? collapseLabel : expandLabel}
                </button>
            )}
        </div>
    );
};

const defaultTiles: BentoTile[] = [
    {
        size: 'full',
        content: (
            <>
                <BlockHeader
                    header="Dune: Part Two"
                    size="section"
                    composition="subheader"
                    subheader={'2024, sci-fi, adventure, 12+, 2\u00a0h 46\u00a0min'}
                />
                <Button style="primary" size={48} label="Watch" fullWidth />
            </>
        ),
    },
    {
        size: 'full',
        title: 'Synopsis',
        text: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, he must prevent a terrible future only he can foresee.',
        textLines: 3,
    },
    {
        size: 'halfTall',
        title: 'Cast and crew',
        contentLayout: 'twoColumns',
        content: (
            <>
                <Actors name="Timothée" surname="Chalamet" quantity="Actor" photoUrl="/api/v0/assets/by-global-id/gid_asset_837e384150564f73b8c753b27182e583/content" />
                <Actors name="Zendaya" surname="Coleman" quantity="Actor" photoUrl="/api/v0/assets/by-global-id/gid_asset_890de3e197264475a36e0e51499d9e8d/content" />
                <Actors name="Rebecca" surname="Ferguson" quantity="Actor" photoUrl="/api/v0/assets/by-global-id/gid_asset_4193031c9f5d4784965eb39f7d351b76/content" />
                <Actors name="Javier" surname="Bardem" quantity="Actor" photoUrl="/api/v0/assets/by-global-id/gid_asset_9402785547034a359b83712d14cabeb6/content" />
            </>
        ),
    },
    {
        size: 'half',
        title: 'Ratings',
        contentLayout: 'twoColumns',
        content: (
            <>
                <div className="flex flex-col items-start gap-1">
                    <RatingPlate rating={8.7} source="ivi" size="48" />
                    <span className="text-footnote text-text-base-secondary">ivi</span>
                </div>
                <div className="flex flex-col items-start gap-1">
                    <RatingPlate rating={8.5} source="imdb" size="48" />
                    <span className="text-footnote text-text-base-secondary">IMDb</span>
                </div>
            </>
        ),
    },
    {
        size: 'half',
        title: 'Details',
        content: (
            <>
                <dl className="flex flex-col gap-2 text-caption">
                    <div>
                        <dt className="text-text-base-tertiary">Country</dt>
                        <dd className="text-text-base-primary">USA, Canada</dd>
                    </div>
                    <div>
                        <dt className="text-text-base-tertiary">Director</dt>
                        <dd className="text-text-base-primary">Denis Villeneuve</dd>
                    </div>
                </dl>
                <div className="flex flex-wrap gap-1">
                    <TextBadge variant="plate" label="4K" />
                    <TextBadge variant="plate" label="HDR" />
                </div>
            </>
        ),
    },
    {
        size: 'full',
        title: 'Trailers and extras',
        contentLayout: 'rail',
        content: (
            <>
                <Series type="trailer" title="Trailer" duration={'3\u00a0min'} posterUrl="/api/v0/assets/by-global-id/gid_asset_e6625e9b731d46ef8777611e32ae2c3a/content" />
                <Series type="trailer" title="Teaser" duration={'1\u00a0min'} posterUrl="/api/v0/assets/by-global-id/gid_asset_3e83754219cc4217a9cdfe3d3613d23a/content" />
                <Series type="trailer" title="Behind the scenes" duration={'5\u00a0min'} posterUrl="/api/v0/assets/by-global-id/gid_asset_e1f0aa44113a467ab9fb647985a39192/content" />
            </>
        ),
    },
    {
        size: 'full',
        contentLayout: 'twoColumns',
        content: (
            <>
                <Button style="secondaryOverlay" size={40} iconMode="withIcon" icon={<DefaultIcon name="favorite" size={20} />} label="Add to list" fullWidth />
                <Button style="secondaryOverlay" size={40} iconMode="withIcon" icon={<DefaultIcon name="download" size={20} />} label="Download" fullWidth />
                <Button style="secondaryOverlay" size={40} iconMode="withIcon" icon={<DefaultIcon name="share" size={20} />} label="Share" fullWidth />
                <Button style="secondaryOverlay" size={40} iconMode="withIcon" icon={<GradeIcon name="rating" size={20} />} label="Rate" fullWidth />
            </>
        ),
    },
    {
        size: 'full',
        title: 'Similar titles',
        contentLayout: 'threeColumns',
        content: (
            <>
                <PosterApp width={107} alt="Interstellar" imageSrc="/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content" />
                <PosterApp width={107} alt="Fallout" imageSrc="/api/v0/assets/by-global-id/gid_asset_c9b1c0f6167e42fea51c37e119ea2d94/content" />
                <PosterApp width={107} alt="The Matrix" imageSrc="/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content" />
            </>
        ),
    },
];

/**
 * Section. A two-column bento grid of content tiles in full, half and tall half sizes; not a poster shelf and not the quick-action grid.
 * It owns the gap, the plate, the radius and the padding of every tile. Put parts in a tile, never another section or a plate. Do not confuse it with QuickActionGrid, whose tiles are action planks.
 * Sizes: full, half, halfTall (as tall as the two half tiles beside it). Content layouts: stack, twoColumns, threeColumns (posters), rail (sideways scroll to the tile's edges).
 * Copy one of these:
 * - Title detail · mixed sizes — <CandidateBentoGrid />.
 * - Clamped text — <CandidateBentoGrid tiles={[ {size: 'full', title: 'Synopsis', text: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.', textLines: 2}, ]} />.
 * - Half neighbours — <CandidateBentoGrid tiles={[ {size: 'half', title: 'Director', text: 'Denis Villeneuve'}, {size: 'half', title: 'Audio', text: 'English, Russian, French'}, ]} />.
 * - Poster columns — <CandidateBentoGrid tiles={[ {size: 'full', title: 'Similar titles', contentLayout: 'threeColumns', content: <><PosterApp width={107} imageSrc="…" /><PosterApp width={107} imageSrc="…" /><PosterApp width={107} imageSrc="…" /></>}, ]} />.
 * @labels ivi, section, candidate
 */
const CandidateBentoGrid = ({
    tiles = defaultTiles,
    expandLabel = 'Show more',
    collapseLabel = 'Show less',
    spacingTop = 2,
    spacingBottom = 6,
    sidePadding = 'Default',
    className = '',
    ...sectionProps
}: CandidateBentoGridProps) => (
    <Section
        {...sectionProps}
        spacingTop={spacingTop}
        spacingBottom={spacingBottom}
        sidePadding={sidePadding}
        gap="None"
        className={className}
    >
        <div className="flex min-w-0 flex-col gap-2 font-sans">
            {toRows(tiles).map((row) => (
                <div key={row[0]?.index} className={`grid items-stretch gap-2 ${row.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                    {row.map(({ tile, index }) => (
                        <div
                            key={index}
                            role={tile.title ? 'group' : undefined}
                            aria-label={tile.title || undefined}
                            className={`flex min-w-0 flex-col gap-2 overflow-hidden rounded-lg bg-surface-base-plate p-3 ${row.length > 2 && tile.size === 'halfTall' ? 'row-span-2' : ''}`}
                        >
                            {tile.title && (
                                <div className="min-w-0">
                                    <BlockHeader header={tile.title} size="body-large-medium" composition="plain" arrowMode="none" />
                                </div>
                            )}
                            {tile.text && (
                                <TileText text={tile.text} textLines={tile.textLines} expandLabel={expandLabel} collapseLabel={collapseLabel} />
                            )}
                            {tile.content && <div className={CONTENT_LAYOUT_CLASS[tile.contentLayout ?? 'stack']}>{tile.content}</div>}
                        </div>
                    ))}
                </div>
            ))}
        </div>
    </Section>
);

export const candidateBentoGridMeta = {
    tiles: { label: 'Tiles' },
    expandLabel: { label: 'Expand text label' },
    collapseLabel: { label: 'Collapse text label' },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateBentoGridProps>;

export const candidateBentoGridVariants = [
    { name: 'Title detail · mixed sizes', element: <CandidateBentoGrid /> },
    {
        name: 'Clamped text',
        element: (
            <CandidateBentoGrid
                tiles={[
                    {
                        size: 'full',
                        title: 'Synopsis',
                        text: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, he must prevent a terrible future only he can foresee.',
                        textLines: 2,
                    },
                ]}
            />
        ),
    },
    {
        name: 'Half neighbours · equal height',
        element: (
            <CandidateBentoGrid
                tiles={[
                    { size: 'half', title: 'Director', text: 'Denis Villeneuve' },
                    { size: 'half', title: 'Audio', text: 'English, Russian, French, German, Spanish, Italian' },
                ]}
            />
        ),
    },
    {
        name: 'Tall half · person cards',
        element: (
            <CandidateBentoGrid
                tiles={[
                    {
                        size: 'halfTall',
                        title: 'Cast',
                        contentLayout: 'twoColumns',
                        content: (
                            <>
                                <Actors name="Austin" surname="Butler" quantity="Actor" photoUrl="/api/v0/assets/by-global-id/gid_asset_b4b7bcc4c85f4bbc8dfa4174b6a01153/content" />
                                <Actors name="Florence" surname="Pugh" quantity="Actor" photoUrl="/api/v0/assets/by-global-id/gid_asset_d1a9bb718606449da92262e6ca33d817/content" />
                            </>
                        ),
                    },
                    { size: 'half', title: 'Country', text: 'USA, Canada' },
                    { size: 'half', title: 'Subtitles', text: 'English, Russian' },
                ]}
            />
        ),
    },
    {
        name: 'Rail · trailers',
        element: (
            <CandidateBentoGrid
                tiles={[
                    {
                        size: 'full',
                        title: 'Trailers and extras',
                        contentLayout: 'rail',
                        content: (
                            <>
                                <Series type="trailer" title="Clip" duration="2 min" posterUrl="/api/v0/assets/by-global-id/gid_asset_38891947e0484705a3a8da2d9ef45db6/content" />
                                <Series type="trailer" title="Featurette" duration="4 min" posterUrl="/api/v0/assets/by-global-id/gid_asset_486f83842df54b96894a33058fea4040/content" />
                                <Series type="trailer" title="Deleted scene" duration="3 min" posterUrl="/api/v0/assets/by-global-id/gid_asset_b415757a64dd45128c5f0f55ba4444c8/content" />
                            </>
                        ),
                    },
                ]}
            />
        ),
    },
    {
        name: 'Three columns · posters',
        element: (
            <CandidateBentoGrid
                tiles={[
                    {
                        size: 'full',
                        title: 'Similar titles',
                        contentLayout: 'threeColumns',
                        content: (
                            <>
                                <PosterApp width={107} alt="Oppenheimer" imageSrc="/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content" />
                                <PosterApp width={107} alt="The Last of Us" imageSrc="/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content" />
                                <PosterApp width={107} alt="Interstellar" imageSrc="/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content" />
                            </>
                        ),
                    },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="flex flex-col gap-4 bg-surface-base-page py-4 font-sans text-text-base-primary">
        {candidateBentoGridVariants.map((variant) => (
            <div key={variant.name} className="min-w-0">
                <h2 className="px-4 text-caption text-text-base-tertiary">{variant.name}</h2>
                {variant.element}
            </div>
        ))}
    </div>
);

export { CandidateBentoGrid };
export { Preview as CandidateBentoGridPreview };
