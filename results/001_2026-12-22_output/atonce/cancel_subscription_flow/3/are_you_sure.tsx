import { BlockHeader } from '@ds/components/BlockHeader';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { Button } from '@ds/components/Button';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { CandidateCaptionedPosterShelf } from './components/CandidateCaptionedPosterShelf';
import { CandidateDaysLeftMeter } from './components/CandidateDaysLeftMeter';

/**
 * ## Page: Are you sure
 *
 * Step 2 of the cancellation flow: what the viewer would leave behind after the paid period.
 * Days left, October premieres, personal recommendations and downloads, with both ways forward
 * pinned to the bottom.
 */
function AreYouSureScreen() {
    const openSubscription = () => {
        window.location.hash = 'my_subscription';
    };
    const openReasonPicker = () => {
        window.location.hash = 'reason_picker';
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    showTitle={false}
                    showBackButton
                    backButtonText="Back"
                    onBackClick={openSubscription}
                />
            </Sticky>

            <Section spacingTop={2} spacingBottom={5} gap="None">
                <BlockHeader
                    header="Are you sure you want to cancel?"
                    size="page"
                    composition="subheader"
                    subheader={'Here is what you would leave behind after 18\u00a0October.'}
                />
            </Section>

            <CandidateDaysLeftMeter
                daysLeft={12}
                totalDays={30}
                unit="days"
                label="Left in your paid period"
                dateLabel="Access until"
                endDate={'18\u00a0October'}
            />

            <CandidateCaptionedPosterShelf
                header="Coming this October"
                subheader="All five arrive after your access ends"
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content',
                        title: 'Severance',
                        caption: '20\u00a0October',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d74046c6177f42d492555842b4e42d93/content',
                        title: 'The Substance',
                        caption: '22\u00a0October',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                        title: 'Project Hail Mary',
                        caption: '24\u00a0October',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b9d7291b7dec47349fa36fd4910030f7/content',
                        title: 'Radical',
                        caption: '27\u00a0October',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c814a2741c8c4535b65d2aa47c9fcee7/content',
                        title: 'Once Upon a Studio',
                        caption: '30\u00a0October',
                    },
                ]}
            />

            <CandidateCaptionedPosterShelf
                header="Picked for you"
                subheader="Based on what you watch"
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4c3201dc26054f52b99e55721299a9cc/content',
                        title: 'Fight Club',
                        caption: '98% match',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_9a3f7e7c8a64425082715b9e854e05f0/content',
                        title: 'Once Upon a Time in America',
                        caption: '96% match',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_656c50a3a8974c7290824febe0802ae1/content',
                        title: 'Dead Poets Society',
                        caption: '95% match',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_5eb9a322931d4fccaf4ef060eaa00c7b/content',
                        title: 'Perfect Blue',
                        caption: '93% match',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content',
                        title: 'Cinema Paradiso',
                        caption: '91% match',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d10c175f73114dc6a8a843d2a7728761/content',
                        title: 'Psycho',
                        caption: '90% match',
                    },
                ]}
            />

            <Section spacingTop={0} spacingBottom={3} gap="None">
                <BlockHeader
                    header="Your downloads"
                    size="section"
                    composition="subheader"
                    subheader={'3\u00a0titles will stop playing after 18\u00a0October'}
                />
            </Section>

            <Section spacingTop={0} spacingBottom={6} gap="Medium">
                <BroadPosterBlock
                    posterImage="/api/v0/assets/by-global-id/gid_asset_76a5ee6cfe50402fa0231a327022bcce/content"
                    title="Léon: The Professional"
                    subtitle={'1.9\u00a0GB, Full\u00a0HD'}
                    duration={'1\u00a0h 50\u00a0min, 18+'}
                    status="success"
                    statusText="Downloaded"
                    showDownload={false}
                    showAgeBadge={false}
                />
                <BroadPosterBlock
                    posterImage="/api/v0/assets/by-global-id/gid_asset_680b47003b9b46c1a373a9f6dcd831fe/content"
                    title="Your Name"
                    subtitle={'1.6\u00a0GB, Full\u00a0HD'}
                    duration={'1\u00a0h 46\u00a0min, 12+'}
                    status="success"
                    statusText="Downloaded"
                    showDownload={false}
                    showAgeBadge={false}
                />
                <BroadPosterBlock
                    posterImage="/api/v0/assets/by-global-id/gid_asset_2b2844bc8a8342748bcee32767afedd4/content"
                    title="The Empire Strikes Back"
                    subtitle={'2.1\u00a0GB, Full\u00a0HD'}
                    duration={'2\u00a0h 4\u00a0min, 12+'}
                    status="success"
                    statusText="Downloaded"
                    showDownload={false}
                    showAgeBadge={false}
                />
            </Section>

            <Sticky side="bottom">
                <Section background="Primary" gap="Small" spacingTop={3} spacingBottom={6}>
                    <Button
                        label="Keep subscription"
                        style="primary"
                        size={48}
                        fullWidth
                        onClick={openSubscription}
                    />
                    <Button
                        label="Continue cancelling"
                        style="secondaryOverlay"
                        size={48}
                        fullWidth
                        onClick={openReasonPicker}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { AreYouSureScreen };
