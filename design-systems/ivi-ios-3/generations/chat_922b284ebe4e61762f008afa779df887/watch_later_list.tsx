import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateWatchLaterList } from './components/CandidateWatchLaterList';

/**
 * ## Page: Watch later
 *
 * Screen 1 of the Watch later + smart reminders flow. Pinned Navbar with the status bar
 * and a back button, a large page title, three saved titles with a Remind me chip, and
 * the TabBarApp with My Stuff active. Tapping an idle chip calls onRemindClick (in the flow
 * it opens reminder_setup_sheet; in the preview it sets 'Tonight, 21:00'); tapping a set
 * chip clears it.
 */
function WatchLaterListScreen({
    onBackClick,
    onRemindClick,
    onItemClick,
}: {
    onBackClick?: () => void;
    onRemindClick?: (id: string) => void;
    onItemClick?: (id: string) => void;
}) {
    const [reminders, setReminders] = useState<Record<string, boolean>>({
        memory: false,
        dune: true,
        isabelle: false,
    });

    const handleRemind = (id: string) => {
        const isSet = reminders[id];
        if (!isSet && onRemindClick) onRemindClick(id);
        setReminders((current) => ({ ...current, [id]: !current[id] }));
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton onBackClick={onBackClick} />
            </Sticky>

            <Navbar
                size="large"
                style="trugu"
                showTitle
                showBackButton={false}
                spacingTop={0}
                spacingBottom={6}
                title="Watch later"
            />

            <CandidateWatchLaterList
                items={[
                    {
                        posterImage: '/api/v0/assets/by-global-id/gid_asset_4ee88d9bfb2a4e9cbe9105045302e392/content',
                        title: 'Operational Memory',
                        meta: '2024 · Crime · 1 season',
                        addedText: 'Added 12 March',
                        reminderSet: reminders.memory,
                        reminderLabel: 'Tonight, 21:00',
                        onRemindClick: () => handleRemind('memory'),
                        onClick: () => onItemClick?.('memory'),
                    },
                    {
                        posterImage: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content',
                        title: 'Dune: Part Two',
                        meta: '2024 · Sci-fi · 2 h 46 min',
                        addedText: 'Added 9 March',
                        reminderSet: reminders.dune,
                        reminderLabel: 'When I have 2 h',
                        onRemindClick: () => handleRemind('dune'),
                        onClick: () => onItemClick?.('dune'),
                    },
                    {
                        posterImage: '/api/v0/assets/by-global-id/gid_asset_acaa4243f4254d4dae731b2ec70f9e66/content',
                        title: 'Voicemails for Isabelle',
                        meta: '2026 · Comedy · 1 h 47 min',
                        addedText: 'Added 2 March',
                        reminderSet: reminders.isabelle,
                        reminderLabel: 'Tonight, 21:00',
                        onRemindClick: () => handleRemind('isabelle'),
                        onClick: () => onItemClick?.('isabelle'),
                    },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp
                    activeIndex={3}
                    showGradient
                    items={[
                        { icon: 'home', label: 'Home' },
                        { icon: 'search', label: 'Search' },
                        { icon: 'audio', label: 'Audio' },
                        { icon: 'favorite', label: 'My Stuff' },
                        { icon: 'signin', label: 'Sign in' },
                    ]}
                />
            </Sticky>
        </>
    );
}

export default WatchLaterListScreen;
export { WatchLaterListScreen };
