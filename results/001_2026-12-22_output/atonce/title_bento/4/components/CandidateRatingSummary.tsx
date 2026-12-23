import type { ReactNode } from 'react';
import { RatingPlate } from '@ds/components/RatingPlate';
import type { ComponentVariants, PropMeta, Text } from '@ds/components/types';

type CandidateRatingSummarySource = 'ivi' | 'kinopoisk' | 'imdb';

type CandidateRatingSummaryItem = {
    source: CandidateRatingSummarySource;
    rating: number;
    title?: Text;
    votesText?: Text;
};

type CandidateRatingSummaryProps = {
    source?: CandidateRatingSummarySource;
    rating?: number;
    title?: Text;
    votesText?: Text;
    sources?: CandidateRatingSummaryItem[];
    className?: Text;
};

const SOURCE_TITLE: Record<CandidateRatingSummarySource, string> = {
    ivi: 'Ivi',
    kinopoisk: 'Kinopoisk',
    imdb: 'IMDb',
};

const DEFAULT_SOURCES: CandidateRatingSummaryItem[] = [
    { source: 'kinopoisk', rating: 8.2, votesText: '86K\u00a0votes' },
    { source: 'imdb', rating: 7.7, votesText: '412K\u00a0votes' },
];

/**
 * Part, not a section. A compact read-only stack of a title's scores: a large lead plate with its source and votes, then small rows for the other sources; not the rating block with a rate button.
 * It sits inside a half-width tile and draws no surface, radius or outer padding. In a taller tile the rows spread evenly over the height.
 * Sources: ivi, kinopoisk, imdb. An omitted title falls back to the source name. Pass votesText="" to drop the lead votes and sources={[]} to leave the lead score alone.
 * Copy one of these:
 * - Three sources — <CandidateRatingSummary rating={9.3} votesText="252K votes" sources={[{ source: 'kinopoisk', rating: 8.2, votesText: '86K votes' }, { source: 'imdb', rating: 7.7, votesText: '412K votes' }]} />.
 * - Without votes — <CandidateRatingSummary rating={8.7} votesText="" sources={[{ source: 'kinopoisk', rating: 8.2 }, { source: 'imdb', rating: 7.7 }]} />.
 * - Lead score alone — <CandidateRatingSummary rating={9.3} votesText="252K votes" sources={[]} />.
 * @labels ivi, component, candidate
 */
const CandidateRatingSummary = ({
    source = 'ivi',
    rating = 9.3,
    title = SOURCE_TITLE[source],
    votesText = '252K\u00a0votes',
    sources = DEFAULT_SOURCES,
    className = '',
}: CandidateRatingSummaryProps) => (
    <div className={`flex h-full w-full min-w-0 flex-1 flex-col justify-between gap-3 font-sans ${className}`}>
        <div className="flex items-center gap-3">
            <RatingPlate size="64" source={source} rating={rating} className="shrink-0" />
            <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-body font-medium text-text-base-primary">{title}</span>
                {votesText && <span className="text-caption font-regular text-text-base-secondary">{votesText}</span>}
            </div>
        </div>
        {sources.map((item, index) => (
            <div key={`${item.source}-${index}`} className="flex items-center gap-3">
                <RatingPlate size="36" source={item.source} rating={item.rating} className="shrink-0" />
                <div className="flex min-w-0 flex-1 flex-col">
                    <span className="text-caption font-medium text-text-base-primary">{item.title ?? SOURCE_TITLE[item.source]}</span>
                    {item.votesText && <span className="text-caption font-regular text-text-base-tertiary">{item.votesText}</span>}
                </div>
            </div>
        ))}
    </div>
);

export const candidateRatingSummaryMeta = {
    source: { label: 'Lead source' },
    rating: { label: 'Lead score' },
    votesText: { label: 'Votes', hideable: true },
    sources: { label: 'Other sources', hideable: true },
    className: { hidden: true },
} satisfies PropMeta<CandidateRatingSummaryProps>;

export const candidateRatingSummaryVariants = [
    {
        name: 'Three sources · with votes',
        element: (
            <CandidateRatingSummary
                source="ivi"
                rating={9.3}
                votesText="252K votes"
                sources={[
                    { source: 'kinopoisk', rating: 8.2, votesText: '86K votes' },
                    { source: 'imdb', rating: 7.7, votesText: '412K votes' },
                ]}
            />
        ),
    },
    {
        name: 'Three sources · without votes',
        element: (
            <CandidateRatingSummary
                source="ivi"
                rating={8.7}
                votesText=""
                sources={[
                    { source: 'kinopoisk', rating: 8.2 },
                    { source: 'imdb', rating: 7.7 },
                ]}
            />
        ),
    },
    {
        name: 'Lead score alone',
        element: <CandidateRatingSummary source="ivi" rating={9.3} votesText="252K votes" sources={[]} />,
    },
    {
        name: 'Kinopoisk leads',
        element: (
            <CandidateRatingSummary
                source="kinopoisk"
                rating={8.2}
                votesText="86K votes"
                sources={[{ source: 'imdb', rating: 7.7, votesText: '412K votes' }]}
            />
        ),
    },
] satisfies ComponentVariants;

const PreviewGroup = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="font-sans text-callout leading-normal font-medium text-text-base-tertiary">{title}</span>
        <div className="grid grid-cols-2 gap-3">{children}</div>
    </div>
);

// The surface belongs to the tile around the summary, so the preview draws it here.
const PreviewTile = ({ children }: { children: ReactNode }) => <div className="rounded-lg bg-surface-base-plate p-3">{children}</div>;

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-4">
        <PreviewGroup title="With and without votes">
            <PreviewTile>
                <CandidateRatingSummary />
            </PreviewTile>
            <PreviewTile>
                <CandidateRatingSummary
                    rating={6.1}
                    votesText=""
                    sources={[
                        { source: 'kinopoisk', rating: 6.8 },
                        { source: 'imdb', rating: 6.4 },
                    ]}
                />
            </PreviewTile>
        </PreviewGroup>
        <PreviewGroup title="Lead score alone">
            <PreviewTile>
                <CandidateRatingSummary sources={[]} />
            </PreviewTile>
            <PreviewTile>
                <CandidateRatingSummary votesText="" sources={[]} />
            </PreviewTile>
        </PreviewGroup>
        <PreviewGroup title="Rows spread in a taller tile">
            <PreviewTile>
                <CandidateRatingSummary
                    source="kinopoisk"
                    rating={8.2}
                    votesText={'86K\u00a0votes'}
                    sources={[{ source: 'imdb', rating: 7.7, votesText: '412K\u00a0votes' }]}
                />
            </PreviewTile>
            <PreviewTile>
                <CandidateRatingSummary />
            </PreviewTile>
        </PreviewGroup>
    </div>
);

export { CandidateRatingSummary };
export { Preview as CandidateRatingSummaryPreview };
