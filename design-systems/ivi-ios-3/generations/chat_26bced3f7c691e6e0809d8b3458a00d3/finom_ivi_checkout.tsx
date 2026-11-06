import React, { useState } from 'react';
import type { ComponentProps } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { SubscriptionPlanPicker } from '@ds/components/SubscriptionPlanPicker';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { TextBadge } from '@ds/components/TextBadge';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

/**
 * Оплата подписки Иви картой Finom со скидкой 50%. Выбор тарифа — состояние превью,
 * кнопка оплаты не проводит реальных платежей.
 */
function FinomIviCheckoutScreen() {
  const [plan, setPlan] = useState('month');
  const [, setPreviewPlan] = useState<string | null>(null);
  const plans: ComponentProps<typeof SubscriptionPlanPicker>['plans'] = [
    { id: 'month', price: '199 ₽', meta: 'в месяц', subtitle: 'вместо 399 ₽', style: 'sale', statusText: 'скидка 50%', hasInfoBadge: false, actionText: 'Оплатить 199 ₽ за месяц' },
    { id: 'year', price: '125 ₽', meta: 'в месяц', subtitle: 'при оплате\n1495 ₽ вместо 2990 ₽', style: 'sale', statusText: 'скидка 50%', hasInfoBadge: false, actionText: 'Оплатить 1495 ₽ за год' }
  ];
  const discount = plan === 'month' ? '−200 ₽' : '−1495 ₽';
  return <>
    <Sticky side="top" zIndex={20} stackChildren={false}>
      <Navbar showStatusBar surface="opaque" showBackButton showTitle title="Подписка Иви" onBackClick={() => window.history.back()} />
    </Sticky>
    <Section background="Primary" sidePadding="None" spacingTop={0} spacingBottom={0} gap="None">
      <Section spacingTop={4} spacingBottom={4} gap="None">
        <BlockHeader size="page" header="Выберите тариф со скидкой Finom" />
      </Section>
      <Section sidePadding="None" spacingTop={2} spacingBottom={8} gap="None">
        <SubscriptionPlanPicker
          plans={plans}
          value={plan}
          onChange={setPlan}
          onContinue={(id) => setPreviewPlan(id)}
          paymentText="Finom ··· 2211"
        />
      </Section>
      <Section spacingTop={4} spacingBottom={4} gap="None">
        <BlockHeader size="group" header="Детали оплаты" />
      </Section>
      <Section sidePadding="None" spacingTop={0} spacingBottom={8} gap="None">
        <CellGroup spacingTop={0} spacingBottom={0}>
          <Cell
            size="regular"
            style="primary"
            title="Скидка Finom 50%"
            subtitle="При оплате картой Finom"
            iconSize={20}
            leftSide={<PaymentIcon name="discount" size={20} />}
            trailingView={<TextBadge appearance="text" variant="shendi" size="large" label={discount} />}
            actionType="empty"
          />
        </CellGroup>
      </Section>
    </Section>
    <Sticky side="bottom"><TabBarApp variant="indicatorOnly" /></Sticky>
  </>;
}

export { FinomIviCheckoutScreen };
