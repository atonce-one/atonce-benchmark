import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { SharingIcon } from '@ds/components/SharingIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { PaymentIcon } from '@ds/components/PaymentIcon';

/**
 * ## Page: Referral landing
 *
 * How the referral program works in three steps, the reward rules and one Invite friends button.
 */
function ReferralLandingScreen() {
  const heroPosters = [
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: '' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: '' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Featured series poster' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: '' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: '' },
  ];

  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar
          showStatusBar
          surface="transparent"
          onBackClick={() => {
            window.location.href = './referral_home';
          }}
        />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero
          posters={heroPosters}
          artworkMode="figmaFan"
          glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
          title="Invite friends — watch for free"
        />
        <Section spacingTop={2} spacingBottom={0} gap="None">
          <p className="text-center text-body text-text-base-secondary">
            Get +14 days of subscription for every friend who subscribes
          </p>
        </Section>
        <Section sidePadding="None" spacingTop={8} spacingBottom={0} gap="Joined">
          <CellGroup density="subscription" title="How it works" titlePlacement="inside" spacingBottom={0}>
            <Cell
              title="1. Share your link"
              subtitle="Send your personal link or code"
              iconSize={20}
              leftSide={<SharingIcon name="invitation" size={20} />}
              hasDivider
            />
            <Cell
              title="2. Your friend signs up"
              subtitle="They get an extended trial as a bonus"
              iconSize={20}
              leftSide={<DefaultIcon name="referral" size={20} />}
              hasDivider
            />
            <Cell
              title="3. You get +14 days"
              subtitle="As soon as your friend subscribes"
              iconSize={20}
              leftSide={<PaymentIcon name="gift" size={20} />}
            />
          </CellGroup>
          <CellGroup density="subscription" title="Rewards" titlePlacement="inside" spacingBottom={0}>
            <Cell
              title="+14 days for each friend"
              subtitle="Added to your current subscription end date"
              iconSize={20}
              leftSide={<PaymentIcon name="gift" size={20} />}
              hasDivider
            />
            <Cell
              title="Trial bonus for your friend"
              subtitle="An extended free trial on sign-up"
              iconSize={20}
              leftSide={<SharingIcon name="join" size={20} />}
            />
          </CellGroup>
        </Section>
        <Section spacingTop={8} spacingBottom={8} gap="Small">
          <Button style="primary" size={56} fullWidth label="Invite friends" href="./referral_invite" />
          <Button style="tertiary" size={40} fullWidth label="My invitations" href="./referral_tracker" />
        </Section>
      </Section>
    </>
  );
}

export { ReferralLandingScreen };
