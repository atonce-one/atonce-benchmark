import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { TextBadge } from '@ds/components/TextBadge';
import { Section } from '@ds/components/Section';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Notifications inbox
 *
 * Recent series alerts. Unread rows carry a "New" status and a brand dot;
 * episode alerts open push_episode_player, season alerts open series_notify.
 */
function NotificationsInboxScreen() {
    const [filter, setFilter] = useState<'all' | 'unread'>('all');
    const [readAll, setReadAll] = useState(false);

    const unreadBreakingBad = !readAll;
    const unreadShogun = !readAll;
    const unreadCount = readAll ? 0 : 2;
    const showAll = filter === 'all';

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showExtraButton
                    extraButtonText="Read all"
                    onExtraClick={() => setReadAll(true)}
                />
            </Sticky>

            <Navbar
                size="large"
                style="trugu"
                showTitle
                showBackButton={false}
                spacingTop={0}
                spacingBottom={2}
                title="Notifications"
            />

            <Section spacingTop={0} spacingBottom={2}>
                <span className="flex">
                    <TextBadge
                        size="medium"
                        label={unreadCount > 0 ? `${unreadCount} unread` : 'All read'}
                    />
                </span>
            </Section>

            <CategoryTabs
                spacingTop={2}
                spacingBottom={4}
                onItemClick={(index) => setFilter(index === 1 ? 'unread' : 'all')}
                items={[
                    { label: 'All', status: filter === 'all' ? 'selected' : 'idle', showIcon: false },
                    { label: 'Unread', status: filter === 'unread' ? 'selected' : 'idle', showIcon: false },
                ]}
            />

            <Section spacingTop={0} spacingBottom={6} gap="Medium">
                {(showAll || unreadBreakingBad) && (
                    <a href="push_episode_player" className="flex items-center gap-3">
                        <BroadPosterBlock
                            className="flex-1 min-w-0"
                            posterImage="/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content"
                            title="Breaking Bad"
                            subtitle="New episode S5 E14 “Ozymandias” is out"
                            duration="2 h ago"
                            status={unreadBreakingBad ? 'success' : 'default'}
                            statusText={unreadBreakingBad ? 'New' : 'Watch episode'}
                        />
                        {unreadBreakingBad && (
                            <span aria-label="Unread" className="size-2 shrink-0 rounded-full bg-surface-brand-primary" />
                        )}
                    </a>
                )}

                {(showAll || unreadShogun) && (
                    <a href="series_notify" className="flex items-center gap-3">
                        <BroadPosterBlock
                            className="flex-1 min-w-0"
                            posterImage="/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content"
                            title="Shōgun"
                            subtitle="Season 2 premieres today"
                            duration="5 h ago"
                            status={unreadShogun ? 'success' : 'default'}
                            statusText={unreadShogun ? 'New' : 'Open series'}
                        />
                        {unreadShogun && (
                            <span aria-label="Unread" className="size-2 shrink-0 rounded-full bg-surface-brand-primary" />
                        )}
                    </a>
                )}

                {showAll && (
                    <a href="series_notify" className="flex items-center gap-3">
                        <BroadPosterBlock
                            className="flex-1 min-w-0"
                            posterImage="/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content"
                            title="Squid Game"
                            subtitle="New season is coming on 12 May"
                            duration="Yesterday"
                            status="default"
                            statusText="Open series"
                        />
                    </a>
                )}

                {showAll && (
                    <a href="push_episode_player" className="flex items-center gap-3">
                        <BroadPosterBlock
                            className="flex-1 min-w-0"
                            posterImage="/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content"
                            title="Breaking Bad"
                            subtitle="New episode S5 E13 “To’hajiilee”"
                            duration="3 days ago"
                            status="default"
                            statusText="Watch episode"
                        />
                    </a>
                )}
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={4} showGradient />
            </Sticky>
        </>
    );
}

export { NotificationsInboxScreen };
