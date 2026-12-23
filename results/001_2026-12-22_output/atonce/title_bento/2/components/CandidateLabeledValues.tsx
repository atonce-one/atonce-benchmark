import type { ReactNode } from 'react';
import { QualityIcon } from '@ds/components/QualityIcon';
import { RatingPlate } from '@ds/components/RatingPlate';
import { TextBadge } from '@ds/components/TextBadge';
import type { ComponentVariants, Multiline, PropMeta, Text } from '@ds/components/types';

type LabeledValuesLayout = 'inline' | 'stacked';

type LabeledValuesItem = {
    label: Text;
    note?: Text;
    value?: Multiline;
    marks?: ReactNode;
};

type CandidateLabeledValuesProps = {
    layout?: LabeledValuesLayout;
    items?: LabeledValuesItem[];
    className?: Text;
};

const ROW_CLASS: Record<LabeledValuesLayout, string> = {
    inline: 'flex items-center justify-between gap-3',
    stacked: 'flex flex-col gap-0.5',
};

const LABEL_CLASS: Record<LabeledValuesLayout, string> = {
    inline: 'text-caption font-medium text-text-base-tertiary',
    stacked: 'text-caption font-regular text-text-base-tertiary',
};

const VALUE_CLASS: Record<LabeledValuesLayout, string> = {
    inline: 'text-right text-body text-text-base-primary',
    stacked: 'text-body text-text-base-primary',
};

const MARKS_CLASS: Record<LabeledValuesLayout, string> = {
    inline: 'flex flex-wrap items-center justify-end gap-1',
    stacked: 'flex flex-wrap items-center gap-1',
};

const DEFAULT_ITEMS: LabeledValuesItem[] = [
    { label: 'Ivi', note: '54K\u00a0votes', marks: <RatingPlate rating={8.7} source="ivi" size="36" /> },
    { label: 'Kinopoisk', note: '812K\u00a0votes', marks: <RatingPlate rating={8.2} source="kinopoisk" size="36" /> },
    { label: 'IMDb', note: '1.1M\u00a0votes', marks: <RatingPlate rating={7.7} source="imdb" size="36" /> },
];

const hasMarks = (marks: ReactNode) =>
    marks !== undefined &&
    marks !== null &&
    typeof marks !== 'boolean' &&
    marks !== '' &&
    !(Array.isArray(marks) && marks.length === 0);

const hasContent = ({ value, marks }: LabeledValuesItem) => hasMarks(marks) || Boolean(value?.trim());

/**
 * Part, not a section. A compact description list of label and value pairs about a title; not a settings row and not the full-width languages table.
 * It draws no plate, padding or heading: put it inside a tile that owns them. A value is text that wraps, or marks (score chips, quality badges) in a wrapping row. A row without a value is hidden.
 * Rows spread over the free height when the tile is a stretched flex column. Do not replace InfoLanguagesSubtitlesQuality with it on a full-width page block.
 * Layouts: inline (label left, value right), stacked (label above the value, for narrow tiles).
 * Copy one of these:
 * - Ratings · inline — <CandidateLabeledValues layout="inline" items={[{ label: 'Kinopoisk', note: '812K votes', marks: <RatingPlate rating={8.2} source="kinopoisk" size="36" /> }]} />.
 * - Facts · stacked — <CandidateLabeledValues layout="stacked" items={[{ label: 'Country', value: 'USA, Canada' }, { label: 'Director', value: 'Denis Villeneuve' }]} />.
 * - Quality marks · stacked — <CandidateLabeledValues layout="stacked" items={[{ label: 'Quality', marks: <><TextBadge variant="selected" size="medium" rounding="square" paddingX="narrow" label="4K" /><TextBadge variant="selected" size="medium" rounding="square" paddingX="narrow" label="HDR" /></> }]} />.
 * @labels ivi, component, candidate
 */
const CandidateLabeledValues = ({
    layout = 'inline',
    items = DEFAULT_ITEMS,
    className = '',
}: CandidateLabeledValuesProps) => {
    const rows = items.filter(hasContent);

    if (rows.length === 0) {
        return null;
    }

    return (
        <dl className={`flex h-full w-full min-w-0 flex-1 flex-col justify-between gap-3 font-sans font-regular ${className}`}>
            {rows.map(({ label, note, value, marks }, index) => (
                <div key={index} className={ROW_CLASS[layout]}>
                    <dt className="flex flex-col">
                        <span className={LABEL_CLASS[layout]}>{label}</span>
                        {note ? <span className="text-caption font-regular text-text-base-tertiary">{note}</span> : null}
                    </dt>
                    {hasMarks(marks) ? (
                        <dd className={MARKS_CLASS[layout]}>{marks}</dd>
                    ) : (
                        <dd className={VALUE_CLASS[layout]}>{value}</dd>
                    )}
                </div>
            ))}
        </dl>
    );
};

