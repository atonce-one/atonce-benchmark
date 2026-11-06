import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { TextBadge } from '@ds/components/TextBadge';
import { SharingIcon } from '@ds/components/SharingIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { PaymentIcon } from '@ds/components/PaymentIcon';

/**
 * ## Page: Referral landing
 *
 * Referral flow screen 2 of 6: how the programme works in three steps, the two reward rules,
 * one primary Invite friends button and a tertiary link to the invitations tracker.
 */
function ReferralLandingScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showTitle title="Invite friends" onBackClick={() => window.history.back()} />
            </Sticky>
            <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
                <SubscriptionHero
                    title={'Get free days of\u00A0ivi for every friend'}
                    brand="ivi"
                    posters={[
                        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: '' },
                        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: '' },
                        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: '' },
                        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: '' },
                        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: '' },
                    ]}
                    artworkMode="figmaFan"
                    glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
                />
                <Section sidePadding="None" spacingTop={5} spacingBottom={0} gap="Joined">
                    <CellGroup density="subscription" title="How it works" titlePlacement="inside" spacingBottom={0}>
                        <Cell
                            title="Share your link or code"
                            subtitle="Send it to a friend in any messenger"
                            iconSize={20}
                            leftSide={<SharingIcon name="invitation" size={20} />}
                            actionType="empty"
                            hasDivider
                        />
                        <Cell
                            title="Your friend signs up"
                            subtitle={'And gets a trial bonus: 30\u00A0days for\u00A01\u00A0₽'}
                            iconSize={20}
                            leftSide={<DefaultIcon name="user_add" size={20} />}
                            actionType="empty"
                            hasDivider
                        />
                        <Cell
                            title="Your friend subscribes"
                            subtitle={'You get +14\u00A0days of\u00A0subscription'}
                            iconSize={20}
                            leftSide={<PaymentIcon name="gift" size={20} />}
                            actionType="empty"
                        />
                    </CellGroup>
                    <CellGroup density="subscription" title="Rules" titlePlacement="inside" spacingBottom={0}>
                        <Cell
                            title="For each friend who subscribes"
                            iconSize={20}
                            leftSide={<PaymentIcon name="gift" size={20} />}
                            trailingView={<TextBadge label={'+14\u00A0days'} />}
                            actionType="empty"
                            hasDivider
                        />
                        <Cell
                            title="Your friend gets a trial bonus"
                            iconSize={20}
                            leftSide={<PaymentIcon name="discount" size={20} />}
                            trailingView={<TextBadge label={'30\u00A0days for\u00A01\u00A0₽'} />}
                            actionType="empty"
                        />
                    </CellGroup>
                </Section>
                <Section spacingTop={8} spacingBottom={12} gap="Small">
                    <Button style="primary" size={56} fullWidth label="Invite friends" href="./referral_invite" />
                    <Button style="tertiary" size={40} fullWidth label="My invitations" href="./referral_tracker" />
                </Section>
            </Section>
        </>
    );
}

export { ReferralLandingScreen };
