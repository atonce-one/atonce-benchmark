import React, { useState } from 'react';
import type { ComponentProps } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SubscriptionPlanPicker } from '@ds/components/SubscriptionPlanPicker';
import { CandidateGiftCardDesignPicker } from './components/CandidateGiftCardDesignPicker';

/**
 * ## Page: Gift — choose plan
 *
 * Step 2 of the gift purchase: a gift card design and one of three durations.
 * Selection is page state; continue is host-handled through onContinue.
 */
export default function GiftChoosePlanScreen({ onContinue, onBack }: { onContinue?: (planId: string) => void; onBack?: () => void }) {
  const [design, setDesign] = useState('winter');
  const [plan, setPlan] = useState('3m');

  const plans: ComponentProps<typeof SubscriptionPlanPicker>['plans'] = [
    { id: '1m', price: '399 ₽', meta: '1 month', subtitle: 'one-time payment', style: 'success', statusText: 'standard price', hasInfoBadge: false, actionText: 'Continue · 399 ₽' },
    { id: '3m', price: '999 ₽', meta: '3 months', subtitle: '333 ₽ per month', style: 'sale', statusText: 'save 16%', hasInfoBadge: false, actionText: 'Continue · 999 ₽' },
    { id: '12m', price: '2 990 ₽', meta: '12 months', subtitle: '249 ₽ per month', style: 'sale', statusText: 'save 37%', hasInfoBadge: false, actionText: 'Continue · 2 990 ₽' },
  ];

  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar
          showStatusBar
          surface="opaque"
          showBackButton
          showTitle
          title="Gift a subscription"
          onBackClick={() => (onBack ? onBack() : window.history.back())}
        />
      </Sticky>
      <CandidateGiftCardDesignPicker
        title="Card design"
        designs={[
          { id: 'winter', imageSrc: '/api/v0/assets/by-global-id/gid_asset_2559f2cdabc943379d7dae71fccdac57/content', label: 'Gift box' },
          { id: 'cinema', imageSrc: '/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content', label: 'Cinema night' },
          { id: 'premiere', imageSrc: '/api/v0/assets/by-global-id/gid_asset_ebdd3a62f8e9417cb8f0bf9664df7e65/content', label: 'Premiere' },
          { id: 'collage', imageSrc: '/api/v0/assets/by-global-id/gid_asset_c88bfbb6fbcd4ab2a27ffd2540ac39e8/content', label: 'Festive glow' },
        ]}
        value={design}
        onChange={setDesign}
        spacingTop={4}
        spacingBottom={6}
      />
      <Section sidePadding="None" spacingTop={2} spacingBottom={12} gap="None">
        <SubscriptionPlanPicker
          plans={plans}
          value={plan}
          onChange={setPlan}
          onContinue={(id) => onContinue?.(id)}
        />
      </Section>
    </>
  );
}

export { GiftChoosePlanScreen };
