import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { SubscriptionPlanPicker } from '@ds/components/SubscriptionPlanPicker';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { TabBarApp } from '@ds/components/TabBarApp';

function SubscriptionCheckoutScreen() {
  const [plan, setPlan] = useState('month');

  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar
          showStatusBar
          surface="opaque"
          showBackButton
          onBackClick={() => window.history.back()}
          showTitle
          title="Оформление подписки"
        />
      </Sticky>
      <SubscriptionHero layout="titleOnly" brand="ivi" showLogo title="Выберите тариф" />
      <SubscriptionPlanPicker
        plans={[
          {
            id: 'month',
            price: '399 ₽',
            meta: 'в месяц',
            subtitle: 'оплата каждый месяц',
            style: 'base',
            actionText: 'Оплатить 399 ₽ за месяц',
          },
          {
            id: 'year',
            price: '249 ₽',
            meta: 'в месяц',
            subtitle: 'при оплате\n2 990 ₽ в год',
            style: 'sale',
            statusText: 'скидка 37%',
            hasInfoBadge: false,
            actionText: 'Оплатить 2 990 ₽ за год',
          },
        ]}
        value={plan}
        onChange={setPlan}
        paymentText="Сбер ··· 4790"
        onContinue={() => {
          window.location.href = './subscription_success';
        }}
      />
      <CellGroup
        density="subscription"
        title="Способ оплаты"
        spacingTop={6}
        spacingBottom={6}
        footerInset="text"
        footer="Подписка продлевается автоматически, отменить можно в любой момент в настройках."
      >
        <Cell
          title="Сбер ··· 4790"
          subtitle="Текущая карта"
          iconSize={20}
          leftSide={<PaymentIcon name="card" size={20} />}
          hasDivider
        />
        <Cell
          title="Промокод или сертификат"
          iconSize={20}
          leftSide={<PaymentIcon name="gift" size={20} />}
        />
      </CellGroup>
      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export default SubscriptionCheckoutScreen;
export { SubscriptionCheckoutScreen };
