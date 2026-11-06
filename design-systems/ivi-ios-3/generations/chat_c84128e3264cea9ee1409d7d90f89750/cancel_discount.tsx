import React, { useState } from 'react';
import type { ComponentProps } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { SubscriptionPlanPicker } from '@ds/components/SubscriptionPlanPicker';
import { Button } from '@ds/components/Button';

/**
 * Шаг 7 из 10 флоу удержания подписки: персональная скидка вместо отмены.
 * «Нет, спасибо» ведёт на шаг 8 через колбэк хоста.
 */
function CancelDiscountScreen() {
  const [plan, setPlan] = useState('three_months');

  const heroPosters = [
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: '' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: '' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Первый отдел' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: '' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: '' },
  ];

  const plans: ComponentProps<typeof SubscriptionPlanPicker>['plans'] = [
    {
      id: 'three_months',
      price: '199 ₽',
      meta: 'в месяц',
      subtitle: '3 месяца вместо\n399 ₽ в месяц',
      style: 'sale',
      statusText: 'скидка 50%',
      hasInfoBadge: false,
      actionText: 'Продлить за 199 ₽ в месяц',
    },
    {
      id: 'three_months_once',
      price: '597 ₽',
      meta: 'за 3 месяца',
      subtitle: 'одним платежом\nвместо 1 197 ₽',
      style: 'sale',
      statusText: 'скидка 50%',
      hasInfoBadge: false,
      actionText: 'Продлить за 597 ₽ на 3 месяца',
    },
  ];

  const goToStep8 = () => {
    window.location.hash = 'cancel_step_8';
  };

  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar
          showStatusBar
          surface="transparent"
          showTitle
          title="Шаг 7 из 10"
          onBackClick={() => window.history.back()}
        />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero
          posters={heroPosters}
          artworkMode="figmaFan"
          title="Останьтесь — 3 месяца за полцены"
          glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
        />
        <Section sidePadding="None" spacingTop={5} spacingBottom={4} gap="None">
          <SubscriptionPlanPicker
            plans={plans}
            value={plan}
            onChange={setPlan}
            paymentText="Сбер ··· 4790"
          />
        </Section>
        <Section spacingTop={0} spacingBottom={12} gap="None">
          <Button
            style="lightOverlay"
            size={48}
            fullWidth
            label="Нет, спасибо"
            onClick={goToStep8}
          />
        </Section>
      </Section>
    </>
  );
}

export default CancelDiscountScreen;
export { CancelDiscountScreen };
