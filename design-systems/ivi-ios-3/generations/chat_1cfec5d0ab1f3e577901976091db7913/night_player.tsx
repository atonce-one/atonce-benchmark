import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { StatusBar } from '@ds/components/StatusBar';
import { Player } from '@ds/components/Player';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { CandidateNightPlayerControls } from './components/CandidateNightPlayerControls';

/**
 * ## Page: Night player
 *
 * «Одни из нас», сезон 1, серия 1 в ночном режиме: приглушённые кнопки, активная луна,
 * чип «Таймер сна · 24 мин». Луна переключает ночной режим, пауза — воспроизведение.
 */
function NightPlayer() {
    const [nightMode, setNightMode] = useState(true);
    const [playing, setPlaying] = useState(true);

    return (
        <>
            <Sticky side="top" stackChildren={false}>
                <StatusBar layout="compact" surface="transparent" />
            </Sticky>
            <Player
                variant="series"
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_da9efacb5510414ca2971191583294ce/content"
                progress={42}
                showBadge={false}
                showVolumeButton={false}
                playing={playing}
                onPlayingChange={setPlaying}
            >
                <CandidateNightPlayerControls
                    nightMode={nightMode}
                    playing={playing}
                    timerText="Таймер сна · 24 мин"
                    onMoonClick={setNightMode}
                    onPlayClick={setPlaying}
                />
            </Player>
            <CellGroup appearance="transparent">
                <Cell title="Одни из нас" subtitle="Сезон 1, серия 1" actionType="empty" style="transparent" />
            </CellGroup>
        </>
    );
}

export { NightPlayer };
