import React, { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

function AudioDescriptionSettingsScreen() {
    const [enabled, setEnabled] = useState(true);
    const [language, setLanguage] = useState(0);

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar surface="opaque" showBackButton showTitle title="Audio description" />
            </Sticky>

            <CellGroup spacingTop={4} spacingBottom={6}>
                <Cell
                    title="Audio description"
                    actionType="switcher"
                    checked={enabled}
                    onCheckedChange={setEnabled}
                />
            </CellGroup>

            <Section gap="Small" spacingBottom={2}>
                <BlockHeader header="Language" size="section" arrowMode="none" />
            </Section>
            <CategoryTabs
                spacingBottom={6}
                onItemClick={setLanguage}
                items={[
                    { label: 'English', status: language === 0 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Russian', status: language === 1 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Spanish', status: language === 2 ? 'selected' : 'idle', showIcon: false },
                    { label: 'French', status: language === 3 ? 'selected' : 'idle', showIcon: false },
                ]}
            />

            <Section gap="Medium" spacingBottom={8}>
                <BlockHeader header="Available with audio description" size="section" arrowMode="none" />
                <BroadPosterBlock
                    posterImage="/api/v0/assets/by-global-id/gid_asset_e2c072fe32ba4a1c8d104c90aed539c1/content"
                    title="Miracle in Cell No. 7"
                    subtitle="2019 · Drama"
                    duration="2 h 12 min"
                    status="success"
                    statusText="Audio description"
                />
                <BroadPosterBlock
                    posterImage="/api/v0/assets/by-global-id/gid_asset_0b0d71f8cae84cbcba1abb36737877cc/content"
                    title="The Brownie"
                    subtitle="2019 · Family"
                    duration="1 h 32 min"
                    status="success"
                    statusText="Audio description"
                />
                <BroadPosterBlock
                    posterImage="/api/v0/assets/by-global-id/gid_asset_fa4bf8260c4b4ea2b0b5bb34ccb4474f/content"
                    title="The Pianist"
                    subtitle="2002 · Drama"
                    duration="2 h 30 min"
                    status="success"
                    statusText="Audio description"
                />
            </Section>
        </>
    );
}

export { AudioDescriptionSettingsScreen };
export default AudioDescriptionSettingsScreen;
