import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { TabBarApp } from '@ds/components/TabBarApp';

type PlanId = 'basic' | 'standard' | 'premium';

const PLANS: Record<PlanId, { name: string; description: string }> = {
    basic: { name: 'Basic', description: 'Your subscription is active. Enjoy in HD on 1 device.' },
    standard: { name: 'Standard', description: 'Your subscription is active. Enjoy in Full HD on 2 devices.' },
    premium: { name: 'Premium', description: 'Your subscription is active. Enjoy in 4K HDR on 4 devices.' },
};

function readPlanId(): PlanId {
    if (typeof window === 'undefined') return 'standard';
    const value = new URLSearchParams(window.location.search).get('plan');
    return value === 'basic' || value === 'standard' || value === 'premium' ? value : 'standard';
}

/**
 * ## Page: Checkout success
 *
 * Part 4 of the plan flow: the purchased plan is active and the unlocked title is one tap away.
 * Picture, name, one metadata line, one short line of copy, one Watch now button.
 */
function CheckoutSuccessScreen() {
    const [planId] = useState<PlanId>(readPlanId);
    const plan = PLANS[planId];

    const handlePlay = () => {
        // Playback is handed to the host app.
    };

    return (
        <>
            <Sticky side="top" disableBodyPadding stackChildren={false}>
                <Navbar
                    surface="transparent"
                    showStatusBar
                    showBackButton={false}
                    showCloseButton
                    closeButtonPosition="right"
                    onCloseClick={() => window.history.back()}
                />
            </Sticky>

            <PlayerAndActions
                pinned={false}
                variant="series"
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_ed7d1d37e20641c29c1964b0e405ca5e/content"
                autoPlay={false}
                actions={[]}
                showBackButton={false}
                showVolumeButton={false}
            />

            <SeriesMetadataAndCta
                layout="detail"
                overline={`You're on ${plan.name} · Unlocked`}
                title="Northern Lights"
                rating=""
                meta={['2025', '16+', '1 season', 'Drama']}
                description={plan.description}
                ctaTitle="Watch now"
                ctaSubtitle="S1 E1"
                onPlay={handlePlay}
            />

            <Sticky side="bottom" disableBodyPadding stackChildren={false}>
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export { CheckoutSuccessScreen };
