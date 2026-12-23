import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Navbar } from '@ds/components/Navbar';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { CandidateAccessCountdown } from './components/CandidateAccessCountdown';

/**
 * ## Page: Are you sure
 *
 * Second step of the cancellation flow: days left, this month's premieres,
 * recommendations and downloads, then the choice to keep or to continue.
 */
function RetentionLossScreen() {
    const openMySubscription = () => {
        window.location.hash = 'my_subscription';
    };
    const openCancelReason = () => {
        window.location.hash = 'cancel_reason';
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    showBackButton
                    backButtonStyle="default"
                    backButtonText="Back"
                    showTitle={false}
                    showExtraButton={false}
                    showCloseButton={false}
                    onBackClick={openMySubscription}
                />
            </Sticky>

            <Section spacingTop={2} spacingBottom={5}>
                <BlockHeader
                    header="Are you sure you want to leave?"
                    size="page"
                    composition="subheader"
                    subheader={'After 18\u00a0November, all of this goes away.'}
                    arrowMode="none"
                />
            </Section>

            <Section spacingBottom={6}>
                <CandidateAccessCountdown
                    daysLeft={9}
                    unit="days left"
                    text={'Access until 18\u00a0November'}
                    periodDays={31}
                    startLabel={'18\u00a0October'}
                    endLabel={'18\u00a0November'}
                    endingSoonDays={3}
                />
            </Section>

            <PosterShelf
                variant="default"
                header="Premieres you’ll miss this month"
                showSeeAll={false}
                spacingBottom={6}
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                        alt: 'Project Hail Mary',
                        textBadgeText: '19\u00a0November',
                        textBadgeVariant: 'dark',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
                        alt: 'The Super Mario Galaxy Movie',
                        textBadgeText: '21\u00a0November',
                        textBadgeVariant: 'dark',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_f98957f789cf4e90bc83c2e53f6bc00c/content',
                        alt: 'Swapped',
                        textBadgeText: '24\u00a0November',
                        textBadgeVariant: 'dark',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_07f69baa87614d038c648594c04c3431/content',
                        alt: 'Remarkably Bright Creatures',
                        textBadgeText: '26\u00a0November',
                        textBadgeVariant: 'dark',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_3447abff801042e9906aa2a9fada643a/content',
                        alt: 'The Punisher: One Last Kill',
                        textBadgeText: '28\u00a0November',
                        textBadgeVariant: 'dark',
                    },
                ]}
            />

            <CellGroup title="You’ll also lose" appearance="plate" sidePadding="Default" spacingBottom={6}>
                <Cell
                    size="regular"
                    title="Personal recommendations"
                    subtitle={'48\u00a0titles picked for you, based on 126\u00a0ratings'}
                    subtitleLines="two"
                    iconSize={20}
                    leftSide={<DefaultIcon name="similar" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    title="Downloads"
                    subtitle={'12\u00a0films and episodes, 8.4\u00a0GB'}
                    subtitleLines="two"
                    iconSize={20}
                    leftSide={<DefaultIcon name="download" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={2} spacingBottom={4} background="Primary">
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
                        label="Continue to cancel"
                        onClick={openCancelReason}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { RetentionLossScreen };
