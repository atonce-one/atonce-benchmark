import { useState } from 'react';
import type { ComponentProps } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { SubscriptionPlanPicker } from '@ds/components/SubscriptionPlanPicker';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Change plan
 *
 * Step 2 of the subscription management flow: compare plans and switch with one primary action.
 */
function ChangePlanScreen() {
  const [plan, setPlan] = useState('year');
  const plans: ComponentProps<typeof SubscriptionPlanPicker>['plans'] = [
    { id: 'month', price: '399\u00a0₽', meta: 'per month', subtitle: 'renews on 30\u00a0November', style: 'success', statusText: 'current', actionText: 'Keep monthly for 399\u00a0₽' },
    { id: 'year', price: '249\u00a0₽', meta: 'per month', subtitle: 'billed\n2\u00a0990\u00a0₽ yearly', style: 'sale', statusText: '25% off', hasInfoBadge: false, actionText: 'Switch to annual for 2\u00a0990\u00a0₽' },
    { id: 'premium', price: '599\u00a0₽', meta: 'per month', subtitle: '4K, HDR and\nDolby Atmos', statusText: 'Premium 4K', hasInfoBadge: false, actionText: 'Switch to Premium 4K for 599\u00a0₽' },
  ];
  const isPremium = plan === 'premium';
  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar showStatusBar showBackButton showTitle title="Change plan" onBackClick={() => window.history.back()} />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero layout="titleOnly" brand="ivi" title="ivi subscription" />
        <Section sidePadding="None" spacingTop={5} spacingBottom={12} gap="None">
          <SubscriptionPlanPicker plans={plans} value={plan} onChange={setPlan} paymentText="Sber ··· 4790" />
        </Section>
        <Section sidePadding="None" spacingTop={2} spacingBottom={12} gap="Joined">
          <CellGroup density="subscription" spacingBottom={0}>
            <Cell title="Thousands of films and series" subtitle="Series, shows, cartoons, anime and world classics" subtitleLines="two" iconSize={20} leftSide={<AdvantageIcon name="movies" size={20} />} hasDivider />
            <Cell title="Exclusive content" subtitle="Available only on ivi" iconSize={20} leftSide={<AdvantageIcon name="exclusive" size={20} />} hasDivider />
            <Cell title="No ads" subtitle="Watch without interruptions" iconSize={20} leftSide={<AdvantageIcon name="no_ads" size={20} />} hasDivider />
            <Cell title={isPremium ? 'Up to 4K and HDR' : 'Full HD quality'} subtitle={isPremium ? 'With Dolby Atmos sound' : 'On every device'} iconSize={20} leftSide={<AdvantageIcon name="quality" size={20} />} />
          </CellGroup>
        </Section>
      </Section>
      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export { ChangePlanScreen };
