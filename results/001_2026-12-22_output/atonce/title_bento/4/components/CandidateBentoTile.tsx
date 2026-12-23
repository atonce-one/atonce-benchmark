import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Actors } from '@ds/components/Actors';
import { Button } from '@ds/components/Button';
import { CastAndCrew } from '@ds/components/CastAndCrew';
import { PosterApp } from '@ds/components/PosterApp';
import { RatingPlate } from '@ds/components/RatingPlate';
import type { ComponentVariants, Multiline, PropMeta, Text } from '@ds/components/types';

type BentoTileSpan = 'half' | 'full';
type BentoTilePadding = 'regular' | 'flush';
type BentoTileLayout = 'stack' | 'rail' | 'two-columns' | 'three-columns';
type BentoTileMaxLines = 2 | 3 | 4;

type CandidateBentoTileProps = {
    span?: BentoTileSpan;
    padding?: BentoTilePadding;
    layout?: BentoTileLayout;
    title?: Text;
    text?: Multiline;
    maxLines?: BentoTileMaxLines;
    moreLabel?: Text;
    lessLabel?: Text;
    defaultExpanded?: boolean;
    ariaLabel?: Text;
    controls?: ReactNode;
    contentKey?: Text;
    className?: Text;
    children?: ReactNode;
};

const SPAN_CLASS: Record<BentoTileSpan, string> = {
    half: 'col-span-1',
    full: 'col-span-2',
};

const PADDING_CLASS: Record<BentoTilePadding, string> = {
    regular: 'p-3',
    flush: 'p-0',
};

/* A flush tile has no padding of its own, so its heading and text keep the shared 12px inset. */
const HEADER_INSET_CLASS: Record<BentoTilePadding, string> = {
    regular: '',
    flush: 'px-3 pt-3',
};

const CONTROLS_INSET_CLASS: Record<BentoTilePadding, string> = {
    regular: '',
    flush: 'px-3',
};

/* The rail reaches the tile edges, and its first item starts on the heading's line. */
const RAIL_INSET_CLASS: Record<BentoTilePadding, string> = {
    regular: '-mx-3 px-3',
    flush: 'px-3',
};

/* 6px keeps two 72px person cards inside a half tile on a 393px screen. */
const TWO_COLUMNS_GAP_CLASS: Record<BentoTileSpan, string> = {
    half: 'gap-x-1.5',
    full: 'gap-x-3',
};

const CLAMP_CLASS: Record<BentoTileMaxLines, string> = {
    2: 'line-clamp-2',
    3: 'line-clamp-3',
    4: 'line-clamp-4',
};

/**
 * Part, not a section. One tile of a bento grid: a rounded plate with an optional heading, clamped text and a slot for existing components; not a promo tile and not a plate with an offer.
 * It sits in a two-column grid with other tiles and fills the height of its row. Do not confuse it with BrickTile (a fixed-size navigation tile) or with Widget (an offer with one button).
 * Copy one of these:
 * - Synopsis — <CandidateBentoTile span="full" title="Synopsis" text="A team of explorers travels through a wormhole near Saturn." />.
 * - Half · two people — <CandidateBentoTile span="half" layout="two-columns" title="Cast"><Actors name="Brad" surname="Pitt" quantity="Actor" /><Actors name="Matt" surname="Damon" quantity="Actor" /></CandidateBentoTile>.
 * - Rail — <CandidateBentoTile span="full" layout="rail" title="Cast and crew">…Actors…</CandidateBentoTile>.
 * - Posters — <CandidateBentoTile span="full" layout="three-columns" title="Similar titles">…PosterApp…</CandidateBentoTile>.
 * - Flush — <CandidateBentoTile span="full" padding="flush"><CastAndCrew header="Cast and crew" /></CandidateBentoTile>.
 * @labels ivi, component, candidate
 */
