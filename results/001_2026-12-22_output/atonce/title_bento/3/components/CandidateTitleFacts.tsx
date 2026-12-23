import { QualityIcon } from '@ds/components/QualityIcon';
import type { ComponentVariants, Multiline, PropMeta, Text } from '@ds/components/types';

type TitleFactsLayout = 'stacked' | 'wide';

type TitleFactsQuality = '5_1' | '720' | '1080' | '3d' | '4k' | 'dolby_atmos' | 'dolby' | 'hd' | 'hdr10' | 'hdr10plus' | 'hdr';

type TitleFact = {
    label: Text;
    value: Multiline;
};

type CandidateTitleFactsProps = {
    layout?: TitleFactsLayout;
    facts?: TitleFact[];
    qualitiesLabel?: Text;
    qualities?: TitleFactsQuality[];
};

const FACT_CLASS: Record<TitleFactsLayout, string> = {
    stacked: 'flex flex-col gap-0.5',
    wide: 'flex items-baseline justify-between gap-4',
};

const QUALITY_CLASS: Record<TitleFactsLayout, string> = {
    stacked: 'flex flex-col gap-1',
    wide: 'flex items-center justify-between gap-4',
};

const LABEL_CLASS: Record<TitleFactsLayout, string> = {
    stacked: 'text-caption text-text-base-tertiary',
    wide: 'shrink-0 text-caption text-text-base-tertiary',
};

const VALUE_CLASS: Record<TitleFactsLayout, string> = {
    stacked: 'min-w-0 text-body text-text-base-primary',
    wide: 'min-w-0 text-right text-body text-text-base-primary',
};

const MARKS_CLASS: Record<TitleFactsLayout, string> = {
    stacked: 'flex flex-wrap items-center gap-1',
    wide: 'flex flex-wrap items-center justify-end gap-1',
};

const QUALITY_NAME: Record<TitleFactsQuality, string> = {
    '5_1': '5.1 surround sound',
    '720': '720p HD',
    '1080': '1080p Full HD',
    '3d': '3D',
    '4k': '4K Ultra HD',
    dolby_atmos: 'Dolby Atmos',
    dolby: 'Dolby',
    hd: 'HD',
    hdr10: 'HDR10',
    hdr10plus: 'HDR10+',
    hdr: 'HDR',
};

const DEFAULT_FACTS: TitleFact[] = [
    { label: 'Country', value: 'USA, Canada' },
    { label: 'Director', value: 'Denis Villeneuve' },
    { label: 'Audio', value: 'Russian, English' },
    { label: 'Subtitles', value: 'Russian, English' },
];

/**
 * Part, not a section. A compact list of title facts (country, director, languages) with a row of quality marks; not a full-width languages table and not a settings list.
 * Sits inside a tile that owns the background, radius and padding. For a standalone full-width table use InfoLanguagesSubtitlesQuality.
 * Layouts: stacked = label above value, for a narrow half-width tile; wide = label left, value right, for a full-width tile.
 * Copy one of these:
 * - Narrow tile — <CandidateTitleFacts />.
 * - Full-width tile — <CandidateTitleFacts layout="wide" />.
 * - Facts only — <CandidateTitleFacts qualities={[]} />.
 * @labels ivi, component, candidate
 */
const CandidateTitleFacts = ({
    layout = 'stacked',
    facts = DEFAULT_FACTS,
    qualitiesLabel = 'Quality',
    qualities = ['4k', 'hdr'],
}: CandidateTitleFactsProps) => {
    if (facts.length === 0 && qualities.length === 0) {
        return null;
    }

    return (
        <dl className="flex w-full flex-col gap-3 font-sans font-regular">
            {facts.map((fact, index) => (
                <div key={index} className={FACT_CLASS[layout]}>
                    <dt className={LABEL_CLASS[layout]}>{fact.label}</dt>
                    <dd className={VALUE_CLASS[layout]}>{fact.value}</dd>
                </div>
            ))}
            {qualities.length > 0 && (
                <div className={QUALITY_CLASS[layout]}>
                    <dt className={LABEL_CLASS[layout]}>{qualitiesLabel}</dt>
                    <dd className="min-w-0">
                        <ul className={MARKS_CLASS[layout]}>
                            {qualities.map((quality) => (
                                <li key={quality} className="flex shrink-0">
                                    <span role="img" aria-label={QUALITY_NAME[quality]} className="flex">
                                        <QualityIcon name={quality} />
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </dd>
                </div>
            )}
        </dl>
    );
};

export const candidateTitleFactsMeta = {
    facts: { hideable: true },
    qualitiesLabel: { label: 'Quality label' },
    qualities: { hideable: true, label: 'Quality marks' },
} satisfies PropMeta<CandidateTitleFactsProps>;

export const candidateTitleFactsVariants = [
    { name: 'Stacked · narrow tile', element: <CandidateTitleFacts /> },
    { name: 'Wide · full-width tile', element: <CandidateTitleFacts layout="wide" /> },
    {
        name: 'Stacked · long values',
        element: (
            <CandidateTitleFacts
                facts={[
                    { label: 'Country', value: 'USA, United Kingdom, Hungary' },
                    { label: 'Director', value: 'Denis Villeneuve' },
                    { label: 'Audio', value: 'Russian, English, French, German' },
                    { label: 'Subtitles', value: 'Russian, English, Kazakh' },
                ]}
                qualities={['4k', 'hdr', '5_1', 'dolby_atmos']}
            />
        ),
    },
    { name: 'Facts only', element: <CandidateTitleFacts qualities={[]} /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="flex flex-col gap-6 bg-surface-base-page p-4 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-caption text-text-base-tertiary">Stacked · half-width tiles</span>
            <div className="grid grid-cols-2 items-start gap-2">
                <div className="min-w-0 rounded-lg bg-surface-base-plate p-3">
                    <CandidateTitleFacts />
                </div>
                <div className="min-w-0 rounded-lg bg-surface-base-plate p-3">
                    <CandidateTitleFacts
                        facts={[
                            { label: 'Country', value: 'USA, United Kingdom, Hungary' },
                            { label: 'Director', value: 'Denis Villeneuve' },
                            { label: 'Audio', value: 'Russian, English, French, German' },
                            { label: 'Subtitles', value: 'Russian, English, Kazakh' },
                        ]}
                        qualities={['4k', 'hdr', '5_1', 'dolby_atmos']}
                    />
                </div>
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-caption text-text-base-tertiary">Wide · full-width tile</span>
            <div className="rounded-lg bg-surface-base-plate p-4">
                <CandidateTitleFacts layout="wide" />
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-caption text-text-base-tertiary">Facts only</span>
            <div className="rounded-lg bg-surface-base-plate p-4">
                <CandidateTitleFacts layout="wide" qualities={[]} />
            </div>
        </div>
    </div>
);

export { CandidateTitleFacts };
export { Preview as CandidateTitleFactsPreview };
