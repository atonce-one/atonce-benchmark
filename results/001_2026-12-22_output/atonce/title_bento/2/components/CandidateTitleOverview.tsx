import { useState } from 'react';
import { AgeBadge } from '@ds/components/AgeBadge';
import { Button } from '@ds/components/Button';
import { TextBadge } from '@ds/components/TextBadge';
import type { ComponentVariants, PropMeta, Text } from '@ds/components/types';

type CandidateTitleOverviewAge = '0+' | '6+' | '12+' | '16+' | '18+';
type CandidateTitleOverviewCtaState = 'idle' | 'pressed' | 'disabled';

type CandidateTitleOverviewProps = {
    title?: Text;
    year?: Text;
    duration?: Text;
    age?: CandidateTitleOverviewAge;
    genres?: Text[];
    ctaTitle?: Text;
    ctaSubtitle?: Text;
    ctaState?: CandidateTitleOverviewCtaState;
    onPlay?: () => void;
};

/**
 * Part, not a section. The key facts of a film or series for the lead tile of a bento grid: large left-aligned title, year, duration, age mark, genres and the Watch button; not the ratings and not the synopsis.
 * It draws no plate, padding or radius: the grid tile provides them. Do not confuse it with SeriesMetadataAndCta, the centred full-width section that also carries rating and synopsis.
 * Copy one of these:
 * - Series · current episode — <CandidateTitleOverview title="13th Clinical" year="2024" duration="48 min" age="18+" genres={['Drama', 'Mystery', 'Fantasy', 'Medical']} ctaSubtitle="Season 1, episode 1" />.
 * - Film · two-line title — <CandidateTitleOverview title="The Hobbit: An Unexpected Journey" year="2012" duration="2 h 49 min" age="12+" genres={['Fantasy', 'Adventure']} ctaSubtitle="" />.
 * - Disabled — <CandidateTitleOverview ctaState="disabled" ctaSubtitle="Available on 12 June" />.
 * @labels ivi, component, candidate
 */
const CandidateTitleOverview = ({
    title = '13th Clinical',
    year = '2024',
    duration = '48\u00a0min',
    age = '18+',
    genres = ['Drama', 'Mystery', 'Fantasy', 'Medical'],
    ctaTitle = 'Watch',
    ctaSubtitle = 'Season\u00a01, episode\u00a01',
    ctaState = 'idle',
    onPlay,
}: CandidateTitleOverviewProps) => (
    <div className="flex w-full min-w-0 flex-col gap-4 font-sans">
        <div className="flex w-full min-w-0 flex-col gap-3">
            <div className="flex w-full min-w-0 flex-col gap-2">
                <h1 className="text-left text-title-m font-bold wrap-anywhere text-text-base-primary">{title}</h1>
                <div className="flex items-center gap-2 text-body font-regular text-text-base-secondary">
                    {year && <span className="whitespace-nowrap">{year}</span>}
                    {duration && <span className="whitespace-nowrap">{duration}</span>}
                    <AgeBadge age={age} />
                </div>
            </div>
            {genres.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                    {genres.map((genre, index) => (
                        <li className="flex" key={index}>
                            <TextBadge variant="selected" size="medium" paddingX="narrow" rounding="square" label={genre} />
                        </li>
                    ))}
                </ul>
            )}
        </div>
        <Button
            style="primary"
            size={48}
            textAlign="center"
            fullWidth
            state={ctaState}
            label={ctaTitle}
            secondaryText={ctaSubtitle}
            onClick={onPlay}
        />
    </div>
);

export const candidateTitleOverviewMeta = {
    year: { hideable: true },
    duration: { hideable: true },
    age: { label: 'Age rating' },
    genres: { hideable: true },
    ctaTitle: { label: 'Button' },
    ctaSubtitle: { hideable: true, label: 'Button subtitle' },
    ctaState: { label: 'Button state' },
    onPlay: { hidden: true },
} satisfies PropMeta<CandidateTitleOverviewProps>;

export const candidateTitleOverviewVariants = [
    {
        name: 'Series · current episode',
        element: (
            <CandidateTitleOverview
                title="13th Clinical"
                year="2024"
                duration={'48\u00a0min'}
                age="18+"
                genres={['Drama', 'Mystery', 'Fantasy', 'Medical']}
                ctaSubtitle={'Season\u00a01, episode\u00a01'}
            />
        ),
    },
    {
        name: 'Film · two-line title',
        element: (
            <CandidateTitleOverview
                title="The Hobbit: An Unexpected Journey"
                year="2012"
                duration={'2\u00a0h 49\u00a0min'}
                age="12+"
                genres={['Fantasy', 'Adventure']}
                ctaSubtitle=""
            />
        ),
    },
    { name: 'Pressed', element: <CandidateTitleOverview ctaState="pressed" /> },
    {
        name: 'Disabled',
        element: <CandidateTitleOverview ctaState="disabled" ctaSubtitle={'Available on 12\u00a0June'} />,
    },
] satisfies ComponentVariants;

const Preview = () => {
    const [episode, setEpisode] = useState(1);
    const [playedEpisode, setPlayedEpisode] = useState(0);
    return (
        <div className="flex flex-col gap-6 bg-surface-base-page p-4 font-sans text-text-base-primary">
            <h3 className="text-body-l font-bold">Series · the button follows the current episode</h3>
            <div className="rounded-lg bg-surface-base-plate p-4">
                <CandidateTitleOverview
                    ctaSubtitle={`Season\u00a01, episode\u00a0${episode}`}
                    onPlay={() => setPlayedEpisode(episode)}
                />
            </div>
            <div className="flex flex-wrap items-center gap-4">
                <Button
                    style="secondaryOverlay"
                    size={40}
                    label="Next episode"
                    onClick={() => setEpisode((value) => (value % 8) + 1)}
                />
                <span className="text-body text-text-base-secondary">
                    {playedEpisode ? `Playing episode\u00a0${playedEpisode}` : 'Not playing'}
                </span>
            </div>
            <h3 className="text-body-l font-bold">Film · two-line title, one-line button</h3>
            <div className="rounded-lg bg-surface-base-plate p-4">
                <CandidateTitleOverview
                    title="The Hobbit: An Unexpected Journey"
                    year="2012"
                    duration={'2\u00a0h 49\u00a0min'}
                    age="12+"
                    genres={['Fantasy', 'Adventure', 'Action', 'Family', 'Based on a book', 'Epic']}
                    ctaSubtitle=""
                />
            </div>
            <h3 className="text-body-l font-bold">Pressed</h3>
            <div className="rounded-lg bg-surface-base-plate p-4">
                <CandidateTitleOverview ctaState="pressed" />
            </div>
            <h3 className="text-body-l font-bold">Disabled</h3>
            <div className="rounded-lg bg-surface-base-plate p-4">
                <CandidateTitleOverview ctaState="disabled" ctaSubtitle={'Available on 12\u00a0June'} />
            </div>
        </div>
    );
};

export { CandidateTitleOverview };
export { Preview as CandidateTitleOverviewPreview };