const CandidateBentoTile = ({
    span = 'full',
    padding = 'regular',
    layout = 'stack',
    title,
    text,
    maxLines = 3,
    moreLabel = 'More',
    lessLabel = 'Less',
    defaultExpanded = false,
    ariaLabel,
    controls,
    contentKey,
    className = '',
    children,
}: CandidateBentoTileProps) => {
    const textId = useId();
    const textRef = useRef<HTMLParagraphElement>(null);
    const [isExpanded, setIsExpanded] = useState(defaultExpanded);
    const [isCut, setIsCut] = useState(false);

    useLayoutEffect(() => {
        const node = textRef.current;
        if (!node) return undefined;

        let isActive = true;
        // Compares the full text with the allowed lines, so it gives the same answer when expanded.
        const measure = () => {
            if (!isActive) return;
            const lineHeight = Number.parseFloat(window.getComputedStyle(node).lineHeight);
            setIsCut(node.scrollHeight > lineHeight * maxLines + 1);
        };

        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(node);
        void document.fonts?.ready.then(measure);

        return () => {
            isActive = false;
            observer.disconnect();
        };
    }, [text, maxLines]);

    const contentClass: Record<BentoTileLayout, string> = {
        stack: 'flex grow flex-col gap-3',
        rail: `flex items-start gap-2 overflow-x-auto overflow-y-hidden scrollbar-none *:shrink-0 ${RAIL_INSET_CLASS[padding]}`,
        'two-columns': `grid grow grid-cols-2 content-start gap-y-3 *:min-w-0 ${TWO_COLUMNS_GAP_CLASS[span]}`,
        'three-columns': 'grid grow grid-cols-3 content-start gap-2 *:w-full *:min-w-0',
    };

    return (
        <section
            aria-label={ariaLabel}
            className={[
                'flex h-full min-w-0 flex-col gap-3 overflow-hidden rounded-lg bg-surface-base-plate font-sans text-text-base-primary',
                SPAN_CLASS[span],
                PADDING_CLASS[padding],
                className,
            ].join(' ')}
        >
            {(title || text) && (
                <div className={`flex min-w-0 flex-col gap-2 ${HEADER_INSET_CLASS[padding]}`}>
                    {title && <h2 className="m-0 text-subtitle font-bold break-words text-text-base-primary">{title}</h2>}
                    {text && (
                        <div className="flex min-w-0 flex-col gap-1">
                            <p
                                ref={textRef}
                                id={textId}
                                className={`m-0 text-body font-regular break-words whitespace-pre-line text-text-base-secondary ${isExpanded ? '' : CLAMP_CLASS[maxLines]}`}
                            >
                                {text}
                            </p>
                            {isCut && (
                                <button
                                    type="button"
                                    aria-expanded={isExpanded}
                                    aria-controls={textId}
                                    onClick={() => setIsExpanded(!isExpanded)}
                                    className="-my-2 flex h-10 min-w-10 cursor-pointer items-center self-start text-callout font-medium text-text-base-primary tap-highlight-transparent"
                                >
                                    {isExpanded ? lessLabel : moreLabel}
                                </button>
                            )}
                        </div>
                    )}
                </div>
            )}
            {controls && <div className={`min-w-0 ${CONTROLS_INSET_CLASS[padding]}`}>{controls}</div>}
            {children &&
                (layout === 'rail' ? (
                    <div key={contentKey} role="group" aria-label={title || ariaLabel} tabIndex={0} className={contentClass.rail}>
                        {children}
                    </div>
                ) : (
                    <div className={contentClass[layout]}>{children}</div>
                ))}
        </section>
    );
};

export const candidateBentoTileMeta = {
    title: { hideable: true },
    text: { hideable: true },
    layout: { label: 'Content layout' },
    defaultExpanded: { hidden: true },
    ariaLabel: { hidden: true },
    controls: { hidden: true },
    contentKey: { hidden: true },
    className: { hidden: true },
    children: { hidden: true },
} satisfies PropMeta<CandidateBentoTileProps>;

