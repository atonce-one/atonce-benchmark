import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { SubscriptionPromoCard } from '@ds/components/SubscriptionPromoCard';
import { TextBadge } from '@ds/components/TextBadge';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { Button } from '@ds/components/Button';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Retention offer
 *
 * Step 5 of the cancellation flow, shown after the user picks a reason.
 * One offer — 50% off for 3 months — with a single primary accept button and a tertiary
 * 'Cancel anyway' action.
 */
function RetentionOfferScreen() {
  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar showStatusBar surface="transparent" onBackClick={() => window.history.back()} />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero
          layout="fan"
          artworkMode="figmaFan"
          posters={[
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: '' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: '' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'First Department' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: '' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: '' },
          ]}
          glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
        />
        <Section sidePadding="Default" spacingTop={5} spacingBottom={0} gap="Small">
          <TextBadge appearance="promo" label={'\u221250%'} />
          <SubscriptionPromoCard
            loading="eager"
            mediaType="posters"
            brand="ivi"
            title={'50% off for 3\u00A0months'}
            subtitle={'Stay with us: 199\u00A0\u20BD a month instead of 399\u00A0\u20BD, then 399\u00A0\u20BD a month, cancel anytime'}
            posters={[
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_606b7ee6d31b477389a49c8cd0e722d7/content', alt: 'Distant City 2' },
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_519541c55773480db30e05c67806cb94/content', alt: 'Partisans' },
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_78e9dce0660342538a75767850bae2d4/content', alt: '' },
            ]}
            hasButton
            buttonText="Get 50% off"
            buttonSize={32}
          />
        </Section>
        <Section sidePadding="None" spacingTop={8} spacingBottom={0} gap="None">
          <CellGroup density="subscription" title="What you keep" titlePlacement="inside" spacingBottom={0}>
            <Cell title="Thousands of films and series" iconSize={20} actionType="empty" leftSide={<AdvantageIcon name="movies" size={20} />} hasDivider />
            <Cell title="Exclusives you can only watch on ivi" iconSize={20} actionType="empty" leftSide={<AdvantageIcon name="exclusive" size={20} />} hasDivider />
            <Cell title="No ads" iconSize={20} actionType="empty" leftSide={<AdvantageIcon name="no_ads" size={20} />} />
          </CellGroup>
        </Section>
        <Section sidePadding="Default" spacingTop={6} spacingBottom={12} gap="None">
          <Button style="tertiary" size={48} label="Cancel anyway" fullWidth />
        </Section>
      </Section>
      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export { RetentionOfferScreen };
