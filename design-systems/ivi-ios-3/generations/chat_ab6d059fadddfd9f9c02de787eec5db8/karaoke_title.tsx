import React, { useState } from 'react';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TextBadge } from '@ds/components/TextBadge';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

function KaraokeTitleScreen() {
    const [singAlong, setSingAlong] = useState(false);

    return (
        <>
            <PlayerAndActions
                pinned={false}
                statusBarLayout="compact"
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_9c53a8b5392e4350b7b3d7f47fc587ca/content"
                autoPlay={false}
                showBackButton
                actions={['favorite', 'download', 'share']}
            />
            <SeriesMetadataAndCta
                title="Starlight Avenue"
                rating=""
                genres={[]}
                meta={['2024', '12+', '2 h 14 min', '14 songs']}
                description="A small-town singer chases one shot on Broadway's brightest street. Fourteen songs, one rainy night, and a heart that refuses to go quiet."
                ctaTitle={singAlong ? 'Sing along' : 'Watch'}
                ctaSubtitle=""
                onPlay={() => {
                    window.location.hash = 'karaoke_player';
                }}
            />
            <CellGroup spacingTop={4}>
                <Cell
                    size="regular"
                    style="primary"
                    title="Sing along"
                    subtitle="Lyrics on screen and a score after each song"
                    actionType="switcher"
                    checked={singAlong}
                    onCheckedChange={setSingAlong}
                    trailingView={singAlong ? <TextBadge variant="madrid" size="small" label="Karaoke" /> : undefined}
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Songs"
                    meta="14"
                    actionType="shevron"
                    onAction={() => {
                        window.location.hash = 'karaoke_songs';
                    }}
                />
            </CellGroup>
            <Sticky side="bottom">
                <TabBarApp activeIndex={1} />
            </Sticky>
        </>
    );
}

export { KaraokeTitleScreen };