export const candidateBentoTileVariants = [
    {
        name: 'Synopsis · clamped text',
        element: (
            <CandidateBentoTile
                span="full"
                title="Synopsis"
                text="Earth is running out of food, and a former pilot leaves his family to lead a crew through a wormhole near Saturn. On the other side are three worlds that might become a new home. Every hour there costs years on Earth, and the crew has to choose between the mission and the people waiting for them."
            />
        ),
    },
    {
        name: 'Half · two people',
        element: (
            <div className="grid grid-cols-2 gap-2">
                <CandidateBentoTile span="half" layout="two-columns" title="Cast">
                    <Actors
                        name="Brad"
                        surname="Pitt"
                        quantity="Actor"
                        photoUrl="/api/v0/assets/by-global-id/gid_asset_b91948ed072743e08c211c710f6ccb55/content"
                    />
                    <Actors
                        name="Matt"
                        surname="Damon"
                        quantity="Actor"
                        photoUrl="/api/v0/assets/by-global-id/gid_asset_bb3152b9787745aca56b145d067b8751/content"
                    />
                </CandidateBentoTile>
                <CandidateBentoTile span="half" title="Ratings">
                    <RatingPlate rating={8.7} source="ivi" size="48" />
                    <RatingPlate rating={8.6} source="imdb" size="48" />
                </CandidateBentoTile>
            </div>
        ),
    },
    {
        name: 'Rail · cast',
        element: (
            <CandidateBentoTile span="full" layout="rail" title="Cast and crew">
                <Actors
                    name="Morgan"
                    surname="Freeman"
                    quantity="Actor"
                    photoUrl="/api/v0/assets/by-global-id/gid_asset_2a3ae5007c1b4b57aaec00b1b5ba03f2/content"
                />
                <Actors
                    name="Brad"
                    surname="Pitt"
                    quantity="Actor"
                    photoUrl="/api/v0/assets/by-global-id/gid_asset_b91948ed072743e08c211c710f6ccb55/content"
                />
                <Actors
                    name="Matt"
                    surname="Damon"
                    quantity="Actor"
                    photoUrl="/api/v0/assets/by-global-id/gid_asset_bb3152b9787745aca56b145d067b8751/content"
                />
                <Actors
                    name="Tom"
                    surname="Cruise"
                    quantity="Producer"
                    photoUrl="/api/v0/assets/by-global-id/gid_asset_28676e6d91e8489fac5884b9947d26dc/content"
                />
                <Actors
                    name="Sam"
                    surname="Worthington"
                    quantity="Actor"
                    photoUrl="/api/v0/assets/by-global-id/gid_asset_ac08872db5bb4502a802ecec72056658/content"
                />
            </CandidateBentoTile>
        ),
    },
    {
        name: 'Three columns · posters',
        element: (
            <CandidateBentoTile span="full" layout="three-columns" title="Similar titles">
                <PosterApp
                    imageSrc="/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content"
                    alt="Cinema Paradiso"
                />
                <PosterApp
                    imageSrc="/api/v0/assets/by-global-id/gid_asset_07428f912e1e4116a6c04448cf795e63/content"
                    alt="Sunset Boulevard"
                />
                <PosterApp
                    imageSrc="/api/v0/assets/by-global-id/gid_asset_5eb9a322931d4fccaf4ef060eaa00c7b/content"
                    alt="Perfect Blue"
                />
            </CandidateBentoTile>
        ),
    },
    {
        name: 'Flush · content with its own insets',
        element: (
            <CandidateBentoTile span="full" padding="flush">
                <CastAndCrew
                    header="Cast and crew"
                    people={[
                        {
                            name: 'Morgan',
                            surname: 'Freeman',
                            quantity: 'Actor',
                            photoUrl: '/api/v0/assets/by-global-id/gid_asset_2a3ae5007c1b4b57aaec00b1b5ba03f2/content',
                        },
                        {
                            name: 'Brad',
                            surname: 'Pitt',
                            quantity: 'Actor',
                            photoUrl: '/api/v0/assets/by-global-id/gid_asset_b91948ed072743e08c211c710f6ccb55/content',
                        },
                    ]}
                />
            </CandidateBentoTile>
        ),
    },
] satisfies ComponentVariants;

const LONG_TEXT =
    'Earth is running out of food, and a former pilot leaves his family to lead a crew through a wormhole near Saturn. On the other side are three worlds that might become a new home. Every hour there costs years on Earth, and the crew has to choose between the mission and the people waiting for them.';

