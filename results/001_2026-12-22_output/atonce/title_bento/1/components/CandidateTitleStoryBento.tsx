import { useEffect, useRef, useState } from 'react';
import { Avatar } from '@ds/components/Avatar';
import { Button } from '@ds/components/Button';
import { QualityIcon } from '@ds/components/QualityIcon';
import { Section } from '@ds/components/Section';
import type { Color, ComponentVariants, ImagePath, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type SynopsisLines = 3 | 4;

type QualityName = '5_1' | '720' | '1080' | '3d' | '4k' | 'dolby_atmos' | 'dolby' | 'hd' | 'hdr10' | 'hdr10plus' | 'hdr';

type StoryPerson = {
    name: Text;
    role: Text;
    imageSrc?: ImagePath;
};

type StoryFact = {
    label: Text;
    value: Text;
};

type CandidateTitleStoryBentoProps = {
    synopsisTitle?: Text;
    synopsis?: Multiline;
    synopsisLines?: SynopsisLines;
    moreLabel?: Text;
    lessLabel?: Text;
    castTitle?: Text;
    people?: StoryPerson[];
    visiblePeople?: Range<1, 12>;
    castMoreLabel?: Text;
    castLessLabel?: Text;
    factsTitle?: Text;
    facts?: StoryFact[];
    qualities?: QualityName[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

const CLAMP_CLASS: Record<SynopsisLines, string> = {
    3: 'line-clamp-3',
    4: 'line-clamp-4',
};

const QUALITY_LABEL: Record<QualityName, string> = {
    '5_1': '5.1',
    '720': '720p',
    '1080': '1080p',
    '3d': '3D',
    '4k': '4K',
    dolby_atmos: 'Dolby Atmos',
    dolby: 'Dolby',
    hd: 'HD',
    hdr10: 'HDR10',
    hdr10plus: 'HDR10+',
    hdr: 'HDR',
};

const TILE_CLASS = 'flex min-w-0 flex-col gap-3 rounded-lg bg-surface-base-plate p-4 font-sans font-regular';
const HEADING_CLASS = 'text-body font-medium wrap-anywhere text-text-base-primary';
const LABEL_CLASS = 'text-caption wrap-anywhere text-text-base-secondary';

type SynopsisTileProps = {
    title: Text;
    text: Multiline;
    lines: SynopsisLines;
    moreLabel: Text;
    lessLabel: Text;
};

const SynopsisTile = ({ title, text, lines, moreLabel, lessLabel }: SynopsisTileProps) => {
    const textRef = useRef<HTMLParagraphElement>(null);
    const [expanded, setExpanded] = useState(false);
    const [canExpand, setCanExpand] = useState(false);

    // Only the clamped paragraph can tell whether text is cut, so the last result is kept while expanded.
    useEffect(() => {
        const node = textRef.current;
        if (!node || expanded) return undefined;
        let active = true;
        const measure = () => {
            if (active) setCanExpand(node.scrollHeight > node.clientHeight + 1);
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(node);
        // A late web font changes the wrapping without changing the clamped height.
        document.fonts?.ready.then(measure);
        return () => {
            active = false;
            observer.disconnect();
        };
    }, [expanded, lines]);

    const label = expanded ? lessLabel : moreLabel;

    return (
        <div className={`${TILE_CLASS} col-span-2`}>
            {title && <h2 className={HEADING_CLASS}>{title}</h2>}
            <p
                ref={textRef}
                className={['text-body wrap-anywhere text-text-base-primary', expanded ? '' : CLAMP_CLASS[lines]].join(' ')}
            >
                {text}
            </p>
            {canExpand && (
                <div className="flex">
                    <Button
                        style="secondaryOverlay"
                        size={32}
                        label={label}
                        ariaLabel={title ? `${label}: ${title}` : label}
                        onClick={() => setExpanded(!expanded)}
                    />
                </div>
            )}
        </div>
    );
};

type CastTileProps = {
    title: Text;
    people: StoryPerson[];
    visiblePeople: number;
    moreLabel: Text;
    lessLabel: Text;
    wide: boolean;
};

const CastTile = ({ title, people, visiblePeople, moreLabel, lessLabel, wide }: CastTileProps) => {
    const [expanded, setExpanded] = useState(false);
    const limit = Math.max(1, visiblePeople);
    const shown = expanded ? people : people.slice(0, limit);
    const label = expanded ? lessLabel : moreLabel;

    return (
        <div className={[TILE_CLASS, wide ? 'col-span-2' : ''].join(' ')}>
            {title && <h2 className={HEADING_CLASS}>{title}</h2>}
            <ul className="flex flex-col gap-3">
                {shown.map((person, index) => (
                    <li key={index} className="flex items-center gap-2">
                        <span className="flex size-9 shrink-0 overflow-hidden rounded-full">
                            <Avatar
                                size="rounded-36"
                                imageSrc={person.imageSrc}
                                letter={person.name.charAt(0)}
                                alt=""
                                loading="lazy"
                                className="shrink-0"
                            />
                        </span>
                        <div className="flex min-w-0 flex-1 flex-col">
                            <span className="text-caption font-medium wrap-anywhere text-text-base-primary">{person.name}</span>
                            {person.role && <span className={LABEL_CLASS}>{person.role}</span>}
                        </div>
                    </li>
                ))}
            </ul>
            {people.length > limit && (
                <div className="mt-auto">
                    <Button
                        style="secondaryOverlay"
                        size={32}
                        fullWidth
                        label={label}
                        ariaLabel={title ? `${label}: ${title}` : label}
                        onClick={() => setExpanded(!expanded)}
                    />
                </div>
            )}
        </div>
    );
};

type FactsTileProps = {
    title: Text;
    facts: StoryFact[];
    qualities: QualityName[];
    wide: boolean;
};

const FactsTile = ({ title, facts, qualities, wide }: FactsTileProps) => (
    <div className={[TILE_CLASS, wide ? 'col-span-2' : ''].join(' ')}>
        {title && <h2 className={HEADING_CLASS}>{title}</h2>}
        {facts.length > 0 && (
            <dl className="flex flex-col gap-3">
                {facts.map((fact, index) => (
                    <div key={index} className="flex flex-col">
                        <dt className={LABEL_CLASS}>{fact.label}</dt>
                        <dd className="text-caption font-medium wrap-anywhere text-text-base-primary">{fact.value}</dd>
                    </div>
                ))}
            </dl>
        )}
        {qualities.length > 0 && (
            <div
                className="mt-auto flex flex-wrap items-center gap-2"
                role="img"
                aria-label={qualities.map((quality) => QUALITY_LABEL[quality]).join(', ')}
            >
                {qualities.map((quality) => (
                    <QualityIcon key={quality} name={quality} size={32} />
                ))}
            </div>
        )}
    </div>
);

/**
 * Section. Three bento tiles of a title page: a wide expandable synopsis above cast and crew beside reference facts; not the watch button and not the cast shelf.
 * The second part of a title page's bento grid; the next bento section continues it at the same 8px gap. Do not add CastAndCrew or InfoLanguagesSubtitlesQuality for the same title.
 * An empty synopsis, people or facts removes its tile, and a tile left alone in the row takes the full width.
 * Copy one of these:
 * - Default — <CandidateTitleStoryBento />.
 * - Short synopsis · no control — <CandidateTitleStoryBento synopsis="A stockbroker builds an empire on other people's money." />.
 * - Without quality marks — <CandidateTitleStoryBento qualities={[]} />.
 * - Facts only below the synopsis — <CandidateTitleStoryBento people={[]} />.
 * @labels ivi, section, candidate
 */
const CandidateTitleStoryBento = ({
    synopsisTitle = 'Synopsis',
    synopsis = 'New York, 1987. Jordan Belfort arrives on Wall Street as a junior broker and loses his job on Black Monday. He starts again by selling penny stocks from a Long Island garage, and within a few years his firm turns salesmen into millionaires. The parties get louder, the money gets harder to hide, and an FBI agent begins to ask where it all comes from.',
    synopsisLines = 4,
    moreLabel = 'More',
    lessLabel = 'Less',
    castTitle = 'Cast and crew',
    people = [
        {
            name: 'Martin Scorsese',
            role: 'Director',
            imageSrc: '/api/v0/assets/by-global-id/gid_asset_e6cba30cee754e2b8cd15c7babf9dc58/content',
        },
        {
            name: 'Leonardo DiCaprio',
            role: 'Actor',
            imageSrc: '/api/v0/assets/by-global-id/gid_asset_632e44517375453db7afc75852e0b310/content',
        },
        {
            name: 'Jonah Hill',
            role: 'Actor',
            imageSrc: '/api/v0/assets/by-global-id/gid_asset_26fc38dfbe644262bf3dd44807da4887/content',
        },
        {
            name: 'Margot Robbie',
            role: 'Actress',
            imageSrc: '/api/v0/assets/by-global-id/gid_asset_24807ea9fc2b48a7a86b5e7c4635b872/content',
        },
        {
            name: 'Matthew McConaughey',
            role: 'Actor',
            imageSrc: '/api/v0/assets/by-global-id/gid_asset_b5a8234bf1b54a93a97cbebb934a2050/content',
        },
        {
            name: 'Kyle Chandler',
            role: 'Actor',
            imageSrc: '/api/v0/assets/by-global-id/gid_asset_63769757a61e4275975329d6c23d1077/content',
        },
    ],
    visiblePeople = 4,
    castMoreLabel = 'Show all',
    castLessLabel = 'Show less',
    factsTitle = 'Facts',
    facts = [
        { label: 'Country', value: 'United States' },
        { label: 'Director', value: 'Martin Scorsese' },
        { label: 'Audio', value: 'English, Russian' },
        { label: 'Subtitles', value: 'English, Russian' },
    ],
    qualities = ['4k', 'hdr'],
    spacingTop = 0,
    spacingBottom = 2,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className,
    ariaLabelledBy,
}: CandidateTitleStoryBentoProps) => {
    const filledFacts = facts.filter((fact) => fact.value);
    const hasCast = people.length > 0;
    const hasFacts = filledFacts.length > 0 || qualities.length > 0;

    if (!synopsis && !hasCast && !hasFacts) return null;

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            className={className}
            ariaLabelledBy={ariaLabelledBy}
        >
            <div className="grid grid-cols-2 gap-2">
                {synopsis && (
                    <SynopsisTile
                        key={synopsis}
                        title={synopsisTitle}
                        text={synopsis}
                        lines={synopsisLines}
                        moreLabel={moreLabel}
                        lessLabel={lessLabel}
                    />
                )}
                {hasCast && (
                    <CastTile
                        title={castTitle}
                        people={people}
                        visiblePeople={visiblePeople}
                        moreLabel={castMoreLabel}
                        lessLabel={castLessLabel}
                        wide={!hasFacts}
                    />
                )}
                {hasFacts && <FactsTile title={factsTitle} facts={filledFacts} qualities={qualities} wide={!hasCast} />}
            </div>
        </Section>
    );
};

export const candidateTitleStoryBentoMeta = {
    synopsisTitle: { hideable: true, label: 'Synopsis heading' },
    synopsis: { hideable: true },
    synopsisLines: { label: 'Collapsed lines' },
    moreLabel: { label: 'Expand synopsis' },
    lessLabel: { label: 'Collapse synopsis' },
    castTitle: { hideable: true, label: 'Cast heading' },
    people: { hideable: true },
    visiblePeople: { label: 'People before expanding' },
    castMoreLabel: { label: 'Expand cast' },
    castLessLabel: { label: 'Collapse cast' },
    factsTitle: { hideable: true, label: 'Facts heading' },
    facts: { hideable: true },
    qualities: { hideable: true, label: 'Quality marks' },
    backgroundColor: { hideable: true },
    gap: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateTitleStoryBentoProps>;

export const candidateTitleStoryBentoVariants = [
    { name: 'Default', element: <CandidateTitleStoryBento /> },
    {
        name: 'Short synopsis · no control',
        element: <CandidateTitleStoryBento synopsis="A stockbroker builds an empire on other people's money." />,
    },
    {
        name: 'Long language lists',
        element: (
            <CandidateTitleStoryBento
                synopsisLines={3}
                facts={[
                    { label: 'Country', value: 'United States' },
                    { label: 'Director', value: 'Martin Scorsese' },
                    { label: 'Audio languages', value: 'English, Russian, Kazakh, Turkish, Spanish' },
                    { label: 'Subtitle languages', value: 'English, Russian, Kazakh, Turkish, Spanish, French' },
                ]}
                qualities={['4k', 'hdr', '5_1']}
            />
        ),
    },
    { name: 'Without quality marks', element: <CandidateTitleStoryBento qualities={[]} /> },
    { name: 'Facts only below the synopsis', element: <CandidateTitleStoryBento people={[]} /> },
] satisfies ComponentVariants;

const PreviewHeading = ({ title }: { title: string }) => (
    <p className="px-4 pt-6 pb-2 font-sans text-caption font-regular text-text-base-tertiary">{title}</p>
);

const Preview = () => (
    <div className="bg-surface-base-page">
        <PreviewHeading title="Default" />
        <CandidateTitleStoryBento />
        <PreviewHeading title="Short synopsis, everyone fits" />
        <CandidateTitleStoryBento
            synopsis="A stockbroker builds an empire on other people's money."
            people={[
                {
                    name: 'Martin Scorsese',
                    role: 'Director',
                    imageSrc: '/api/v0/assets/by-global-id/gid_asset_e6cba30cee754e2b8cd15c7babf9dc58/content',
                },
                {
                    name: 'Matthew McConaughey',
                    role: 'Actor',
                    imageSrc: '/api/v0/assets/by-global-id/gid_asset_b5a8234bf1b54a93a97cbebb934a2050/content',
                },
                { name: 'Terence Winter', role: 'Screenwriter' },
            ]}
        />
        <PreviewHeading title="Long language lists" />
        <CandidateTitleStoryBento
            synopsisLines={3}
            facts={[
                { label: 'Country', value: 'United States' },
                { label: 'Director', value: 'Martin Scorsese' },
                { label: 'Audio languages', value: 'English, Russian, Kazakh, Turkish, Spanish' },
                { label: 'Subtitle languages', value: 'English, Russian, Kazakh, Turkish, Spanish, French' },
            ]}
            qualities={['4k', 'hdr', '5_1']}
        />
        <PreviewHeading title="Facts only below the synopsis" />
        <CandidateTitleStoryBento people={[]} />
    </div>
);

export { CandidateTitleStoryBento };
export { Preview as CandidateTitleStoryBentoPreview };
