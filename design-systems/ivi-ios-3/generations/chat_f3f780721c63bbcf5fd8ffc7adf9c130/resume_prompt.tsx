import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Series } from '@ds/components/Series';
import { DeviceIcon } from '@ds/components/DeviceIcon';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Resume from another device
 *
 * A decision sheet with a close control: the title still with its progress at 32:14,
 * the device line naming Living Room TV, the question, one primary Continue button
 * and a secondary Start over button. No tab bar.
 */
function ResumePromptScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showNavigation
                    showBackButton={false}
                    showTitle
                    title="Resume watching"
                    showExtraButton
                    extraButtonIcon="close"
                />
            </Sticky>

            <Section spacingTop={4} spacingBottom={4} gap="Medium">
                <Series
                    type="horizontalPoster"
                    posterUrl="/api/v0/assets/by-global-id/gid_asset_9070fb2c222846e98db6ca615ae3c561/content"
                    title="The Last Frontier"
                    subtitle="Season 2, Episode 4"
                    seasonInfo="Season 2, Episode 4"
                    progress={62}
                    remainingTime="32:14"
                    loading="eager"
                />
                <div className="flex items-center gap-2">
                    <DeviceIcon name="smart_tv" size={20} />
                    <span className="text-caption text-text-base-secondary">Living Room TV</span>
                </div>
            </Section>

            <Section spacingTop={2} spacingBottom={6} gap="Small">
                <BlockHeader header="Continue from 32:14?" />
                <span className="text-caption text-text-base-secondary">You stopped here on Living Room TV</span>
            </Section>

            <Section spacingTop={0} spacingBottom={8} gap="Small">
                <Button label="Continue" style="primary" size={56} fullWidth />
                <Button label="Start over" style="secondaryOverlay" size={56} fullWidth />
            </Section>
        </>
    );
}

export { ResumePromptScreen };
