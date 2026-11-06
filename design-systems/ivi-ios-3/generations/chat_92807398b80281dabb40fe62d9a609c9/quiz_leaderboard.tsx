import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

function QuizLeaderboardScreen() {
    const [activeTab, setActiveTab] = useState(0);
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Friends leaderboard"
                    onBackClick={() => { window.location.hash = 'quiz_results'; }}
                />
            </Sticky>
            <CellGroup title="This week" spacingTop={4} spacingBottom={6}>
                <Cell
                    size="regular"
                    style="primary"
                    actionType="empty"
                    leftSideType="avatar"
                    leftSide={<Avatar size="athena" imageSrc="/api/v0/assets/by-global-id/gid_asset_c1b5c8c0ad294b659cab9cca99920130/content" alt="Maria K." />}
                    title="1. Maria K."
                    subtitle="12-day streak"
                    meta="2 340 pts"
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    actionType="empty"
                    leftSideType="avatar"
                    leftSide={<Avatar size="athena" imageSrc="/api/v0/assets/by-global-id/gid_asset_b231b3a8357a4cd082b190b7a1b92de1/content" alt="Alex" />}
                    title="2. You"
                    subtitle="6-day streak"
                    meta="2 110 pts"
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    actionType="empty"
                    leftSideType="avatar"
                    leftSide={<Avatar size="athena" imageSrc="/api/v0/assets/by-global-id/gid_asset_78b7646a68584e5589eab86e8ab4a2e5/content" alt="Dmitry S." />}
                    title="3. Dmitry S."
                    subtitle="3-day streak"
                    meta="1 870 pts"
                />
            </CellGroup>
            <Sticky side="bottom">
                <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
            </Sticky>
        </>
    );
}

export { QuizLeaderboardScreen };
