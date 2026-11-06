import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import type { TabBarAppItem } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateSmartReminderCard } from './components/CandidateSmartReminderCard';

type SmartSuggestionScreenProps = {
    onWatch?: () => void;
};

const tabBarItems: TabBarAppItem[] = [
    { icon: 'home', label: 'Home' },
    { icon: 'search', label: 'Search' },
    { icon: 'audio', label: 'Audio' },
    { icon: 'favorite', label: 'My Stuff' },
    { icon: 'signin', label: 'Sign in' },
];

/**
 * ## Page: Smart suggestion
 *
 * Screen 3 of the Watch later flow. The "When I have 2 free hours" reminder fires as an
 * in-app suggestion: one smart reminder card under a large page title, with Watch and Snooze.
 * Snooze / Undo toggle page state; Watch calls the host onWatch callback (no playback is faked).
 */
function SmartSuggestionScreen({ onWatch }: SmartSuggestionScreenProps = {}) {
    const [snoozed, setSnoozed] = useState(false);

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation={false} />
            </Sticky>

            <Navbar
                size="large"
                style="trugu"
                showTitle
                showBackButton={false}
                spacingTop={4}
                spacingBottom={6}
                title="For you tonight"
            />

            <CandidateSmartReminderCard
                imageSrc="/api/v0/assets/by-global-id/gid_asset_a53b86adf274497c92031debfd868b97/content"
                overline="Smart reminder"
                headline="You have 90 minutes tonight — finish this film"
                title="Dune: Part Two"
                meta="2024 · Sci-fi · 2 h 46 min"
                progress={57}
                timeLeftText="1 h 12 min left"
                watchLabel="Watch"
                snoozeLabel="Snooze"
                undoLabel="Undo"
                snoozed={snoozed}
                snoozedText="We'll remind you tomorrow at 20:00"
                onWatch={onWatch}
                onSnooze={() => setSnoozed(true)}
                onUndo={() => setSnoozed(false)}
            />

            <Sticky side="bottom">
                <TabBarApp items={tabBarItems} activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export default SmartSuggestionScreen;
export { SmartSuggestionScreen };
