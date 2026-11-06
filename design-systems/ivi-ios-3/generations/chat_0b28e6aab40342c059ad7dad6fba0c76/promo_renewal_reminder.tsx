import React, { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidatePushNotification } from './components/CandidatePushNotification';

/**
 * ## Page: Renewal reminder (screen 5 of 5)
 *
 * The lock screen 3 days before the 399 ₽ renewal: status bar, clock and date,
 * one ivi push notification with a Manage subscription link, and the home indicator.
 */
function PromoRenewalReminder() {
    const [expanded, setExpanded] = useState(true);

    const handleOpen = () => {
        window.location.hash = '#/home';
    };

    const handleAction = () => {
        window.location.hash = '#/profile/subscriptions/manage';
    };

    return (
        <>
            <Sticky side="top" disableBodyPadding stackChildren={false}>
                <StatusBar surface="transparent" />
            </Sticky>
            <CandidatePushNotification
                time="10:00"
                date="Friday, 11 July"
                appName="ivi"
                receivedAt="now"
                title="Your subscription renews in 3 days"
                body="On 14 July we will charge 399 ₽ for the next month. You can cancel anytime."
                actionLabel="Manage subscription"
                wallpaperSrc="/api/v0/assets/by-global-id/gid_asset_452cad7536a74919bdfbfa52036153d5/content"
                wallpaperAlt="Dark blurred lock screen wallpaper"
                expanded={expanded}
                onExpandedChange={setExpanded}
                onOpen={handleOpen}
                onAction={handleAction}
                spacingTop={0}
                spacingBottom={0}
            />
            <Sticky side="bottom" disableBodyPadding stackChildren={false}>
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export default PromoRenewalReminder;
export { PromoRenewalReminder };
