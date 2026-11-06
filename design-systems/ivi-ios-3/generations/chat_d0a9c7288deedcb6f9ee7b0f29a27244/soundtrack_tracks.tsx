import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateSoundtrackTrackRow } from './components/CandidateSoundtrackTrackRow';

/**
 * ## Page: Soundtrack track list
 *
 * Poor Things soundtrack: four track rows with cover, artist, scene timestamp and Jump to scene.
 */
function SoundtrackTracksScreen() {
    const [jumpedIndex, setJumpedIndex] = useState<number | null>(null);
    const openDetail = () => {
        window.location.hash = 'track_detail_sheet';
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Soundtrack"
                    surface="opaque"
                    onBackClick={() => {
                        window.location.hash = 'film_soundtrack_entry';
                    }}
                />
            </Sticky>

            <Section spacingTop={4} spacingBottom={8} gap="Tight">
                <CandidateSoundtrackTrackRow
                    title="Get Lucky"
                    artist="Daft Punk"
                    timestamp="00:18:42"
                    coverSrc="/api/v0/assets/by-global-id/gid_asset_267156d34d6a4e348393824ce38a53c5/content"
                    active={jumpedIndex === 0}
                    onClick={openDetail}
                    onJump={() => setJumpedIndex(0)}
                />
                <CandidateSoundtrackTrackRow
                    title="Dreams"
                    artist="Fleetwood Mac"
                    timestamp="00:47:15"
                    coverSrc="/api/v0/assets/by-global-id/gid_asset_ff39324867cf41ab9b455159b19ccedf/content"
                    active={jumpedIndex === 1}
                    onClick={openDetail}
                    onJump={() => setJumpedIndex(1)}
                />
                <CandidateSoundtrackTrackRow
                    title="Karma Police"
                    artist="Radiohead"
                    timestamp="01:12:30"
                    coverSrc="/api/v0/assets/by-global-id/gid_asset_d7a410f22cda4fd2a7a81d734efd0afa/content"
                    active={jumpedIndex === 2}
                    onClick={openDetail}
                    onJump={() => setJumpedIndex(2)}
                />
                <CandidateSoundtrackTrackRow
                    title="Time"
                    artist="Pink Floyd"
                    timestamp="01:58:04"
                    coverSrc="/api/v0/assets/by-global-id/gid_asset_0bca90d35547488b9316543b14c401b0/content"
                    active={jumpedIndex === 3}
                    onClick={openDetail}
                    onJump={() => setJumpedIndex(3)}
                />
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={1} />
            </Sticky>
        </>
    );
}

export { SoundtrackTracksScreen };
