import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CandidateTvNowPlayingCard } from './components/CandidateTvNowPlayingCard';

/**
 * ## Page: Now playing on TV
 *
 * Fourth screen of the phone-as-remote flow. Pinned Navbar with status bar, back and title,
 * then one section: the now-playing mini-card with progress, play/pause, single-select audio
 * and subtitle chips, and Disconnect (switches to a disconnected state with Connect again).
 */
function TvNowPlayingScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Now playing" />
            </Sticky>

            <CandidateTvNowPlayingCard
                spacingTop={4}
                title="Kholod"
                meta="2026 · 18+"
                tvName="Living room TV"
                progress={0.39}
                elapsedLabel="42:10"
                durationLabel="1:48:00"
                defaultPlaying
                audioTitle="Audio"
                audioOptions={['Russian', 'English']}
                defaultAudio="Russian"
                subtitlesTitle="Subtitles"
                subtitleOptions={['Off', 'Russian', 'English']}
                defaultSubtitle="Off"
                disconnectLabel="Disconnect"
                disconnectedText="Disconnected from TV"
                reconnectLabel="Connect again"
            />
        </>
    );
}

export { TvNowPlayingScreen };
