import { useEffect, useId, useRef, useState } from 'react';
import { Actors } from '@ds/components/Actors';
import { QualityIcon } from '@ds/components/QualityIcon';
import { Section } from '@ds/components/Section';
import type { Color, ComponentVariants, ImagePath, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type BentoSidePadding = 'Default' | 'None' | 'Escape';
type BentoBackground = 'Transparent' | 'Primary' | 'Secondary';
type BentoGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';

type BentoQuality = '4k' | 'hdr' | 'hdr10' | 'hdr10plus' | 'hd' | '720' | '1080' | '3d' | 'dolby' | 'dolby_atmos' | '5_1';

type BentoPerson = {
    name: Text;
    surname: Text;
    role: Text;
    photoUrl?: ImagePath;
};

type BentoFact = {
    label: Text;
    value: Multiline;
};

type SynopsisTileProps = {
    title: Text;
    text: Multiline;
    moreLabel: Text;
    lessLabel: Text;
    initiallyExpanded: boolean;
};

type CandidateTitleBentoAboutProps = {
    synopsisTitle?: Text;
    synopsis?: Multiline;
    synopsisExpanded?: boolean;
    moreLabel?: Text;
    lessLabel?: Text;
    castTitle?: Text;
    people?: BentoPerson[];
    factsTitle?: Text;
    facts?: BentoFact[];
    qualities?: BentoQuality[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: BentoSidePadding;
    background?: BentoBackground;
    backgroundColor?: Color;
    gap?: BentoGap;
    className?: Text;
    ariaLabelledBy?: Text;
};

const QUALITY_LABEL: Record<BentoQuality, string> = {
    '4k': '4K',
    hdr: 'HDR',
    hdr10: 'HDR10',
    hdr10plus: 'HDR10+',
    hd: 'HD',
    '720': '720p',
    '1080': '1080p',
    '3d': '3D',
    dolby: 'Dolby',
    dolby_atmos: 'Dolby Atmos',
    '5_1': '5.1',
};

const SYNOPSIS_LINES = 3;

const TILE_CLASS = 'flex min-w-0 flex-col rounded-lg bg-surface-base-plate p-3';
const HEADING_CLASS = 'text-body-large font-medium text-text-base-primary-strong';

const defaultSynopsis =
    'Elisabeth Sparkle, once a Hollywood star, now hosts a morning fitness show. On her fiftieth birthday she is let go for being too old. Then she hears about the Substance, a black-market serum that creates a younger, better version of herself. The rule is simple: one week for one, one week for the other, no exceptions.';

const defaultPeople: BentoPerson[] = [
    { name: 'Demi', surname: 'Moore', role: 'Actor', photoUrl: '/api/v0/assets/by-global-id/gid_asset_1070ff8999c4467d9c89f39b5c45b573/content' },
    { name: 'Margaret', surname: 'Qualley', role: 'Actor', photoUrl: '/api/v0/assets/by-global-id/gid_asset_387a368c399749e9a3d1f9664970ef3a/content' },
    { name: 'Dennis', surname: 'Quaid', role: 'Actor', photoUrl: '/api/v0/assets/by-global-id/gid_asset_18b542ce43074d449dda418cc8cb31ba/content' },
    { name: 'Gore', surname: 'Abrams', role: 'Actor', photoUrl: '/api/v0/assets/by-global-id/gid_asset_a2a7a2386cba4ea1ae998e8e4a00fea9/content' },
    { name: 'Oscar', surname: 'Lesage', role: 'Actor', photoUrl: '/api/v0/assets/by-global-id/gid_asset_a003167efc2f44ef9382b091db5fcec0/content' },
    { name: 'Christian', surname: 'Erickson', role: 'Actor', photoUrl: '/api/v0/assets/by-global-id/gid_asset_998aa84f19994c02857c426953552889/content' },
];

const defaultFacts: BentoFact[] = [
    { label: 'Country', value: 'United Kingdom, France' },
    { label: 'Director', value: 'Coralie Fargeat' },
    { label: 'Audio', value: 'English, Russian' },
    { label: 'Subtitles', value: 'English, Russian' },
];

const defaultQualities: BentoQuality[] = ['4k', 'hdr'];

const SynopsisTile = ({ title, text, moreLabel, lessLabel, initiallyExpanded }: SynopsisTileProps) => {
    const textId = useId();
    const textRef = useRef<HTMLParagraphElement>(null);
    const [expanded, setExpanded] = useState(initiallyExpanded);
    const [isLong, setIsLong] = useState(false);

    useEffect(() => {
        const node = textRef.current;
        if (!node) return;

        // scrollHeight is the full text height in both states, so one check serves collapsed and expanded.
        const measure = () => {
            const lineHeight = parseFloat(getComputedStyle(node).lineHeight);
            setIsLong(node.scrollHeight > lineHeight * SYNOPSIS_LINES + 1);
        };

        measure();
        document.fonts?.ready.then(measure);
        const observer = new ResizeObserver(measure);
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <div className={`col-span-2 ${TILE_CLASS}`}>
            {title && <h2 className={`pb-2 ${HEADING_CLASS}`}>{title}</h2>}
            <p id={textId} ref={textRef} className={`text-body text-text-base-primary ${expanded ? '' : 'line-clamp-3'}`}>
                {text}
            </p>
            {isLong && (
                <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={textId}
                    onClick={() => setExpanded((value) => !value)}
                    className="-mb-3 cursor-pointer self-start pt-2 pr-6 pb-3 text-left text-body font-medium text-text-base-secondary tap-highlight-transparent hover:text-text-base-primary active:text-text-base-primary"
                >
                    {expanded ? lessLabel : moreLabel}
                </button>
            )}
        </div>
    );
};

/**
 * Section. The reference part of a title-page bento grid: a wide synopsis tile over a cast tile and a facts tile side by side; not the cast shelf and not the languages table.
 * The synopsis expands and collapses; people and facts are static. Do not place CastAndCrew or InfoLanguagesSubtitlesQuality on the same screen.
 * Copy one of these:
 * - Default — <CandidateTitleBentoAbout />.
 * - Expanded synopsis — <CandidateTitleBentoAbout synopsisExpanded />.
 * - Without synopsis — <CandidateTitleBentoAbout synopsis="" />.
 * - Without quality marks — <CandidateTitleBentoAbout qualities={[]} />.
 * @labels ivi, section, candidate
 */
const CandidateTitleBentoAbout = ({
    synopsisTitle = 'Synopsis',
    synopsis = defaultSynopsis,
    synopsisExpanded = false,
    moreLabel = 'More',
    lessLabel = 'Less',
    castTitle = 'Cast & crew',
    people = defaultPeople,
    factsTitle = 'Facts',
    facts = defaultFacts,
    qualities = defaultQualities,
    spacingTop = 0,
    spacingBottom = 2,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className,
    ariaLabelledBy,
}: CandidateTitleBentoAboutProps) => (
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
        <div className="grid w-full grid-cols-2 items-stretch gap-2 font-sans font-regular">
            {synopsis && (
                <SynopsisTile
                    key={`${synopsisExpanded}-${synopsis}`}
                    title={synopsisTitle}
                    text={synopsis}
                    moreLabel={moreLabel}
                    lessLabel={lessLabel}
                    initiallyExpanded={synopsisExpanded}
                />
            )}

            <div className={`gap-3 ${TILE_CLASS}`}>
                <h2 className={HEADING_CLASS}>{castTitle}</h2>
                <div className="grid grid-cols-2 items-start justify-items-center gap-x-2 gap-y-3">
                    {people.map((person, index) => (
                        <Actors
                            key={index}
                            name={person.name}
                            surname={person.surname}
                            quantity={person.role}
                            photo={Boolean(person.photoUrl)}
                            photoUrl={person.photoUrl}
                        />
                    ))}
                </div>
            </div>

            <div className={`gap-3 ${TILE_CLASS}`}>
                <h2 className={HEADING_CLASS}>{factsTitle}</h2>
                <dl className="flex flex-col gap-4">
                    {facts.map((fact, index) => (
                        <div key={index} className="flex min-w-0 flex-col gap-0.5">
                            <dt className="text-caption text-text-base-tertiary">{fact.label}</dt>
                            <dd className="text-body break-words text-text-base-primary">{fact.value}</dd>
                        </div>
                    ))}
                </dl>
                {qualities.length > 0 && (
                    <div className="mt-auto flex flex-wrap items-center gap-2">
                        {qualities.map((quality) => (
                            <span key={quality} role="img" aria-label={QUALITY_LABEL[quality]} className="flex shrink-0">
                                <QualityIcon name={quality} size={32} />
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    </Section>
);

export const candidateTitleBentoAboutMeta = {
    synopsisTitle: { hideable: true },
    synopsis: { hideable: true },
    castTitle: { label: 'Cast title' },
    qualities: { label: 'Quality marks', hideable: true },
    gap: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateTitleBentoAboutProps>;

export const candidateTitleBentoAboutVariants = [
    { name: 'Default', element: <CandidateTitleBentoAbout /> },
    { name: 'Expanded synopsis', element: <CandidateTitleBentoAbout synopsisExpanded /> },
    {
        name: 'Short synopsis · no More',
        element: <CandidateTitleBentoAbout synopsis="A fading star tries a serum that creates a younger version of herself." />,
    },
    {
        name: 'Long values · person without photo',
        element: (
            <CandidateTitleBentoAbout
                people={[
                    { name: 'Coralie', surname: 'Fargeat', role: 'Director' },
                    { name: 'Demi', surname: 'Moore', role: 'Actor', photoUrl: '/api/v0/assets/by-global-id/gid_asset_1070ff8999c4467d9c89f39b5c45b573/content' },
                    { name: 'Margaret', surname: 'Qualley', role: 'Actor', photoUrl: '/api/v0/assets/by-global-id/gid_asset_387a368c399749e9a3d1f9664970ef3a/content' },
                    { name: 'Dennis', surname: 'Quaid', role: 'Actor', photoUrl: '/api/v0/assets/by-global-id/gid_asset_18b542ce43074d449dda418cc8cb31ba/content' },
                    { name: 'Edward', surname: 'Hamilton-Clark', role: 'Actor', photoUrl: '/api/v0/assets/by-global-id/gid_asset_50142c822dfe4e08ac8ae8e27c53f3e0/content' },
                    { name: 'Robin', surname: 'Greer', role: 'Actor', photoUrl: '/api/v0/assets/by-global-id/gid_asset_ba3bc5ac559644fb802107a10adb2bfb/content' },
                ]}
                facts={[
                    { label: 'Country', value: 'United Kingdom, France, United States' },
                    { label: 'Director', value: 'Coralie Fargeat' },
                    { label: 'Audio', value: 'English, Russian, French, original with commentary' },
                    { label: 'Subtitles', value: 'English, Russian, French, Kazakh' },
                ]}
                qualities={['4k', 'hdr', 'dolby_atmos', '5_1']}
            />
        ),
    },
    { name: 'Without synopsis', element: <CandidateTitleBentoAbout synopsis="" /> },
] satisfies ComponentVariants;

const PREVIEW_HEADING_CLASS = 'px-4 pb-3 text-caption text-text-base-tertiary';

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page py-6 font-sans">
        {candidateTitleBentoAboutVariants.map((variant) => (
            <div key={variant.name}>
                <p className={PREVIEW_HEADING_CLASS}>{variant.name}</p>
                {variant.element}
            </div>
        ))}
    </div>
);

export { CandidateTitleBentoAbout };
export { Preview as CandidateTitleBentoAboutPreview };
