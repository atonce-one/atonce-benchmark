import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CandidateKaraokeScoreCard } from './components/CandidateKaraokeScoreCard';

function KaraokeScoreScreen() {
    const [shared, setShared] = useState(false);

    return (
        <>
            <Sticky side="top" disableBodyPadding={false} stackChildren={false}>
                <Navbar
                    surface="opaque"
                    showStatusBar
                    showBackButton={false}
                    showTitle
                    title="Song score"
                    showCloseButton
                    closeButtonPosition="right"
                    onCloseClick={() => {
                        window.location.hash = 'karaoke_title';
                    }}
                />
            </Sticky>
            <CandidateKaraokeScoreCard
                image="/api/v0/assets/by-global-id/gid_asset_8af79c236a9e43d88ff0a80403cd9a60/content"
                title="Neon Heart"
                subtitle="Starlight Avenue"
                score={8640}
                scoreCaption="points"
                grade="Show-stopper"
                gradeTone="beirut"
                pitch={86}
                pitchLabel="Pitch"
                timing={91}
                timingLabel="Timing"
                shareLabel="Share"
                copiedText="Link copied"
                linkCopied={shared}
                onShare={() => setShared(true)}
                singAgainLabel="Sing again"
                onSingAgain={() => {
                    window.location.hash = 'karaoke_player';
                }}
                hasNextSong
                nextSongLabel="Next song: Rain on Broadway"
                onNextSong={() => {
                    window.location.hash = 'karaoke_player';
                }}
            />
        </>
    );
}

export { KaraokeScoreScreen };
