import { useId, useState } from 'react';
import { ScrollableTabs } from '@ds/components/ScrollableTabs';
import { Section } from '@ds/components/Section';
import { Series } from '@ds/components/Series';
import type { Color, ComponentVariants, ImagePath, PropMeta, Range, Text } from '@ds/components/types';

type SeasonTab = {
    id: Text;
    title: Text;
};

type Episode = {
    id: Text;
    imageSrc: ImagePath;
    title: Text;
    duration: Text;
};

type CandidateTitleEpisodesTileProps = {
    title?: Text;
    seasons?: SeasonTab[];
    activeIndex?: number;
    onSeasonChange?: (index: number) => void;
    episodes?: Episode[];
    currentEpisodeId?: Text;
    onEpisodeSelect?: (episodeId: string) => void;
    emptyText?: Text;
    tabsAriaLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

const TILE = 'flex flex-col gap-3 overflow-hidden rounded-lg bg-surface-base-plate py-4 font-sans';
const ROW = 'm-0 flex w-full list-none gap-2 overflow-x-auto px-4 py-0';
const EPISODE_BUTTON =
    'block w-full cursor-pointer rounded-md border-0 bg-transparent p-0 text-left tap-highlight-transparent *:w-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-inverse-primary';
const EPISODE_CARD = '*:first:aspect-16/9 *:first:rounded-md';

const defaultSeasons: SeasonTab[] = [
    { id: 's1', title: 'Season 1' },
    { id: 's2', title: 'Season 2' },
    { id: 's3', title: 'Season 3' },
];

const defaultEpisodes: Episode[] = [
    { id: 's1e1', imageSrc: '/api/v0/assets/by-global-id/gid_asset_d7d18013653943bb84e457ad9b3b31be/content', title: 'Episode 1', duration: '47\u00a0min' },
    { id: 's1e2', imageSrc: '/api/v0/assets/by-global-id/gid_asset_4fd2c1964e4840d9bbd5bf1a72a39de8/content', title: 'Episode 2', duration: '41\u00a0min' },
    { id: 's1e3', imageSrc: '/api/v0/assets/by-global-id/gid_asset_c451f0de4eb1477ea0e1bb77384a3ed2/content', title: 'Episode 3', duration: '43\u00a0min' },
    { id: 's1e4', imageSrc: '/api/v0/assets/by-global-id/gid_asset_faa441e4f6cd447b8ec200334ee0f4d9/content', title: 'Episode 4', duration: '44\u00a0min' },
    { id: 's1e5', imageSrc: '/api/v0/assets/by-global-id/gid_asset_f4f4f25899f84dd6848f45a021f270d8/content', title: 'Episode 5', duration: '41\u00a0min' },
    { id: 's1e6', imageSrc: '/api/v0/assets/by-global-id/gid_asset_ae5c40e89e9e42c39049273a3ec0e372/content', title: 'Episode 6', duration: '44\u00a0min' },
];

/**
 * Section. A full-width bento tile with a heading, season tabs and a sideways row of selectable episode cards; not the flat SeasonsAndEpisodes block and not one episode card.
 * The tabs are ScrollableTabs and each card is Series. One season hides the tabs; no episodes shows emptyText. Place it only in a bento grid on the page surface.
 * Copy one of these:
 * - Several seasons — <CandidateTitleEpisodesTile />.
 * - One season — <CandidateTitleEpisodesTile seasons={[{id: 's1', title: 'Season 1'}]} />.
 * - No episodes — <CandidateTitleEpisodesTile episodes={[]} emptyText="New episodes are coming soon" />.
 * @labels ivi, section, candidate
 */
const CandidateTitleEpisodesTile = ({
    title = 'Episodes',
    seasons = defaultSeasons,
    activeIndex = 0,
    onSeasonChange,
    episodes = defaultEpisodes,
    currentEpisodeId = 's1e1',
    onEpisodeSelect,
    emptyText = 'New episodes are coming soon',
    tabsAriaLabel = 'Seasons',
    spacingTop = 0,
    spacingBottom = 2,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className,
    ariaLabelledBy,
}: CandidateTitleEpisodesTileProps) => {
    const headingId = useId();

    // A tap answers at once; a new value from the page always wins.
    const [season, setSeason] = useState(activeIndex);
    const [seasonFromPage, setSeasonFromPage] = useState(activeIndex);
    if (seasonFromPage !== activeIndex) {
        setSeasonFromPage(activeIndex);
        setSeason(activeIndex);
    }

    const [currentId, setCurrentId] = useState(currentEpisodeId);
    const [currentIdFromPage, setCurrentIdFromPage] = useState(currentEpisodeId);
    if (currentIdFromPage !== currentEpisodeId) {
        setCurrentIdFromPage(currentEpisodeId);
        setCurrentId(currentEpisodeId);
    }

    const handleSeasonClick = (index: number) => {
        if (index === season) return;
        setSeason(index);
        onSeasonChange?.(index);
    };

    const handleEpisodeClick = (episodeId: string) => {
        setCurrentId(episodeId);
        onEpisodeSelect?.(episodeId);
    };

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            className={className}
            ariaLabelledBy={ariaLabelledBy ?? (title ? headingId : undefined)}
        >
            <div className={TILE}>
                {title && (
                    <h2 id={headingId} className="px-4 text-body font-medium text-text-base-primary">
                        {title}
                    </h2>
                )}
                {seasons.length > 1 && (
                    <div className="px-4">
                        <ScrollableTabs
                            tabs={seasons}
                            size="small"
                            activeIndex={season}
                            showArrows={false}
                            onTabClick={handleSeasonClick}
                            ariaLabel={tabsAriaLabel}
                        />
                    </div>
                )}
                {episodes.length > 0 ? (
                    // The season key remounts the row, so it starts from the first episode again.
                    <ul key={seasons[season]?.id ?? season} className={ROW}>
                        {episodes.map((episode) => {
                            const isCurrent = episode.id === currentId;
                            return (
                                <li key={episode.id} className="w-3/5 shrink-0">
                                    <button
                                        type="button"
                                        className={EPISODE_BUTTON}
                                        aria-label={[episode.title, episode.duration].filter(Boolean).join(', ')}
                                        aria-current={isCurrent ? 'true' : undefined}
                                        onClick={() => handleEpisodeClick(episode.id)}
                                    >
                                        <Series
                                            type="series"
                                            posterUrl={episode.imageSrc}
                                            title={episode.title}
                                            duration={episode.duration}
                                            isCurrent={isCurrent}
                                            className={EPISODE_CARD}
                                        />
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                ) : (
                    emptyText && <p className="px-4 text-caption font-regular text-text-base-secondary">{emptyText}</p>
                )}
            </div>
        </Section>
    );
};

export const candidateTitleEpisodesTileMeta = {
    title: { hideable: true },
    seasons: { label: 'Seasons' },
    activeIndex: { label: 'Active season' },
    onSeasonChange: { hidden: true },
    episodes: { label: 'Episodes' },
    currentEpisodeId: { label: 'Current episode id' },
    onEpisodeSelect: { hidden: true },
    emptyText: { label: 'No episodes text' },
    tabsAriaLabel: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateTitleEpisodesTileProps>;

export const candidateTitleEpisodesTileVariants = [
    { name: 'Several seasons', element: <CandidateTitleEpisodesTile /> },
    {
        name: 'Second season · third episode current',
        element: (
            <CandidateTitleEpisodesTile
                activeIndex={1}
                currentEpisodeId="s2e3"
                episodes={[
                    { id: 's2e1', imageSrc: '/api/v0/assets/by-global-id/gid_asset_faa441e4f6cd447b8ec200334ee0f4d9/content', title: 'Episode 1', duration: '44\u00a0min' },
                    { id: 's2e2', imageSrc: '/api/v0/assets/by-global-id/gid_asset_f4f4f25899f84dd6848f45a021f270d8/content', title: 'Episode 2', duration: '41\u00a0min' },
                    { id: 's2e3', imageSrc: '/api/v0/assets/by-global-id/gid_asset_ae5c40e89e9e42c39049273a3ec0e372/content', title: 'Episode 3', duration: '46\u00a0min' },
                ]}
            />
        ),
    },
    { name: 'One season · no tabs', element: <CandidateTitleEpisodesTile seasons={[{ id: 's1', title: 'Season 1' }]} /> },
    { name: 'No episodes', element: <CandidateTitleEpisodesTile activeIndex={2} episodes={[]} emptyText="Season 3 is coming soon" /> },
] satisfies ComponentVariants;

const previewEpisodes: Episode[][] = [
    defaultEpisodes,
    [
        { id: 's2e1', imageSrc: '/api/v0/assets/by-global-id/gid_asset_faa441e4f6cd447b8ec200334ee0f4d9/content', title: 'Episode 1', duration: '44\u00a0min' },
        { id: 's2e2', imageSrc: '/api/v0/assets/by-global-id/gid_asset_f4f4f25899f84dd6848f45a021f270d8/content', title: 'Episode 2', duration: '41\u00a0min' },
        { id: 's2e3', imageSrc: '/api/v0/assets/by-global-id/gid_asset_ae5c40e89e9e42c39049273a3ec0e372/content', title: 'Episode 3', duration: '46\u00a0min' },
    ],
    [],
];

const PreviewLabel = ({ text }: { text: string }) => (
    <p className="px-4 pt-4 pb-2 font-sans text-caption font-regular text-text-base-secondary">{text}</p>
);

const Preview = () => {
    const [season, setSeason] = useState(0);
    const [episodeId, setEpisodeId] = useState('s1e1');
    return (
        <div className="bg-surface-base-page">
            <PreviewLabel text="Several seasons, the third has no episodes yet" />
            <CandidateTitleEpisodesTile
                activeIndex={season}
                onSeasonChange={setSeason}
                episodes={previewEpisodes[season] ?? []}
                currentEpisodeId={episodeId}
                onEpisodeSelect={setEpisodeId}
            />
            <PreviewLabel text="One season" />
            <CandidateTitleEpisodesTile seasons={[{ id: 's1', title: 'Season 1' }]} currentEpisodeId="s1e2" />
            <PreviewLabel text="No episodes" />
            <CandidateTitleEpisodesTile seasons={[]} episodes={[]} />
        </div>
    );
};

export { CandidateTitleEpisodesTile };
export { Preview as CandidateTitleEpisodesTilePreview };
