import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { ScrollableTabs } from '@ds/components/ScrollableTabs';
import { BlockHeader } from '@ds/components/BlockHeader';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Purchases
 *
 * Library of the viewer's purchases. Pinned Navbar on top, a large title, All / Rented / Bought
 * tabs, then the Rented and Bought groups of BroadPosterBlock rows. Tab bar pinned at the bottom.
 */
export default function PurchasesScreen() {
    const [tab, setTab] = useState(0);
    const showRented = tab === 0 || tab === 1;
    const showBought = tab === 0 || tab === 2;

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation={false} showBackButton={false} />
            </Sticky>

            <Navbar size="large" style="trugu" showTitle showBackButton={false} spacingTop={0} spacingBottom={4} title="Purchases" />

            <Section spacingTop={0} spacingBottom={4}>
                <ScrollableTabs
                    size="small"
                    ariaLabel="Purchase type"
                    activeIndex={tab}
                    onTabClick={setTab}
                    tabs={[
                        { id: 'all', title: 'All' },
                        { id: 'rented', title: 'Rented' },
                        { id: 'bought', title: 'Bought' },
                    ]}
                />
            </Section>

            {showRented && (
                <Section spacingTop={2} spacingBottom={6} gap="Small">
                    <BlockHeader header="Rented" size="section" />
                    <BroadPosterBlock
                        posterImage="/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content"
                        title="Interstellar"
                        subtitle="Rent · 4K"
                        duration="2 h 49 min · 12+"
                        status="default"
                        statusText="47 h left"
                    />
                    <BroadPosterBlock
                        posterImage="/api/v0/assets/by-global-id/gid_asset_c32637e936b542769f81514dae6f2549/content"
                        title="Avengers: Endgame"
                        subtitle="Rent · HD"
                        duration="3 h 1 min · 12+"
                        status="error"
                        statusText="3 h left"
                    />
                    <BroadPosterBlock
                        posterImage="/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content"
                        title="Cinema Paradiso"
                        subtitle="Rent · HD"
                        duration="2 h 35 min · 12+"
                        status="default"
                        statusText="Not started · 28 days to start"
                    />
                </Section>
            )}

            {showBought && (
                <Section spacingTop={2} spacingBottom={6} gap="Small">
                    <BlockHeader header="Bought" size="section" />
                    <BroadPosterBlock
                        posterImage="/api/v0/assets/by-global-id/gid_asset_911a9bf932084f38b0976a46dc4f0581/content"
                        title="The Godfather"
                        subtitle="Bought · 4K"
                        duration="2 h 55 min · 18+"
                        status="success"
                        statusText="Yours forever"
                    />
                    <BroadPosterBlock
                        posterImage="/api/v0/assets/by-global-id/gid_asset_76084a5936cd436aaf43db96c2210a65/content"
                        title="The Lord of the Rings: The Fellowship of the Ring"
                        subtitle="Bought · HD"
                        duration="2 h 58 min · 12+"
                        status="success"
                        statusText="Yours forever"
                    />
                </Section>
            )}

            <Sticky side="bottom">
                <TabBarApp activeIndex={4} showGradient />
            </Sticky>
        </>
    );
}

export { PurchasesScreen };
