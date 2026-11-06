import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Referral success
 *
 * Screen 6 of 6 of the referral flow: the reward is earned, the subscription end date moves,
 * one primary action returns to watching.
 */
function ReferralSuccessScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showNavigation
                    size="small"
                    showBackButton={false}
                    showExtraButton
                    extraButtonIcon="close"
                    onExtraClick={() => {
                        window.location.href = './referral_tracker';
                    }}
                />
            </Sticky>

            <Section spacingTop={12} spacingBottom={6} gap="Medium">
                <div className="flex justify-center">
                    <PaymentIcon name="gift" size={72} />
                </div>
                <BlockHeader
                    header="You've earned 14 days"
                    subheader="Maria K. subscribed with your link, so your subscription now lasts longer."
                    size="section"
                />
            </Section>

            <CellGroup appearance="plate" sidePadding="Default" spacingBottom={6}>
                <Cell
                    size="regular"
                    style="primary"
                    title="Active until 14 December"
                    subtitle="Active until 30 November"
                    actionType="empty"
                />
            </CellGroup>

            <Section spacingBottom={6}>
                <Button label="Keep watching" style="primary" size={56} fullWidth href="./referral_home" />
            </Section>
        </>
    );
}

export { ReferralSuccessScreen };
