import React, { useState } from 'react';
import type { ComponentProps } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { SubscriptionPlanPicker } from '@ds/components/SubscriptionPlanPicker';
import { TabBarApp } from '@ds/components/TabBarApp';

const heroPosters = [
  { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: '' },
  { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: '' },
  { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Первый отдел' },
  { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: '' },
  { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: '' },
];

const plans: ComponentProps<typeof SubscriptionPlanPicker>['plans'] = [
  { id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'первое списание сегодня', style: 'success', statusText: 'без скидки', hasInfoBadge: false, actionText: 'Оформить за 399 ₽ на месяц' },
  { id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2 990 ₽ ежегодно', style: 'sale', statusText: 'скидка 37%', hasInfoBadge: false, actionText: 'Оформить за 2 990 ₽ на год' },
  { id: 'halfyear', price: '333 ₽', meta: 'в месяц', subtitle: 'при оплате\n1 990 ₽ за полгода', style: 'sale', statusText: 'скидка 17%', hasInfoBadge: false, actionText: 'Оформить за 1 990 ₽ на полгода' },
];

export default function PaywallScreen() {
  const [plan, setPlan] = useState('month');

  const goToPayment = (id: string) => {
    window.location.assign(`payment?plan=${encodeURIComponent(id)}`);
  };

  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar showStatusBar surface="transparent" onBackClick={() => window.history.back()} />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero
          brand="ivi"
          posters={heroPosters}
          artworkMode="figmaFan"
          glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
        />
        <Section sidePadding="None" spacingTop={5} spacingBottom={12} gap="None">
          <SubscriptionPlanPicker
            plans={plans}
            value={plan}
            onChange={setPlan}
            onContinue={goToPayment}
            paymentText="Сбер ··· 4790"
          />
        </Section>
      </Section>
      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export { PaywallScreen };
