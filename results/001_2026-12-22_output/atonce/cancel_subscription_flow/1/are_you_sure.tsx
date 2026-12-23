import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { CandidateAccessCountdown } from './components/CandidateAccessCountdown';
import { CandidatePremiereShelf } from './components/CandidatePremiereShelf';

/**
 * ## Page: Are you sure
 *
 * Step 2 of the cancellation flow: the days left, what will be lost and the June premieres,
 * with the keep and continue buttons pinned to the bottom.
 */
function AreYouSureScreen() {
    const openMySubscription = () => {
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
                    size="small"
                    showBackButton
                    backButtonText="Back"
                    onBackClick={openMySubscription}
                    showTitle={false}
                    showExtraButton={false}
                    showCloseButton={false}
                />
            </Sticky>

            <Section spacingTop={2} spacingBottom={4}>
                <BlockHeader
                    size="page"
                    composition="subheader"
                    arrowMode="none"
                    header="Are you sure you want to cancel?"
                    subheader={"On 12\u00a0June you'll lose access to everything below."}
                />
            </Section>

            <CandidateAccessCountdown
                daysLeft={8}
                totalDays={31}
                lowThreshold={3}
                caption="days left"
                endText={'Access ends on 12\u00a0June'}
                startLabel={'12\u00a0May'}
                endLabel={'12\u00a0June'}
                ariaLabel="23 of 31 days of the paid period used, 8 days left"
            />

            <CellGroup appearance="plate" sidePadding="Default" title="What you'll lose">
                <Cell
                    size="regular"
                    title="Personal recommendations"
                    subtitle={'Built from 214\u00a0titles you watched and rated'}
                    iconSize={20}
                    leftSide={<DefaultIcon name="similar" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    title={'12\u00a0downloads'}
                    subtitle={'8.6\u00a0GB that will stop playing on this iPhone'}
                    iconSize={20}
                    leftSide={<DefaultIcon name="download" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <CandidatePremiereShelf
                title="Premieres you'll miss in June"
                subtitle="They come out after your access ends"
                premieres={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
                        releaseDate: '14\u00a0June',
                        title: 'The Super Mario Galaxy Movie',
                        metaText: 'Animation · 2026',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                        releaseDate: '17\u00a0June',
                        title: 'Project Hail Mary',
                        metaText: 'Sci-fi · 2026',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_3447abff801042e9906aa2a9fada643a/content',
                        releaseDate: '19\u00a0June',
                        title: 'The Punisher: One Last Kill',
                        metaText: 'Action · 2026',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content',
                        releaseDate: '22\u00a0June',
                        title: 'Severance',
                        metaText: 'Series · Season\u00a02',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c93a83a506fa4ea69b8efacc0bf5dffb/content',
                        releaseDate: '25\u00a0June',
                        title: 'The Bear',
                        metaText: 'Series · Season\u00a04',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d6395cbc7e9c4bd79ee612d85a4b06b7/content',
                        releaseDate: '28\u00a0June',
                        title: 'The Wild Robot',
                        metaText: 'Animation · 2024',
                    },
                ]}
            />

            <Sticky side="bottom" zIndex={30}>
                <Section background="Primary" gap="Small" spacingTop={2} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Keep my subscription"
                        onClick={openMySubscription}
                    />
                    <Button
                        style="secondaryOverlay"
                        size={48}
                        fullWidth
                        label="Continue cancelling"
                        onClick={openReasonPicker}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { AreYouSureScreen };
