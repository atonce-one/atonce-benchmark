import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Series } from '@ds/components/Series';
import { DeviceIcon } from '@ds/components/DeviceIcon';

/**
 * ## Page: Home · Continue watching
 *
 * Home screen with a single Continue watching row: wide episode cards with progress,
 * remaining time and the device each title was last played on.
 */
function HomeContinueWatchingScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation={false} />
            </Sticky>

            <Navbar size="large" style="trugu" showTitle showBackButton={false} spacingTop={4} spacingBottom={6} title="Home" />

            <Section spacingTop={0} spacingBottom={8} gap="Small" sidePadding="Default">
                <BlockHeader header="Continue watching" size="elsys" composition="tebhat" arrowMode="outsideTitle" fullWidth />
                <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
                    <div className="flex w-full gap-2 overflow-x-auto *:shrink-0 *:snap-start *:first:ml-4 *:last:mr-4">
                        <div className="flex flex-col gap-2">
                            <Series
                                type="horizontalPosterGak"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_faa441e4f6cd447b8ec200334ee0f4d9/content"
                                title="The Last Frontier"
                                subtitle="Season 2, Episode 4"
                                remainingTime="18 min left"
                                progress={62}
                                showTextBadge
                            />
                            <div className="flex items-center gap-1 text-caption text-text-base-secondary">
                                <DeviceIcon name="smart_tv" size={16} />
                                <span>Living Room TV</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <Series
                                type="horizontalPosterGak"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_7249c2e7b5e74f9981c695b208490c4d/content"
                                title="Night Shift"
                                subtitle="2023"
                                remainingTime="41 min left"
                                progress={30}
                                showTextBadge
                            />
                            <div className="flex items-center gap-1 text-caption text-text-base-secondary">
                                <DeviceIcon name="mobile" size={16} />
                                <span>iPad · Tablet</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <Series
                                type="horizontalPosterGak"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_f4f4f25899f84dd6848f45a021f270d8/content"
                                title="Northern Lights"
                                subtitle="Season 1, Episode 7"
                                remainingTime="9 min left"
                                progress={85}
                                showTextBadge
                            />
                            <div className="flex items-center gap-1 text-caption text-text-base-secondary">
                                <DeviceIcon name="telephone" size={16} />
                                <span>iPhone</span>
                            </div>
                        </div>
                    </div>
                </Section>
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { HomeContinueWatchingScreen };
