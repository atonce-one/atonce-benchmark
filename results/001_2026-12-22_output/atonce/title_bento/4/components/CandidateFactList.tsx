import { TextBadge } from '@ds/components/TextBadge';
import type { ComponentVariants, Multiline, PropMeta, Text } from '@ds/components/types';

type FactListLayout = 'stacked' | 'row';

export type CandidateFactListItem = {
    label: Text;
    value?: Multiline;
    badges?: Text[];
};

type CandidateFactListProps = {
    layout?: FactListLayout;
    facts?: CandidateFactListItem[];
};

const FACT_CLASS: Record<FactListLayout, string> = {
    stacked: 'flex flex-col gap-0.5',
    row: 'flex items-baseline justify-between gap-4 border-b border-border-overlay-medium pb-3 last:border-b-0 last:pb-0',
};

const LABEL_CLASS: Record<FactListLayout, string> = {
    stacked: 'text-caption text-text-base-tertiary',
    row: 'shrink-0 text-caption text-text-base-tertiary',
};

const VALUE_CLASS: Record<FactListLayout, string> = {
    stacked: 'min-w-0 break-words text-body text-text-base-primary',
    row: 'min-w-0 break-words text-right text-body text-text-base-primary',
};

const BADGES_CLASS: Record<FactListLayout, string> = {
    stacked: 'flex min-w-0 flex-wrap items-center gap-1 pt-0.5',
    row: 'flex min-w-0 flex-wrap items-center justify-end gap-1',
};

const DEFAULT_FACTS: CandidateFactListItem[] = [
    { label: 'Country', value: 'USA, Canada' },
    { label: 'Director', value: 'Denis Villeneuve' },
    { label: 'Audio', value: 'Russian, English' },
    { label: 'Subtitles', value: 'Russian, English' },
    { label: 'Quality', badges: ['4K', 'HDR', '5.1'] },
];

/**
 * Part, not a section. A compact read-only list of title facts, a small label with its value or square quality badges; not a settings row and not the full-width languages table.
 * It lives inside a tile or card that owns the surface, radius and padding. Do not confuse it with InfoLanguagesSubtitlesQuality, which is a section of its own.
 * layout is the arrangement: stacked puts the label above the value for a narrow tile, row puts the label on the left and the value on the right with thin dividers for a wide tile.
 * A fact shows badges when it has any, otherwise its value; a fact with neither is skipped. Long values wrap.
 * Copy one of these:
 * - Stacked · narrow tile — <CandidateFactList />.
 * - Row · wide tile — <CandidateFactList layout="row" />.
 * - Short list — <CandidateFactList facts={[ {label: 'Audio', value: 'Russian, English'}, {label: 'Quality', badges: ['4K', 'HDR']}, ]} />.
 * @labels ivi, component, candidate
 */
const CandidateFactList = ({ layout = 'stacked', facts = DEFAULT_FACTS }: CandidateFactListProps) => {
    const filledFacts = facts.filter((fact) => Boolean(fact.badges?.length) || Boolean(fact.value));

    if (filledFacts.length === 0) {
        return null;
    }

    return (
        <dl className="flex w-full min-w-0 flex-col gap-3 font-sans font-regular">
            {filledFacts.map((fact, index) => (
                <div key={index} className={FACT_CLASS[layout]}>
                    <dt className={LABEL_CLASS[layout]}>{fact.label}</dt>
                    {fact.badges?.length ? (
                        <dd className={BADGES_CLASS[layout]}>
                            {fact.badges.map((badge, badgeIndex) => (
                                <TextBadge key={badgeIndex} variant="selected" size="medium" rounding="square" paddingX="narrow" label={badge} />
                            ))}
                        </dd>
                    ) : (
                        <dd className={VALUE_CLASS[layout]}>{fact.value}</dd>
                    )}
                </div>
            ))}
        </dl>
    );
};

export const candidateFactListMeta = {} satisfies PropMeta<CandidateFactListProps>;

export const candidateFactListVariants = [
    { name: 'Stacked · narrow tile', element: <CandidateFactList /> },
    { name: 'Row · wide tile', element: <CandidateFactList layout="row" /> },
    {
        name: 'Stacked · long values',
        element: (
            <CandidateFactList
                facts={[
                    { label: 'Country', value: 'USA, United Kingdom, Hungary' },
                    { label: 'Audio', value: 'Russian, English, French, German, Spanish' },
                    { label: 'Quality', badges: ['4K', 'HDR', 'Full HD', '5.1', 'Dolby Atmos'] },
                ]}
            />
        ),
    },
    {
        name: 'Row · long values',
        element: (
            <CandidateFactList
                layout="row"
                facts={[
                    { label: 'Director', value: 'Denis Villeneuve' },
                    { label: 'Audio', value: 'Russian, English, French, German, Spanish, Italian' },
                    { label: 'Quality', badges: ['4K', 'HDR', 'Full HD', 'HD', '5.1', 'Dolby Atmos'] },
                ]}
            />
        ),
    },
    {
        name: 'Short list',
        element: (
            <CandidateFactList
                facts={[
                    { label: 'Audio', value: 'Russian, English' },
                    { label: 'Quality', badges: ['4K', 'HDR'] },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const LONG_FACTS: CandidateFactListItem[] = [
    { label: 'Country', value: 'USA, United Kingdom, Hungary' },
    { label: 'Director', value: 'Denis Villeneuve' },
    { label: 'Audio', value: 'Russian, English, French, German, Spanish' },
    { label: 'Quality', badges: ['4K', 'HDR', 'Full HD', '5.1', 'Dolby Atmos'] },
];

const PREVIEW_HEADING_CLASS = 'font-sans text-callout font-medium text-text-base-secondary';
const PREVIEW_TILE_CLASS = 'min-w-0 rounded-lg bg-surface-base-plate p-3';

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page px-4 py-6">
        <div className="flex flex-col gap-3">
            <span className={PREVIEW_HEADING_CLASS}>Stacked · narrow tiles, defaults and long values</span>
            <div className="grid grid-cols-2 gap-2">
                <div className={PREVIEW_TILE_CLASS}>
                    <CandidateFactList />
                </div>
                <div className={PREVIEW_TILE_CLASS}>
                    <CandidateFactList facts={LONG_FACTS} />
                </div>
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className={PREVIEW_HEADING_CLASS}>Row · wide tile</span>
            <div className={PREVIEW_TILE_CLASS}>
                <CandidateFactList layout="row" />
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className={PREVIEW_HEADING_CLASS}>Row · long values</span>
            <div className={PREVIEW_TILE_CLASS}>
                <CandidateFactList layout="row" facts={LONG_FACTS} />
            </div>
        </div>
    </div>
);

export { CandidateFactList };
export { Preview as CandidateFactListPreview };
