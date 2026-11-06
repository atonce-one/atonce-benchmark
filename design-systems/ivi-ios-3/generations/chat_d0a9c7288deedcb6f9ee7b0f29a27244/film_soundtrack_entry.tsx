import { useState } from 'react';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Poor Things — film page with Soundtrack entry
 *
 * Player with status bar, title facts with one Watch button, then a quiet
 * Soundtrack entry row that leads to the soundtrack_tracks screen.
 */
function FilmSoundtrackEntryScreen() {
    const [isFavorite, setIsFavorite] = useState(false);

    return (
        <>
            <PlayerAndActions
                pinned={false}
                statusBarLayout="compact"
                videoSrc=""
                autoPlay={false}
                showBadge={false}
                posterSrc="/api/v0/assets/by-global-id/gid_asset_a6eb1f3e15a7490697ad2b034a27efb9/content"
                actions={['favorite', 'share']}
                isFavorite={isFavorite}
                onFavoriteClick={() => setIsFavorite((v) => !v)}
                onShareClick={() => {}}
            />
            <SeriesMetadataAndCta
                layout="detail"
                overline=""
                title="Poor Things"
                meta={['2023', '18+', '2 h 21 min']}
                rating="7.9"
                genres={['Drama', 'Comedy', 'Fantasy']}
                description="Brought back to life by an unorthodox scientist, Bella Baxter sets off across Victorian Europe, hungry for experience."
                ctaTitle="Watch"
                ctaSubtitle=""
                onPlay={() => {}}
            />
            <Section spacingTop={6} spacingBottom={8}>
                <BlockHeader
                    composition="zel"
                    header="Soundtrack"
                    title="12 tracks · scene timestamps"
                    thumbnail="/api/v0/assets/by-global-id/gid_asset_267156d34d6a4e348393824ce38a53c5/content"
                    arrowMode="outsideTitle"
                    onClick={() => {
                        window.location.hash = 'soundtrack_tracks';
                    }}
                />
            </Section>
            <Sticky side="bottom">
                <TabBarApp activeIndex={1} />
            </Sticky>
        </>
    );
}

export { FilmSoundtrackEntryScreen };
