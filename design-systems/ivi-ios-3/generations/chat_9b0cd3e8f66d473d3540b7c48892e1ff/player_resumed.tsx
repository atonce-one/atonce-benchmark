import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { StatusBar } from '@ds/components/StatusBar';
import { Player } from '@ds/components/Player';
import { PlayerIcon } from '@ds/components/PlayerIcon';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { CandidatePlaybackToast } from './components/CandidatePlaybackToast';

/**
 * Screen 4 of 4 — resume-playback flow. Playback picked up again at 42:18;
 * a short toast confirms it and dismisses itself after about 3 seconds.
 */
export default function PlayerResumed() {
    const [toastVisible, setToastVisible] = useState(true);
    const [playing, setPlaying] = useState(true);

    return (
        <>
            <Sticky side="top" disableBodyPadding={false} stackChildren={false}>
                <StatusBar layout="compact" />
            </Sticky>
            <Player
                variant="series"
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_f4f4f25899f84dd6848f45a021f270d8/content"
                progress={39}
                playing={playing}
                onPlayingChange={setPlaying}
                showBadge={false}
                showVolumeButton={false}
            >
                <CandidatePlaybackToast
                    message="Back to your spot · 42:18"
                    icon={<PlayerIcon name="play" size={16} />}
                    visible={toastVisible}
                    durationMs={3000}
                    onDismiss={() => setToastVisible(false)}
                />
            </Player>
            <SeriesMetadataAndCta
                layout="detail"
                title="The Quiet Hour"
                rating=""
                meta={['Season 1', 'Episode 4', '42:18 / 1:48:00']}
                genres={[]}
                description=""
                ctaTitle="Pause"
                ctaSubtitle=""
                onPlay={() => setPlaying(p => !p)}
            />
        </>
    );
}

export { PlayerResumed };
