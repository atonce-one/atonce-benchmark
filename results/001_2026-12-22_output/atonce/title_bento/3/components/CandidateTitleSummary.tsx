import { useState } from 'react';
import type { ReactNode } from 'react';
import { AgeBadge } from '@ds/components/AgeBadge';
import { Button } from '@ds/components/Button';
import { PlayerIcon } from '@ds/components/PlayerIcon';
import { TextBadge } from '@ds/components/TextBadge';
import type { ComponentVariants, PropMeta, Text } from '@ds/components/types';

type TitleSummaryAge = '0+' | '6+' | '12+' | '16+' | '18+';

type CandidateTitleSummaryProps = {
    title?: Text;
    year?: Text;
    duration?: Text;
    seasons?: Text;
    age?: TitleSummaryAge;
    genres?: Text[];
    ctaTitle?: Text;
    ctaPlayingTitle?: Text;
    ctaSubtitle?: Text;
    playing?: boolean;
    onChange?: (playing: boolean) => void;
};

/**
 * Part, not a section. The key facts of a film or series inside a tile: title, year, duration, seasons, age mark, genres and the Watch button; no synopsis and no score.
 * It draws no background, radius or outer padding: put it in a tile that has them. Do not confuse it with SeriesMetadataAndCta, the centred full-width section.
 * The Watch button switches to Pause by itself; pass playing and onChange to control it from the screen.
 * Copy one of these:
 * - Film — <CandidateTitleSummary title="Dune" year="2021" duration="2 h 35 min" age="12+" genres={['Sci-fi', 'Adventure', 'Drama']} />.
 * - Series · episode to start from — <CandidateTitleSummary title="Clinic 13" year="2024" duration="52 min" seasons="1 season" age="18+" genres={['Drama', 'Mystery', 'Fantasy', 'Medical']} ctaSubtitle="Season 1, episode 1" />.
 * - Playing — <CandidateTitleSummary title="Dune" year="2021" duration="2 h 35 min" age="12+" genres={['Sci-fi', 'Adventure', 'Drama']} playing />.
 * @labels ivi, component, candidate
 */
