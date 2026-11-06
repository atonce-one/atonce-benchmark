import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { BlockHeader } from '@ds/components/BlockHeader';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { StorageUsageBar } from '@ds/components/StorageUsageBar';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { Series } from '@ds/components/Series';
import { SymbolIcon } from '@ds/components/SymbolIcon';

/**
 * ## Page: Downloads with T-Mobile banner
 *
 * Downloads list with a T-Mobile zero-rating promo plate at the top, in-progress downloads,
 * downloaded titles grouped by series, and the device storage bar.
 */
export default function DownloadsTmobileScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showExtraButton extraButtonIcon="delete" extraButtonText="Edit" />
            </Sticky>

            <Navbar size="large" style="trugu" showTitle showBackButton={false} spacingTop={0} spacingBottom={6} title="Downloads" />

            <Section spacingTop={0} spacingBottom={6} backgroundColor="#E20074" gap="Small" className="mx-4 rounded-lg p-4">
                <div className="flex items-start gap-2">
                    <BlockHeader
                        size="section"
                        composition="chep"
                        header="T-Mobile customer? Download videos without using your mobile data"
                        subheader="Downloads over the mobile network don't count toward your data allowance."
                    />
                    <Button
                        style="tertiarySubtle"
                        size={32}
                        iconMode="onlyIcon"
                        ariaLabel="Dismiss"
                        icon={<SymbolIcon name="close" size={16} />}
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Button style="primary" size={40} label="Activate" />
                    <Button style="tertiarySubtle" size={40} label="Learn more" />
                </div>
            </Section>

            <Section spacingTop={6} spacingBottom={6} gap="Medium">
                <BlockHeader header="Downloading" size="section" />
                <Series
                    type="horizontalPoster"
                    posterUrl="/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content"
                    title="The Last Frontier · S1&nbsp;E4"
                    subtitle="412&nbsp;MB of 1.1&nbsp;GB · Downloading"
                    description="412&nbsp;MB of 1.1&nbsp;GB · Downloading"
                    progress={37}
                />
                <Series
                    type="horizontalPoster"
                    posterUrl="/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content"
                    title="Night Shift · S2&nbsp;E1"
                    subtitle="Paused · Waiting for Wi‑Fi"
                    description="Paused · Waiting for Wi‑Fi"
                    progress={0}
                />
            </Section>

            <Section spacingTop={0} spacingBottom={6} gap="Medium">
                <BlockHeader header="Downloaded" size="section" />
                <BroadPosterBlock
                    posterImage="/api/v0/base/ivi-ios/asset-content/ivi/ios/files/posters/sklif.jpg"
                    title="Sklifosovsky"
                    subtitle="6&nbsp;episodes"
                    duration="3.4&nbsp;GB"
                    status="error"
                    statusText="Expires in 2&nbsp;days"
                />
                <BroadPosterBlock
                    posterImage="/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content"
                    title="The Last Frontier"
                    subtitle="3&nbsp;episodes"
                    duration="2.1&nbsp;GB"
                    status="default"
                    statusText="Expires in 14&nbsp;days"
                />
                <BroadPosterBlock
                    posterImage="/api/v0/assets/by-global-id/gid_asset_49e74f5056534c37a4b507632c2cbb27/content"
                    title="The Irony of Fate"
                    subtitle="2.17&nbsp;GB"
                    duration="102&nbsp;min, 12+"
                    status="default"
                    statusText="Expires in 30&nbsp;days"
                />
            </Section>

            <Section spacingTop={0} spacingBottom={8}>
                <StorageUsageBar
                    occupied={48}
                    ivi={12}
                    free={40}
                    showLegend
                    occupiedLabel="Other files"
                    iviLabel="Downloads"
                    freeLabel="Free space"
                />
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { DownloadsTmobileScreen };
