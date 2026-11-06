import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { StatusBar } from '@ds/components/StatusBar';
import { Player } from '@ds/components/Player';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { CandidatePlayerPauseOverlay } from './components/CandidatePlayerPauseOverlay';

function PlayerInterrupted() {
    const [playing, setPlaying] = useState(false);

    return (
        <>
            <Sticky side="top" stackChildren={false}>
                <StatusBar layout="compact" />
            </Sticky>
            <Player
                variant="series"
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_f4f4f25899f84dd6848f45a021f270d8/content"
                progress={39}
                playing={playing}
                onPlayingChange={setPlaying}
                autoPlay={false}
                showBadge={false}
                showVolumeButton={false}
            >
                {!playing && (
                    <CandidatePlayerPauseOverlay
                        reason="Paused · Phone call"
                        elapsed="42:18"
                        duration="1:48:00"
                        ariaLabel="Resume playback"
                        onPlay={() => setPlaying(true)}
                    />
                )}
            </Player>
            <SeriesMetadataAndCta
                layout="detail"
                title="The Quiet Hour"
                rating=""
                meta={['Season 1', 'Episode 4', '16+']}
                genres={[]}
                description=""
                ctaTitle="Resume"
                ctaSubtitle="From 42:18"
                onPlay={() => setPlaying(true)}
            />
        </>
    );
}

export default PlayerInterrupted;
export { PlayerInterrupted };
