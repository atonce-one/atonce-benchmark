import { useState } from 'react';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { SeasonsAndEpisodes } from '@ds/components/SeasonsAndEpisodes';
import { Section } from '@ds/components/Section';
import { Cell } from '@ds/components/Cell';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Series · Notify me
 *
 * Screen 1 of the new-episodes notifications flow: the series hero, title with one Watch button,
 * then seasons and episodes with a notify toggle. When on, a Notification settings row appears.
 */
function SeriesNotifyScreen() {
    const [favorite, setFavorite] = useState(false);
    const [notifications, setNotifications] = useState(false);
    const [season, setSeason] = useState(4);

    return (
        <>
            <PlayerAndActions
                statusBarLayout="compact"
                variant="series"
                actions={['favorite', 'share']}
                isFavorite={favorite}
                onFavoriteClick={() => setFavorite(!favorite)}
                onBack={() => window.history.back()}
                slides={[
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg', videoSrc: '/asset-manager/ivi/ios/files/video/trailer.mp4' },
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg' },
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg' },
                ]}
                videoSrc="/asset-manager/ivi/ios/files/video/trailer.mp4"
                posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
            />

            <SeriesMetadataAndCta
                layout="detail"
                title="Breaking Bad"
                overline="Series"
                rating=""
                meta={['2008', '18+', '5 seasons']}
                genres={['Drama', 'Crime', 'Thriller']}
                description="A chemistry teacher with nothing left to lose turns to cooking meth to secure his family's future."
                ctaTitle="Watch"
                ctaSubtitle="S1 E1"
            />

            <SeasonsAndEpisodes
                layout="detail"
                notificationText={notifications ? 'Notifications on' : 'Notify me about new episodes'}
                onNotify={() => setNotifications(!notifications)}
                seasons={[
                    { id: 's1', title: 'Season 1' },
                    { id: 's2', title: 'Season 2' },
                    { id: 's3', title: 'Season 3' },
                    { id: 's4', title: 'Season 4' },
                    { id: 's5', title: 'Season 5' },
                ]}
                activeIndex={season}
                onSeasonChange={setSeason}
                episodes={[
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg', title: 'Episode 1', duration: '43 min', isCurrent: true },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg', title: 'Episode 2', duration: '47 min' },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: 'Episode 3', duration: '47 min' },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg', title: 'Episode 4', duration: '47 min' },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg', title: 'Episode 5', duration: '48 min' },
                ]}
            />

            {notifications && (
                <Section>
                    <Cell
                        title="Notification settings"
                        subtitle="New episodes and Season 6"
                        actionType="shevron"
                        style="primary"
                        onAction={() => {
                            window.location.href = 'notification_settings';
                        }}
                    />
                </Section>
            )}

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { SeriesNotifyScreen };