const PEOPLE = [
    { name: 'Morgan', surname: 'Freeman', quantity: 'Actor', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2a3ae5007c1b4b57aaec00b1b5ba03f2/content' },
    { name: 'Brad', surname: 'Pitt', quantity: 'Actor', photoUrl: '/api/v0/assets/by-global-id/gid_asset_b91948ed072743e08c211c710f6ccb55/content' },
    { name: 'Matt', surname: 'Damon', quantity: 'Actor', photoUrl: '/api/v0/assets/by-global-id/gid_asset_bb3152b9787745aca56b145d067b8751/content' },
    { name: 'Tom', surname: 'Cruise', quantity: 'Producer', photoUrl: '/api/v0/assets/by-global-id/gid_asset_28676e6d91e8489fac5884b9947d26dc/content' },
    { name: 'Sylvester', surname: 'Stallone', quantity: 'Director', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2c1e403fd4da4de5b3debcf266dbd5c3/content' },
    { name: 'Sam', surname: 'Worthington', quantity: 'Actor', photoUrl: '/api/v0/assets/by-global-id/gid_asset_ac08872db5bb4502a802ecec72056658/content' },
];

const POSTERS = [
    { alt: 'Cinema Paradiso', imageSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content' },
    { alt: 'Sunset Boulevard', imageSrc: '/api/v0/assets/by-global-id/gid_asset_07428f912e1e4116a6c04448cf795e63/content' },
    { alt: 'Perfect Blue', imageSrc: '/api/v0/assets/by-global-id/gid_asset_5eb9a322931d4fccaf4ef060eaa00c7b/content' },
];

const PreviewGroup = ({ label, children }: { label: Text; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="font-sans text-callout font-medium text-text-base-tertiary">{label}</span>
        <div className="grid grid-cols-2 gap-2">{children}</div>
    </div>
);

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-4">
        <PreviewGroup label="Text: cut, expanded, short">
            <CandidateBentoTile title="Synopsis" text={LONG_TEXT} />
            <CandidateBentoTile title="Synopsis" text={LONG_TEXT} defaultExpanded />
            <CandidateBentoTile span="half" title="Synopsis" text={LONG_TEXT} maxLines={4} />
            <CandidateBentoTile span="half" title="Tagline" text="Look up to the stars." />
        </PreviewGroup>
        <PreviewGroup label="Half tiles in one row">
            <CandidateBentoTile span="half" layout="two-columns" title="Cast">
                {PEOPLE.slice(1, 3).map((person) => (
                    <Actors key={person.surname} {...person} />
                ))}
            </CandidateBentoTile>
            <CandidateBentoTile span="half" title="Ratings">
                <RatingPlate rating={8.7} source="ivi" size="48" />
                <RatingPlate rating={8.6} source="imdb" size="48" />
            </CandidateBentoTile>
        </PreviewGroup>
        <PreviewGroup label="Rail">
            <CandidateBentoTile layout="rail" title="Cast and crew">
                {PEOPLE.map((person) => (
                    <Actors key={person.surname} {...person} />
                ))}
            </CandidateBentoTile>
        </PreviewGroup>
        <PreviewGroup label="Two and three columns">
            <CandidateBentoTile layout="two-columns" ariaLabel="Actions">
                <Button style="secondaryOverlay" size={40} fullWidth label="Add to list" />
                <Button style="secondaryOverlay" size={40} fullWidth label="Download" />
                <Button style="secondaryOverlay" size={40} fullWidth label="Share" />
                <Button style="secondaryOverlay" size={40} fullWidth label="Rate" />
            </CandidateBentoTile>
            <CandidateBentoTile layout="three-columns" title="Similar titles">
                {POSTERS.map((poster) => (
                    <PosterApp key={poster.alt} {...poster} />
                ))}
            </CandidateBentoTile>
        </PreviewGroup>
        <PreviewGroup label="Flush">
            <CandidateBentoTile padding="flush">
                <CastAndCrew header="Cast and crew" people={PEOPLE} />
            </CandidateBentoTile>
        </PreviewGroup>
    </div>
);

export { CandidateBentoTile };
export { Preview as CandidateBentoTilePreview };
