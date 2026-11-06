import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { StorageUsageBar } from '@ds/components/StorageUsageBar';
import { Button } from '@ds/components/Button';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { runtimeVars } from '@ds/components/internal/runtime';

const NB = '\u00A0';
const TMOBILE_MAGENTA = '#E20074';

const PartnerPromoBanner = ({ accentColor, onDismiss }: { accentColor: string; onDismiss: () => void }) => (
    <div className="flex w-full gap-3 overflow-hidden rounded-lg bg-surface-base-plate p-4 font-sans">
        <div className="w-1 shrink-0 self-stretch rounded-full bg-runtime-color" style={runtimeVars({ color: accentColor })} />
        <div className="flex min-w-0 flex-1 flex-col gap-3">
            <div className="flex items-start gap-2">
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-footnote font-bold text-runtime-color" style={runtimeVars({ color: accentColor })}>
                        T-Mobile
                    </span>
                    <span className="text-body font-medium text-text-base-primary">
                        {`T-Mobile customer? Download videos without using your mobile${NB}data`}
                    </span>
                    <span className="text-caption font-regular text-text-base-secondary">
                        {`Downloads over the mobile network don't count toward your data${NB}allowance.`}
                    </span>
                </div>
                <Button
                    style="tertiarySubtle"
                    size={32}
                    iconMode="onlyIcon"
                    icon={<SymbolIcon name="close" size={16} />}
                    ariaLabel="Dismiss"
                    onClick={onDismiss}
                />
            </div>
            <div className="flex items-center gap-2">
                <Button style="primary" size={40} label="Activate" />
                <Button style="tertiary" size={40} label="Learn more" />
            </div>
        </div>
    </div>
);

const DownloadProgressRow = ({
    posterImage,
    title,
    status,
    size,
    progress,
    paused,
}: {
    posterImage: string;
    title: string;
    status: string;
    size: string;
    progress: number;
    paused: boolean;
}) => (
    <div className="flex h-broad-poster w-full items-center gap-3 font-sans">
        <div className="relative h-broad-poster w-broad-poster-image shrink-0 overflow-hidden rounded-md">
            <img loading="lazy" decoding="async" src={posterImage} alt={title} className="block size-full object-cover" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
            <span className="truncate text-body font-medium text-text-base-primary-strong">{title}</span>
            <span className="truncate text-caption font-regular text-text-base-tertiary">{`${status} · ${size}`}</span>
            <div
                className="h-1 w-full overflow-hidden rounded-full bg-surface-base-elevated"
                role="progressbar"
                aria-label={title}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress * 100)}
            >
                <div
                    className={['h-full w-runtime rounded-full', paused ? 'bg-surface-base-selected' : 'bg-surface-brand-primary'].join(' ')}
                    style={runtimeVars({ width: `${progress * 100}%` })}
                />
            </div>
        </div>
        <div className="flex shrink-0 items-center justify-center">
            <SymbolIcon name={paused ? 'round_play' : 'pause_downloading'} size={20} />
        </div>
    </div>
);

/**
 * ## Page: Downloads — with T-Mobile banner
 *
 * Downloads with a partner zero-rating banner on top, in-progress rows, downloaded titles grouped
 * by series and the device storage bar. Chrome is pinned with Sticky.
 */
function DownloadsTmobileScreen() {
    const [showBanner, setShowBanner] = useState(true);

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showExtraButton extraButtonIcon="delete" extraButtonText="Edit" />
            </Sticky>

            <Navbar size="large" style="trugu" showTitle showBackButton={false} spacingTop={0} spacingBottom={6} title="Downloads" />

            {showBanner && (
                <Section spacingTop={0} spacingBottom={6}>
                    <PartnerPromoBanner accentColor={TMOBILE_MAGENTA} onDismiss={() => setShowBanner(false)} />
                </Section>
            )}

            <Section spacingTop={0} spacingBottom={6} gap="Medium">
                <BlockHeader header="Downloading" size="section" />
                <DownloadProgressRow
                    posterImage="/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content"
                    title="The Last Frontier · S1 E4"
                    status="Downloading"
                    size={`412${NB}MB of 1.1${NB}GB`}
                    progress={0.37}
                    paused={false}
                />
                <DownloadProgressRow
                    posterImage="/api/v0/assets/by-global-id/gid_asset_4b2a22bc6a3347f7b10350e1977f0e23/content"
                    title="Night Shift · S2 E1"
                    status="Paused"
                    size={`Waiting for Wi${'\u2011'}Fi`}
                    progress={0}
                    paused
                />
            </Section>

            <Section spacingTop={0} spacingBottom={6} gap="Medium">
                <BlockHeader header="Downloaded" size="section" />
                <BroadPosterBlock
                    posterImage="/api/v0/base/ivi-ios/asset-content/ivi/ios/files/posters/sklif.jpg"
                    title="Sklifosovsky"
                    subtitle={`6${NB}episodes · 3.4${NB}GB`}
                    duration="Series, 16+"
                    status="error"
                    statusText={`Expires in 2${NB}days`}
                />
                <BroadPosterBlock
                    posterImage="/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content"
                    title="The Last Frontier"
                    subtitle={`3${NB}episodes · 2.1${NB}GB`}
                    duration="Series, 16+"
                    status="default"
                    statusText={`Expires in 14${NB}days`}
                />
                <BroadPosterBlock
                    posterImage="/api/v0/base/ivi-ios/asset-content/ivi/ios/files/posters/ironiya-sudby.jpg"
                    title="The Irony of Fate"
                    subtitle={`2.17${NB}GB · 102${NB}min, 12+`}
                    duration="Movie"
                    status="default"
                    statusText={`Expires in 30${NB}days`}
                />
            </Section>

            <Section spacingTop={0} spacingBottom={6}>
                <StorageUsageBar
                    occupied={41}
                    ivi={8}
                    free={15}
                    showLegend
                    occupiedLabel="other files"
                    iviLabel="downloads"
                    freeLabel="free space"
                />
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { DownloadsTmobileScreen };