export const candidateLabeledValuesMeta = {
    items: { label: 'Rows' },
    className: { hidden: true },
} satisfies PropMeta<CandidateLabeledValuesProps>;

export const candidateLabeledValuesVariants = [
    {
        name: 'Ratings · inline',
        element: (
            <CandidateLabeledValues
                layout="inline"
                items={[
                    { label: 'Ivi', note: '54K\u00a0votes', marks: <RatingPlate rating={8.7} source="ivi" size="36" /> },
                    { label: 'Kinopoisk', note: '812K\u00a0votes', marks: <RatingPlate rating={8.2} source="kinopoisk" size="36" /> },
                    { label: 'IMDb', note: '1.1M\u00a0votes', marks: <RatingPlate rating={7.7} source="imdb" size="36" /> },
                ]}
            />
        ),
    },
    {
        name: 'Facts · stacked',
        element: (
            <CandidateLabeledValues
                layout="stacked"
                items={[
                    { label: 'Country', value: 'USA, Canada' },
                    { label: 'Director', value: 'Denis Villeneuve' },
                    { label: 'Languages', value: 'Russian, English, Original' },
                    { label: 'Subtitles', value: 'Russian, English' },
                    {
                        label: 'Quality',
                        marks: (
                            <>
                                <TextBadge variant="selected" size="medium" rounding="square" paddingX="narrow" label="4K" />
                                <TextBadge variant="selected" size="medium" rounding="square" paddingX="narrow" label="HDR" />
                                <TextBadge variant="selected" size="medium" rounding="square" paddingX="narrow" label="5.1" />
                            </>
                        ),
                    },
                ]}
            />
        ),
    },
    {
        name: 'Text values · inline',
        element: (
            <CandidateLabeledValues
                layout="inline"
                items={[
                    { label: 'Country', value: 'USA, Canada' },
                    { label: 'Director', value: 'Denis Villeneuve' },
                    { label: 'Subtitles', value: 'Russian, English' },
                ]}
            />
        ),
    },
    {
        name: 'Quality icons · stacked',
        element: (
            <CandidateLabeledValues
                layout="stacked"
                items={[
                    { label: 'Languages', value: 'Russian, English' },
                    {
                        label: 'Quality',
                        marks: (
                            <>
                                <QualityIcon name="4k" size={32} />
                                <QualityIcon name="hdr" size={32} />
                                <QualityIcon name="5_1" size={32} />
                            </>
                        ),
                    },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const PreviewHeading = ({ title }: { title: Text }) => (
    <span className="font-sans text-callout leading-preview-label font-medium text-text-base-tertiary">{title}</span>
);

const PreviewTile = ({ children }: { children: ReactNode }) => (
    <div className="flex min-w-0 flex-col rounded-lg bg-surface-base-plate p-3">{children}</div>
);

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-4">
        <div className="flex flex-col gap-3">
            <PreviewHeading title="Two narrow tiles, rows spread over the height" />
            <div className="grid grid-cols-2 gap-2">
                <PreviewTile>{candidateLabeledValuesVariants[0].element}</PreviewTile>
                <PreviewTile>{candidateLabeledValuesVariants[1].element}</PreviewTile>
            </div>
        </div>

        <div className="flex flex-col gap-3">
            <PreviewHeading title="Inline text and quality icons" />
            <div className="grid grid-cols-2 gap-2">
                <PreviewTile>{candidateLabeledValuesVariants[2].element}</PreviewTile>
                <PreviewTile>{candidateLabeledValuesVariants[3].element}</PreviewTile>
            </div>
        </div>

        <div className="flex flex-col gap-3">
            <PreviewHeading title="Missing director, row hidden" />
            <PreviewTile>
                <CandidateLabeledValues
                    layout="inline"
                    items={[
                        { label: 'Country', value: 'USA, Canada' },
                        { label: 'Director', value: '' },
                        { label: 'Languages', value: 'Russian, English, Original' },
                    ]}
                />
            </PreviewTile>
        </div>
    </div>
);

export { CandidateLabeledValues };
export { Preview as CandidateLabeledValuesPreview };
