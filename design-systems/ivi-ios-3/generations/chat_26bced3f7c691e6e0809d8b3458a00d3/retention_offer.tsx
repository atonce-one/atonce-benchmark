import React, { useState } from 'react';
import type { ComponentProps } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { SubscriptionPlanPicker } from '@ds/components/SubscriptionPlanPicker';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateRetentionPrompt } from './components/CandidateRetentionPrompt';

type RetentionOfferProps = {
  /** Пользователь принял предложение: хост проводит оплату выбранного тарифа. */
  onAcceptOffer?: (planId: string) => void;
  /** Пользователь отказался: хост ведёт на retention_confirm. */
  onDecline?: () => void;
};

/**
 * ## Page: Retention offer
 *
 * Экран 3 из 4 флоу удержания. Персональная скидка: 3 месяца за 199 ₽ или год за 249 ₽ в месяц.
 * Страница оплату не проводит: согласие и отказ передаются хосту через колбэки.
 */
function RetentionOfferScreen({ onAcceptOffer, onDecline }: RetentionOfferProps) {
  const [plan, setPlan] = useState('quarter');

  const plans: ComponentProps<typeof SubscriptionPlanPicker>['plans'] = [
    {
      id: 'quarter',
      price: '199 ₽',
      meta: 'в месяц',
      subtitle: 'первые 3 месяца,\nзатем 399 ₽',
      style: 'sale',
      statusText: 'скидка 50%',
      hasInfoBadge: false,
      actionText: 'Остаться за 199 ₽ в месяц',
    },
    {
      id: 'year',
      price: '249 ₽',
      meta: 'в месяц',
      subtitle: 'при оплате\n2 990 ₽ ежегодно',
      style: 'sale',
      statusText: 'скидка 38%',
      hasInfoBadge: false,
      actionText: 'Остаться за 2 990 ₽ на год',
    },
  ];

  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar showStatusBar surface="transparent" onBackClick={() => window.history.back()} />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero
          layout="single"
          showLogo={false}
          posters={[
            {
              imageSrc: '/api/v0/assets/by-global-id/gid_asset_0d1343f4eda64a5887649dc5df5faff2/content',
              alt: 'Два капитана — скоро на Иви',
            },
          ]}
        />
        <CandidateRetentionPrompt
          title="Останьтесь со скидкой 50%"
          subtitle="Скоро премьера «Двух капитанов» — смотрите её первыми по специальной цене."
          primaryActionText=""
          secondaryActionText=""
          spacingTop={5}
          spacingBottom={0}
        />
        <Section sidePadding="None" spacingTop={5} spacingBottom={0} gap="None">
          <SubscriptionPlanPicker
            plans={plans}
            value={plan}
            onChange={setPlan}
            onContinue={(id) => onAcceptOffer?.(id)}
            paymentText="Сбер ··· 4790"
          />
        </Section>
        <CandidateRetentionPrompt
          title=""
          subtitle=""
          primaryActionText=""
          secondaryActionText="Нет, спасибо, отменить"
          secondaryTone="destructive"
          onSecondaryAction={() => onDecline?.()}
          spacingTop={2}
          spacingBottom={6}
        />
      </Section>
      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export default RetentionOfferScreen;
export { RetentionOfferScreen };
