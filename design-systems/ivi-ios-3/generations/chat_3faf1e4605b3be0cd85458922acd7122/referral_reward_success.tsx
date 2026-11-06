import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Referral reward success
 *
 * Final step of the referral flow: one success icon, one headline, one sentence,
 * the updated subscription end date and a single primary action.
 */
function ReferralRewardSuccessScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showNavigation
                    showBackButton={false}
                    showExtraButton
                    extraButtonIcon="close"
                    onExtraClick={() => {
                        window.location.href = './referral_home';
                    }}
                />
            </Sticky>

            <Section spacingTop={12} spacingBottom={8} gap="Medium" className="items-center text-center">
                <div className="flex w-full justify-center">
                    <SymbolIcon name="success_round" size={72} />
                </div>
                <h1 className="font-bold text-title-s text-text-base-primary">
                    {'You\u2019ve earned 14\u00a0days'}
                </h1>
                <p className="text-body text-text-base-secondary">
                    {'Maria Ivanova subscribed with your invite'}
                </p>
            </Section>

            <Section spacingBottom={8}>
                <Cell
                    size="regular"
                    style="primary"
                    title="Subscription active until"
                    meta={'26\u00a0June\u00a02025'}
                    promoText={'+14\u00a0days'}
                    promoLinePosition="below"
                    actionType="empty"
                />
            </Section>

            <Section gap="Small" spacingBottom={8}>
                <Button label="Start watching" style="primary" size={56} fullWidth href="./referral_home" />
                <Button label="Invite more friends" style="tertiary" size={56} fullWidth href="./referral_invite" />
            </Section>
        </>
    );
}

export { ReferralRewardSuccessScreen };
