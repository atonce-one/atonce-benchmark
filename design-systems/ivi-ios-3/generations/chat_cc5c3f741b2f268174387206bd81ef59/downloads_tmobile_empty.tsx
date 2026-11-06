import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Button } from '@ds/components/Button';
import { StorageUsageBar } from '@ds/components/StorageUsageBar';
import { CandidatePartnerPromoBanner } from './components/CandidatePartnerPromoBanner';

/**
 * ## Page: Downloads — empty, with T-Mobile banner
 *
 * The empty Downloads list. The T-Mobile banner stays first under the title,
 * then one icon, one sentence and one secondary button, then the storage bar.
 */
function DownloadsTmobileEmptyScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar />
            </Sticky>

            <Navbar size="large" style="trugu" showTitle showBackButton={false} spacingTop={0} spacingBottom={6} title="Downloads" />

            <CandidatePartnerPromoBanner
                title="T-Mobile customer? Download videos without using your mobile data"
                subtitle="Downloads over the mobile network don't count toward your data allowance."
                accentColor="#E20074"
                primaryLabel="Activate"
                secondaryLabel="Learn more"
                dismissLabel="Dismiss"
            />

            <Section spacingTop={12} spacingBottom={8} gap="Small" className="items-center text-center">
                <div className="flex w-full justify-center">
                    <DefaultIcon name="download" size={56} />
                </div>
                <p className="font-sans text-subtitle font-bold text-text-base-primary">No downloads yet</p>
                <p className="font-sans text-body text-text-base-secondary">Download films and series to watch them offline</p>
                <Button style="secondaryOverlay" size={40} label="Find something to download" />
            </Section>

            <Section spacingTop={4} spacingBottom={8}>
                <StorageUsageBar
                    occupied={0.42}
                    ivi={0}
                    free={0.58}
                    showLegend
                    occupiedLabel="Other files"
                    iviLabel="ivi downloads"
                    freeLabel="Free"
                />
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { DownloadsTmobileEmptyScreen };
