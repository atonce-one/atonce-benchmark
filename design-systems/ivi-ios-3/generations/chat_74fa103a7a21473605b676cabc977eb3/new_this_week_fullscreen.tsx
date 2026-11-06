import React, { useState } from 'react';
import { CandidateTrailerReleaseCard } from './components/CandidateTrailerReleaseCard';

type NewThisWeekFullscreenProps = {
    onCollapse?: () => void;
};

/**
 * ## Page: New this week — trailer fullscreen
 *
 * Second state of new_this_week: the first release's trailer fills the screen with sound on.
 * Collapse returns to the feed; Watch, Add to list and Mute stay overlaid at the bottom.
 */
export default function NewThisWeekFullscreen({ onCollapse }: NewThisWeekFullscreenProps = {}) {
    const [muted, setMuted] = useState(false);
    const [inList, setInList] = useState(false);

    const collapse = () => {
        if (onCollapse) {
            onCollapse();
            return;
        }
        if (typeof window !== 'undefined') window.history.back();
    };

    return (
        <>
            <CandidateTrailerReleaseCard
                mode="expanded"
                title="Poor Things"
                metadata={['Comedy', '7,9', '18+']}
                releaseLabel="New on Monday"
                posterSrc="/api/v0/assets/by-global-id/gid_asset_a6eb1f3e15a7490697ad2b034a27efb9/content"
                videoSrc=""
                autoPlay
                loop
                pauseOffscreen={false}
                progress={24}
                muted={muted}
                onMutedChange={setMuted}
                inList={inList}
                onInListChange={setInList}
                watchLabel="Watch"
                onCollapse={collapse}
                spacingTop={0}
                spacingBottom={0}
            />
        </>
    );
}

export { NewThisWeekFullscreen };
