import { useId, useState } from 'react';
import { ScrollableTabs } from '@ds/components/ScrollableTabs';
import { Section } from '@ds/components/Section';
import { Series } from '@ds/components/Series';
import type { Color, ComponentVariants, ImagePath, PropMeta, Range, Text } from '@ds/components/types';

type BentoEpisode = {
    id: Text;
    posterUrl: ImagePath;
    title: Text;
    duration: Text;
};

type BentoSeason = {
    id: Text;
    title: Text;
    countText?: Text;
    episodes: BentoEpisode[];
};

type CandidateTitleBentoEpisodesProps = {
    title?: Text;
    seasons?: BentoSeason[];
    activeIndex?: number;
    currentEpisodeId?: Text;
    emptyText?: Text;
    seasonsAriaLabel?: Text;
    onSeasonChange?: (index: number) => void;
    onEpisodeClick?: (season: BentoSeason, episode: BentoEpisode) => void;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

const TILE = 'flex w-full flex-col gap-3 overflow-hidden rounded-lg bg-surface-base-plate py-3 font-sans';
const EPISODE_BUTTON =
    'tap-highlight-transparent absolute inset-0 block size-full cursor-pointer rounded-lg border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-inverse-primary';

const defaultSeasons: BentoSeason[] = [
    {
        id: 's1',
        title: 'Season 1',
        countText: '8\u00A0episodes',
        episodes: [
            { id: 's1e1', posterUrl: '/api/v0/assets/by-global-id/gid_asset_312dde3d047341c69b67e37234716aba/content', title: '1. Good News About Hell', duration: '57\u00A0min' },
            { id: 's1e2', posterUrl: '/api/v0/assets/by-global-id/gid_asset_7cd2ed404e0c456880c1ee8d58926884/content', title: '2. Half Loop', duration: '53\u00A0min' },
            { id: 's1e3', posterUrl: '/api/v0/assets/by-global-id/gid_asset_aef7f77deb4d4683ad90d15d99d05ca8/content', title: '3. In Perpetuity', duration: '56\u00A0min' },
            { id: 's1e4', posterUrl: '/api/v0/assets/by-global-id/gid_asset_ae4e5107048c4f9c89b15e729c33977e/content', title: '4. The You You Are', duration: '46\u00A0min' },
            { id: 's1e5', posterUrl: '/api/v0/assets/by-global-id/gid_asset_c8f626a73f9e4f91a220563e7de783fa/content', title: '5. The Grim Barbarity of Optics and Design', duration: '43\u00A0min' },
            { id: 's1e6', posterUrl: '/api/v0/assets/by-global-id/gid_asset_c7ef3b77110d4839b6d4d0808abdae7e/content', title: '6. Hide and Seek', duration: '42\u00A0min' },
            { id: 's1e7', posterUrl: '/api/v0/assets/by-global-id/gid_asset_9061655cf26e475793be0b7f21526b85/content', title: '7. Defiant Jazz', duration: '45\u00A0min' },
            { id: 's1e8', posterUrl: '/api/v0/assets/by-global-id/gid_asset_c1f44c0130244d4081c82dc9363007e6/content', title: '8. What’s for Dinner?', duration: '48\u00A0min' },
        ],
    },
    {
        id: 's2',
        title: 'Season 2',
        countText: '4\u00A0episodes',
        episodes: [
            { id: 's2e1', posterUrl: '/api/v0/assets/by-global-id/gid_asset_937aec45561243b8b44effed6785c160/content', title: '1. Hello, Ms. Cobel', duration: '48\u00A0min' },
            { id: 's2e2', posterUrl: '/api/v0/assets/by-global-id/gid_asset_3842dfc098dc4e49b6d7b39d6f3b3c5e/content', title: '2. Goodbye, Mrs. Selvig', duration: '48\u00A0min' },
            { id: 's2e3', posterUrl: '/api/v0/assets/by-global-id/gid_asset_830938206e044c2c8e466b47b908cdfa/content', title: '3. Who Is Alive?', duration: '50\u00A0min' },
            { id: 's2e4', posterUrl: '/api/v0/assets/by-global-id/gid_asset_1c1b6df64f3d4d509092aae80f1ffee0/content', title: '4. Woe’s Hollow', duration: '50\u00A0min' },
        ],
    },
    { id: 's3', title: 'Season 3', episodes: [] },
];

/** Local state that starts from a prop and follows it when the page passes a new value. */
const useFollowedState = <T,>(value: T) => {
    const [source, setSource] = useState(value);
    const [state, setState] = useState(value);
    if (source !== value) {
        setSource(value);
        setState(value);
    }
    return [state, setState] as const;
};

/**
 * Section. The seasons-and-episodes tile of a bento title page: one rounded plate with a heading, season tabs and a sideways row of episode cards; not the full-width SeasonsAndEpisodes shelf and not one episode card.
 * It holds the episodes of every season and switches them itself. The card inside is Series and the tabs are ScrollableTabs. One season hides the tabs; a season without episodes shows one line.
 * Copy one of these:
 * - Several seasons — <CandidateTitleBentoEpisodes />.
 * - Second season, second episode — <CandidateTitleBentoEpisodes activeIndex={1} currentEpisodeId="s2e2" />.
 * - Season without episodes — <CandidateTitleBentoEpisodes activeIndex={2} emptyText="New episodes are on the way" />.
 * - One season — <CandidateTitleBentoEpisodes title="Episodes" seasons={[ {id: 's1', title: 'Season 1', countText: '2 episodes', episodes: [ {id: 's1e1', posterUrl: '/api/v0/assets/by-global-id/gid_asset_312dde3d047341c69b67e37234716aba/content', title: '1. Good News About Hell', duration: '57 min'}, {id: 's1e2', posterUrl: '/api/v0/assets/by-global-id/gid_asset_7cd2ed404e0c456880c1ee8d58926884/content', title: '2. Half Loop', duration: '53 min'}, ]}, ]} />.
 * @labels ivi, section, candidate
 */
const CandidateTitleBentoEpisodes = ({
    title = 'Seasons and episodes',
    seasons = defaultSeasons,
    activeIndex = 0,
    currentEpisodeId = 's1e1',
    emptyText = 'New episodes are on the way',
    seasonsAriaLabel = 'Seasons',
    onSeasonChange,
    onEpisodeClick,
    spacingTop = 0,
    spacingBottom = 2,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className,
    ariaLabelledBy,
}: CandidateTitleBentoEpisodesProps) => {
    const baseId = useId();
    const headingId = `${baseId}-heading`;
    const panelId = `${baseId}-panel`;
    const [selectedIndex, setSelectedIndex] = useFollowedState(activeIndex);
    const [selectedEpisodeId, setSelectedEpisodeId] = useFollowedState(currentEpisodeId);

    const seasonIndex = Math.max(0, Math.min(selectedIndex, seasons.length - 1));
    const season = seasons.at(seasonIndex);
    const countText = season?.countText;
    const hasTabs = seasons.length > 1;

    const handleSeasonChange = (index: number) => {
        if (index === seasonIndex) return;
        setSelectedIndex(index);
        onSeasonChange?.(index);
    };

    const handleEpisodeClick = (activeSeason: BentoSeason, episode: BentoEpisode) => {
        setSelectedEpisodeId(episode.id);
        onEpisodeClick?.(activeSeason, episode);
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
                {(title || countText) && (
                    <div className="flex w-full items-baseline justify-between gap-2 px-3">
                        {title && (
                            <h2 id={headingId} className="min-w-0 truncate text-body-l font-medium text-text-base-primary-strong">
                                {title}
                            </h2>
                        )}
                        {countText && (
                            <span className="shrink-0 whitespace-nowrap text-caption font-regular text-text-base-secondary">{countText}</span>
                        )}
                    </div>
                )}
                {hasTabs && (
                    <div className="w-full min-w-0 px-3">
                        <ScrollableTabs
                            tabs={seasons.map((item) => ({ id: item.id, title: item.title, panelId }))}
                            size="small"
                            activeIndex={seasonIndex}
                            showArrows={false}
                            ariaLabel={seasonsAriaLabel}
                            onTabClick={handleSeasonChange}
                        />
                    </div>
                )}
                <div id={panelId} role={hasTabs ? 'tabpanel' : undefined} aria-label={hasTabs ? season?.title : undefined} className="w-full min-w-0">
                    {season && season.episodes.length > 0 ? (
                        // The key remounts the row, so every season starts from its first card.
                        <ul key={season.id} className="flex w-full gap-2 overflow-x-auto px-3">
                            {season.episodes.map((episode) => {
                                const isCurrent = episode.id === selectedEpisodeId;
                                return (
                                    <li key={episode.id} className="relative shrink-0">
                                        <div aria-hidden="true">
                                            <Series
                                                type="series"
                                                posterUrl={episode.posterUrl}
                                                title={episode.title}
                                                duration={episode.duration}
                                                isCurrent={isCurrent}
                                            />
                                        </div>
                                        <button
                                            type="button"
                                            className={EPISODE_BUTTON}
                                            aria-label={[episode.title, episode.duration].filter(Boolean).join(', ')}
                                            aria-current={isCurrent ? 'true' : undefined}
                                            onClick={() => handleEpisodeClick(season, episode)}
                                        />
                                    </li>
                                );
                            })}
                        </ul>
                    ) : (
                        <p className="px-3 text-body font-regular text-text-base-secondary">{emptyText}</p>
                    )}
                </div>
            </div>
        </Section>
    );
};

export const candidateTitleBentoEpisodesMeta = {
    title: { hideable: true },
    activeIndex: { label: 'Active season' },
    currentEpisodeId: { label: 'Current episode id' },
    emptyText: { label: 'No episodes text' },
    seasonsAriaLabel: { hidden: true },
    onSeasonChange: { hidden: true },
    onEpisodeClick: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateTitleBentoEpisodesProps>;

export const candidateTitleBentoEpisodesVariants = [
    { name: 'Several seasons', element: <CandidateTitleBentoEpisodes /> },
    { name: 'Second season · current episode', element: <CandidateTitleBentoEpisodes activeIndex={1} currentEpisodeId="s2e2" /> },
    { name: 'Season without episodes', element: <CandidateTitleBentoEpisodes activeIndex={2} emptyText="New episodes are on the way" /> },
    {
        name: 'One season · no tabs',
        element: (
            <CandidateTitleBentoEpisodes
                title="Episodes"
                currentEpisodeId="s1e2"
                seasons={[
                    {
                        id: 's1',
                        title: 'Season 1',
                        countText: '3\u00A0episodes',
                        episodes: [
                            { id: 's1e1', posterUrl: '/api/v0/assets/by-global-id/gid_asset_312dde3d047341c69b67e37234716aba/content', title: '1. Good News About Hell', duration: '57\u00A0min' },
                            { id: 's1e2', posterUrl: '/api/v0/assets/by-global-id/gid_asset_7cd2ed404e0c456880c1ee8d58926884/content', title: '2. Half Loop', duration: '53\u00A0min' },
                            { id: 's1e3', posterUrl: '/api/v0/assets/by-global-id/gid_asset_aef7f77deb4d4683ad90d15d99d05ca8/content', title: '3. In Perpetuity', duration: '56\u00A0min' },
                        ],
                    },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const PREVIEW_LABEL = 'px-4 text-callout font-medium text-text-base-tertiary';

const Preview = () => (
    <div className="flex flex-col gap-3 bg-surface-base-page py-4 font-sans">
        <span className={PREVIEW_LABEL}>Several seasons</span>
        <CandidateTitleBentoEpisodes />
        <span className={PREVIEW_LABEL}>Second season, second episode is current</span>
        <CandidateTitleBentoEpisodes activeIndex={1} currentEpisodeId="s2e2" />
        <span className={PREVIEW_LABEL}>Season without episodes</span>
        <CandidateTitleBentoEpisodes activeIndex={2} />
        <span className={PREVIEW_LABEL}>One season, no tabs</span>
        <CandidateTitleBentoEpisodes title="Episodes" seasons={defaultSeasons.slice(0, 1)} />
    </div>
);

export { CandidateTitleBentoEpisodes };
export { Preview as CandidateTitleBentoEpisodesPreview };