const CandidateTitleSummary = ({
    title = 'Dune',
    year = '2021',
    duration = '2\u00a0h 35\u00a0min',
    seasons = '',
    age = '12+',
    genres = ['Sci-fi', 'Adventure', 'Drama'],
    ctaTitle = 'Watch',
    ctaPlayingTitle = 'Pause',
    ctaSubtitle = '',
    playing,
    onChange,
}: CandidateTitleSummaryProps) => {
    const [innerPlaying, setInnerPlaying] = useState(false);
    const isPlaying = playing ?? innerPlaying;
    const facts = [year, duration, seasons].filter(Boolean);

    const togglePlaying = () => {
        setInnerPlaying(!isPlaying);
        onChange?.(!isPlaying);
    };

    return (
        <div className="flex w-full min-w-0 flex-col gap-4 text-left font-sans">
            <div className="flex min-w-0 flex-col gap-3">
                <div className="flex min-w-0 flex-col gap-2">
                    {title && <h1 className="text-title-m font-bold wrap-anywhere text-text-base-primary">{title}</h1>}
                    <div className="flex flex-wrap items-center gap-3 text-body font-regular text-text-base-secondary">
                        {facts.map((fact, index) => (
                            <span className="whitespace-nowrap" key={index}>
                                {fact}
                            </span>
                        ))}
                        {age && <AgeBadge age={age} />}
                    </div>
                </div>
                {genres.length > 0 && (
                    <ul className="flex flex-wrap gap-2">
                        {genres.map((genre, index) => (
                            <li className="flex min-w-0" key={index}>
                                <TextBadge variant="selected" size="medium" paddingX="narrow" rounding="square" label={genre} />
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            <Button
                style="primary"
                size={48}
                fullWidth
                iconMode="withIcon"
                icon={<PlayerIcon name={isPlaying ? 'pause' : 'play'} size={16} />}
                label={isPlaying ? ctaPlayingTitle : ctaTitle}
                secondaryText={ctaSubtitle}
                onClick={togglePlaying}
            />
        </div>
    );
};

export const candidateTitleSummaryMeta = {
    year: { hideable: true },
    duration: { hideable: true },
    seasons: { hideable: true },
    age: { label: 'Age rating' },
    genres: { hideable: true },
    ctaTitle: { label: 'Button' },
    ctaPlayingTitle: { label: 'Button while playing' },
    ctaSubtitle: { hideable: true, label: 'Button subtitle' },
    onChange: { hidden: true },
} satisfies PropMeta<CandidateTitleSummaryProps>;

export const candidateTitleSummaryVariants = [
    {
        name: 'Film',
        element: (
            <CandidateTitleSummary
                title="Dune"
                year="2021"
                duration="2 h 35 min"
                age="12+"
                genres={['Sci-fi', 'Adventure', 'Drama']}
            />
        ),
    },
    {
        name: 'Series · episode to start from',
        element: (
            <CandidateTitleSummary
                title="Clinic 13"
                year="2024"
                duration="52 min"
                seasons="1 season"
                age="18+"
                genres={['Drama', 'Mystery', 'Fantasy', 'Medical']}
                ctaSubtitle="Season 1, episode 1"
            />
        ),
    },
    {
        name: 'Playing',
        element: (
            <CandidateTitleSummary
                title="Clinic 13"
                year="2024"
                duration="52 min"
                seasons="1 season"
                age="18+"
                genres={['Drama', 'Mystery', 'Fantasy', 'Medical']}
                ctaSubtitle="Season 1, episode 1"
                playing
            />
        ),
    },
    {
        name: 'Long title · many genres',
        element: (
            <CandidateTitleSummary
                title="Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb"
                year="1964"
                duration="1 h 35 min"
                age="12+"
                genres={['Comedy', 'War', 'Satire', 'Black comedy', 'Thriller', 'Classic', 'Foreign']}
            />
        ),
    },
] satisfies ComponentVariants;

type PreviewTileProps = {
    heading: string;
    children: ReactNode;
};

const PreviewTile = ({ heading, children }: PreviewTileProps) => (
    <div className="flex flex-col gap-3">
        <h3 className="text-body font-medium text-text-base-secondary">{heading}</h3>
        <div className="rounded-lg bg-surface-base-plate p-4">{children}</div>
    </div>
);

const Preview = () => {
    const [playing, setPlaying] = useState(true);
    return (
        <div className="flex flex-col gap-6 bg-surface-base-page p-4 font-sans">
            <PreviewTile heading="Film">
                <CandidateTitleSummary />
            </PreviewTile>
            <PreviewTile heading="Series, episode to start from">
                <CandidateTitleSummary
                    title="Clinic 13"
                    year="2024"
                    duration="52 min"
                    seasons="1 season"
                    age="18+"
                    genres={['Drama', 'Mystery', 'Fantasy', 'Medical']}
                    ctaSubtitle="Season 1, episode 1"
                />
            </PreviewTile>
            <PreviewTile heading="Playing">
                <CandidateTitleSummary
                    title="Clinic 13"
                    year="2024"
                    duration="52 min"
                    seasons="1 season"
                    age="18+"
                    genres={['Drama', 'Mystery', 'Fantasy', 'Medical']}
                    ctaSubtitle="Season 1, episode 1"
                    playing={playing}
                    onChange={setPlaying}
                />
            </PreviewTile>
            <PreviewTile heading="Long title, many genres">
                <CandidateTitleSummary
                    title="Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb"
                    year="1964"
                    duration="1 h 35 min"
                    age="12+"
                    genres={['Comedy', 'War', 'Satire', 'Black comedy', 'Thriller', 'Classic', 'Foreign']}
                />
            </PreviewTile>
        </div>
    );
};

export { CandidateTitleSummary };
export { Preview as CandidateTitleSummaryPreview };
