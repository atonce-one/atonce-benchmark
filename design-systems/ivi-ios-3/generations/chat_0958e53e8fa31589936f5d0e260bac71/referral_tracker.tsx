import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BrickTile } from '@ds/components/BrickTile';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Referral tracker
 *
 * Total free days earned, then a short list of invited friends with their status.
 * The space below the list stays empty.
 */
function ReferralTrackerScreen() {
    const openSuccess = () => {
        window.location.href = './referral_success';
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="My invitations"
                    onBackClick={() => {
                        window.location.href = './referral_invite';
                    }}
                />
            </Sticky>

            <Section spacingTop={2} spacingBottom={4}>
                <BrickTile
                    size="phine"
                    header="28 days earned"
                    subheader="2 of 4 friends subscribed"
                    onClick={openSuccess}
                    ariaLabel="View reward"
                />
            </Section>

            <CellGroup title="Invited friends" spacingBottom={4}>
                <Cell
                    size="regular"
                    style="primary"
                    title="Maria K."
                    leftSideType="avatar"
                    leftSide={<Avatar size="esprit" letter="M" alt="Maria K." />}
                    promoText="Subscribed"
                    promoVariant="hanoi"
                    promoLinePosition="below"
                    meta="+14 days"
                    actionType="shevron"
                    onAction={openSuccess}
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Ivan P."
                    leftSideType="avatar"
                    leftSide={<Avatar size="esprit" letter="I" alt="Ivan P." />}
                    promoText="Subscribed"
                    promoVariant="hanoi"
                    promoLinePosition="below"
                    meta="+14 days"
                    actionType="shevron"
                    onAction={openSuccess}
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Olga S."
                    leftSideType="avatar"
                    leftSide={<Avatar size="esprit" letter="O" alt="Olga S." />}
                    promoText="Signed up"
                    promoVariant="york"
                    promoLinePosition="below"
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Dmitry L."
                    leftSideType="avatar"
                    leftSide={<Avatar size="esprit" letter="D" alt="Dmitry L." />}
                    promoText="Invited"
                    promoVariant="sofia"
                    promoLinePosition="below"
                    actionType="empty"
                />
            </CellGroup>

            <Section spacingBottom={6}>
                <Button
                    style="secondaryOverlay"
                    size={48}
                    label="Invite more"
                    fullWidth
                    href="./referral_invite"
                />
            </Section>
        </>
    );
}

export { ReferralTrackerScreen };
