import React, { useState } from 'react';
import { Player } from '@ds/components/Player';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { CandidateLyricsOverlay } from './components/CandidateLyricsOverlay';
import { CandidateMicLevelMeter } from './components/CandidateMicLevelMeter';

function KaraokePlayer() {
    const [playing, setPlaying] = useState(true);
    const [line, setLine] = useState(1);
    const [micOn, setMicOn] = useState(true);

    return (
        <>
            <Player
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_4e3b60d48c9a409facdb95bb7406fd69/content"
                progress={35}
                showBadge={false}
                showVolumeButton={false}
                playing={playing}
                onPlayingChange={setPlaying}
                onBack={() => {
                    window.location.hash = 'karaoke_songs';
                }}
            >
                <CandidateLyricsOverlay
                    lines={[
                        { text: 'The city hums a silver tune' },
                        { text: 'My neon heart is burning bright' },
                        { text: 'Sing it louder through the night' },
                        { text: 'Every spotlight calls my name' },
                        { text: 'Starlight Avenue, we light the flame' },
                    ]}
                    currentIndex={line}
                    onCurrentIndexChange={setLine}
                    playing={playing}
                    lineDuration={4}
                    loop
                    ariaLabel="Neon Heart lyrics"
                />
            </Player>
            <Section background="Primary" spacingTop={4} spacingBottom={6} gap="Medium">
                <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-col gap-1">
                        <p className="m-0 text-body-l font-bold text-text-base-primary">Neon Heart · Song 3 of 14</p>
                        <p className="m-0 text-caption font-medium text-text-base-secondary">
                            Starlight Avenue · 1:18 / 3:42
                        </p>
                    </div>
                    <CandidateMicLevelMeter active={micOn} onChange={setMicOn} />
                </div>
                <div className="flex gap-3">
                    <Button
                        label="Songs"
                        style="secondaryOverlay"
                        size={48}
                        fullWidth
                        onClick={() => {
                            window.location.hash = 'karaoke_songs';
                        }}
                    />
                    <Button
                        label="Finish"
                        style="primary"
                        size={48}
                        fullWidth
                        onClick={() => {
                            window.location.hash = 'karaoke_score';
                        }}
                    />
                </div>
            </Section>
        </>
    );
}

export { KaraokePlayer };
