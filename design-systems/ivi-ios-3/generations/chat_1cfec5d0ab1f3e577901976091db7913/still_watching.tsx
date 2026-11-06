import React, { useState } from 'react';
import { Player } from '@ds/components/Player';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { CandidateStillWatchingOverlay } from './components/CandidateStillWatchingOverlay';

/**
 * ## Page: Вы ещё смотрите?
 *
 * Paused night player frame («Одни из нас», «Сезон 1, серия 2») under a dark overlay
 * with a live 0:30 countdown. «Продолжить просмотр» hides the overlay and resumes playback;
 * «Остановить» stops at once; at zero the overlay shows «Воспроизведение остановлено».
 */
function StillWatchingScreen() {
    const [overlayVisible, setOverlayVisible] = useState(true);
    const [playing, setPlaying] = useState(false);

    return (
        <>
            <Sticky side="top">
                <StatusBar layout="compact" surface="transparent" />
            </Sticky>
            <Player
                variant="series"
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_e2ef10b836564ea8bd8dc31c27f746c0/content"
                progress={42}
                showBadge={false}
                showVolumeButton={false}
                autoPlay={false}
                playing={playing}
                onPlayingChange={setPlaying}
            />
            {overlayVisible ? (
                    <CandidateStillWatchingOverlay
                        placement="fullscreen"
                        seconds={30}
                        onContinue={() => {
                            setOverlayVisible(false);
                            setPlaying(true);
                        }}
                        onStop={() => setPlaying(false)}
                        onTimerEnd={() => setPlaying(false)}
                    />
                ) : null}
        </>
    );
}

export { StillWatchingScreen };
