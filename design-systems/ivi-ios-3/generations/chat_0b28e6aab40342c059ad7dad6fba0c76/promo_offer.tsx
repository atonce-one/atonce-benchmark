import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { Button } from '@ds/components/Button';
import { CandidateOfferCountdown } from './components/CandidateOfferCountdown';

const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

function PromoOfferScreen() {
  const [deadline] = useState<number>(() => Date.now() + THREE_DAYS_MS);
  const [expired, setExpired] = useState(false);

  const goToPayment = () => {
    if (expired) return;
    window.location.assign('./promo_payment');
  };

  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar
          showStatusBar
          showBackButton
          surface="transparent"
          onBackClick={() => window.history.back()}
        />
      </Sticky>

      <SubscriptionHero
        brand="ivi"
        artworkMode="figmaFan"
        glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
        posters={[
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: '' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: '' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'First Department' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: '' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: '' },
        ]}
      />

      <Section gap="Tight" spacingTop={4} spacingBottom={2}>
        <BlockHeader
          header="First month for 1 ₽"
          subheader="Then 399 ₽ per month. Cancel anytime"
          size="page"
          arrowMode="none"
        />
      </Section>

      <CandidateOfferCountdown
        deadline={deadline}
        label="Offer ends in"
        units={{ days: 'days', hours: 'hours', minutes: 'min', seconds: 'sec' }}
        expiredText="Offer has ended"
        showDays
        variant="plate"
        onExpire={() => setExpired(true)}
        spacingTop={2}
        spacingBottom={4}
      />

      <CellGroup density="subscription" title="What's included" spacingTop={2} spacingBottom={4}>
        <Cell
          title="Thousands of films and series"
          iconSize={20}
          leftSide={<AdvantageIcon name="movies" size={20} />}
          actionType="empty"
          hasDivider
        />
        <Cell
          title="Exclusives"
          subtitle="You can only watch them on ivi"
          iconSize={20}
          leftSide={<AdvantageIcon name="exclusive" size={20} />}
          actionType="empty"
          hasDivider
        />
        <Cell
          title="No ads"
          iconSize={20}
          leftSide={<AdvantageIcon name="no_ads" size={20} />}
          actionType="empty"
          hasDivider
        />
        <Cell
          title="Up to 5 devices"
          subtitle="4K quality where available"
          iconSize={20}
          leftSide={<AdvantageIcon name="quality" size={20} />}
          actionType="empty"
        />
      </CellGroup>

      <CellGroup density="subscription" title="Terms" spacingTop={2} spacingBottom={8}>
        <Cell title="Then 399 ₽ per month" actionType="empty" hasDivider />
        <Cell title="Cancel anytime" subtitle="In Profile → Subscriptions" actionType="empty" />
      </CellGroup>

      <Sticky side="bottom">
        <Section spacingTop={4} spacingBottom={4}>
          <Button
            style="primary"
            size={48}
            fullWidth
            label="Get it for 1 ₽"
            disabled={expired}
            onClick={goToPayment}
          />
        </Section>
      </Sticky>
    </>
  );
}

export default PromoOfferScreen;
export { PromoOfferScreen };
