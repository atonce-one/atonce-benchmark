import { Button } from './Button';
import { DefaultIcon } from './DefaultIcon';
import { ScrollableTabs } from './ScrollableTabs';
import { Section } from './Section';
import { Series } from './Series';
import type { ComponentVariants, ImagePath, PropMeta, Text } from './types';

type SeasonTab = {
    id: Text;
    title: Text;
};

type Episode = {
    posterUrl: ImagePath;
    title: Text;
    duration: Text;
    isCurrent?: boolean;
};

type SeasonsAndEpisodesProps = {
    layout?: 'default' | 'detail';
    onSeasonChange?: (index: number) => void;
    notificationText?: Text;
    onNotify?: () => void;
    seasons?: SeasonTab[];
    activeIndex?: number;
    episodes?: Episode[];
};

const defaultSeasons: SeasonTab[] = [{ id: 's1', title: '1 сезон' }];

const defaultEpisodes: Episode[] = [
    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg', title: '1 серия', duration: '47 мин', isCurrent: true },
    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg', title: '2 серия', duration: '41 мин' },
    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: '3 серия', duration: '43 мин' },
    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg', title: '4 серия', duration: '44 мин' },
    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg', title: '5 серия', duration: '46 мин' },
    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep6.jpg', title: '6 серия', duration: '42 мин' },
    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep7.jpg', title: '7 серия', duration: '41 мин' },
    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep8.jpg', title: '8 серия', duration: '44 мин' },
];

/**
 * Section. Season tabs over a row of episode cards, with an optional new-episode button; not one episode card and not the player.
 * The card inside is Series and the tabs are ScrollableTabs. Do not replace it with Player or with one episode.
 * Copy one of these:
 * - One season — <SeasonsAndEpisodes />.
 * - Several seasons — <SeasonsAndEpisodes seasons={[ {id: 's1', title: '1 сезон'}, {id: 's2', title: '2 сезон'}, {id: 's3', title: '3 сезон'}, ]} activeIndex={1} episodes={[ {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: '1 серия', duration: '43 мин'}, {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg', title: '2 серия', duration: '44 мин', isCurrent: true}, {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg', title: '3 серия', duration: '46 мин'}, ]} />.
 * - Detail · notify button — <SeasonsAndEpisodes layout="detail" />.
 * - No episodes — <SeasonsAndEpisodes episodes={[]} />.
 * @labels ivi, section
 */
const SeasonsAndEpisodes = ({
    layout = 'default',
    onSeasonChange,
    notificationText,
    onNotify,
    seasons = defaultSeasons,
    activeIndex = 0,
    episodes = defaultEpisodes,
}: SeasonsAndEpisodesProps) => {
    const isDetail = layout === 'detail';
    return (
        <Section spacingTop={isDetail ? 3 : 0} spacingBottom={isDetail ? 5 : 6} gap={isDetail ? 'Wide' : 'Small'}>
            <div>
                <ScrollableTabs tabs={seasons} size="small" activeIndex={activeIndex} showArrows={false} onTabClick={onSeasonChange} />
            </div>
            <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
                <div className="flex w-full gap-2 overflow-x-auto *:shrink-0 *:snap-start *:first:ml-4 *:last:mr-4">
                    {episodes.map((episode, index) => (
                        <Series
                            key={index}
                            type="series"
                            posterUrl={episode.posterUrl}
                            title={episode.title}
                            duration={episode.duration}
                            isCurrent={episode.isCurrent}
                        />
                    ))}
                </div>
            </Section>
            {notificationText && (
                <Button
                    style="secondaryOverlay"
                    size={48}
                    fullWidth
                    iconMode="withIcon"
                    icon={<DefaultIcon name="pull" size={16} />}
                    onClick={onNotify}
                    label={notificationText}
                />
            )}
        </Section>
    );
};

export const seasonsAndEpisodesMeta = {
    onSeasonChange: { hidden: true },
    notificationText: { hideable: true, label: 'Notify' },
    onNotify: { hidden: true },
    seasons: { label: 'Seasons' },
    activeIndex: { label: 'Active season' },
    episodes: { label: 'Episodes' },
} satisfies PropMeta<SeasonsAndEpisodesProps>;

export const seasonsAndEpisodesVariants = [
    { name: 'One season', element: <SeasonsAndEpisodes /> },
    {
        name: 'Several seasons',
        element: (
            <SeasonsAndEpisodes
                seasons={[
                    { id: 's1', title: '1 сезон' },
                    { id: 's2', title: '2 сезон' },
                    { id: 's3', title: '3 сезон' },
                ]}
                activeIndex={1}
                episodes={[
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: '1 серия', duration: '43 мин' },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg', title: '2 серия', duration: '44 мин', isCurrent: true },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg', title: '3 серия', duration: '46 мин' },
                ]}
            />
        ),
    },
    { name: 'Detail · notify button', element: <SeasonsAndEpisodes layout="detail" notificationText="Уведомлять о новых сериях" /> },
    { name: 'No episodes', element: <SeasonsAndEpisodes episodes={[]} /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <SeasonsAndEpisodes />
        <SeasonsAndEpisodes layout="detail" notificationText="Уведомлять о новых сериях" />
    </div>
);

export { SeasonsAndEpisodes };
export { Preview as SeasonsAndEpisodesPreview };
