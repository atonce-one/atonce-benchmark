import React from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { SubscriptionPlanPicker } from '@ds/components/SubscriptionPlanPicker';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';
import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { PaymentIcon } from '@ds/components/PaymentIcon';

export default function DunningOffers() {
  const [plan, setPlan] = React.useState('lite');

  const heroPosters = [
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Featured series poster' },
  ];

  const plans: React.ComponentProps<typeof SubscriptionPlanPicker>['plans'] = [
    { id: 'lite', price: '199 ₽', meta: 'per month', subtitle: 'with ads, 1 device', style: 'sale', statusText: 'save 50%', hasInfoBadge: false, actionText: 'Switch to 199 ₽ / month' },
    { id: 'quarter', price: '299 ₽', meta: 'per month', subtitle: 'when paid\n897 ₽ every 3 months', style: 'sale', statusText: 'save 25%', hasInfoBadge: false, actionText: 'Switch to 897 ₽ / 3 months' },
  ];

  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar showStatusBar surface="transparent" onBackClick={() => window.history.back()} />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={12} gap="None">
        <SubscriptionHero
          layout="single"
          title="Keep watching for less"
          posters={heroPosters}
          glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
        />
        <Section sidePadding="None" spacingTop={5} spacingBottom={12} gap="None">
          <SubscriptionPlanPicker plans={plans} value={plan} onChange={setPlan} paymentText="Your current plan: 399 ₽ / month" />
        </Section>
        <Section sidePadding="None" spacingTop={2} spacingBottom={0} gap="Joined">
          <CellGroup density="subscription" appearance="outlined" spacingBottom={0}>
            <Cell
              title="Pay in parts"
              subtitle="Keep your 399 ₽ plan and pay 4 payments of 100 ₽ every 2 weeks"
              subtitleLines="two"
              iconSize={32}
              leftSide={<PaymentIcon name="card" size={32} />}
              promoText="4 × 100 ₽"
              promoNote="every 2 weeks"
              promoIcon={null}
              actionType="buttonDown"
              buttonText="Split payment"
            />
          </CellGroup>
          <CellGroup density="subscription" title="You keep" titlePlacement="inside" spacingBottom={0}>
            <Cell title="Thousands of movies and series" subtitle="The full ivi catalogue stays available" iconSize={20} leftSide={<AdvantageIcon name="movies" size={20} />} hasDivider />
            <Cell title="ivi exclusives" subtitle="Originals you can only watch on ivi" iconSize={20} leftSide={<AdvantageIcon name="exclusive" size={20} />} />
          </CellGroup>
          <CellGroup density="subscription" title="You lose on the 199 ₽ plan" titlePlacement="inside" titleTone="error" spacingBottom={0}>
            <Cell title="Ad-free viewing" subtitle="Ads play before and during titles" hasDivider />
            <Cell title="Watching on several devices" subtitle="Only 1 device at a time" />
          </CellGroup>
        </Section>
        <Section spacingTop={8} spacingBottom={0} gap="None">
          <Button style="tertiary" size={48} fullWidth label="Retry full payment instead" />
        </Section>
      </Section>
    </>
  );
}
