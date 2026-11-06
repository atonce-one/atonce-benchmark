import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { CandidatePaymentFlow } from './components/CandidatePaymentFlow';

/**
 * Payment: the whole ivi subscription checkout on one screen.
 * Steps review → processing → success | error switch inside CandidatePaymentFlow.
 * Demo rule: paying via СБП simulates a failed payment, cards succeed. No real transactions.
 */
function PaymentScreen() {
  const [method, setMethod] = useState('sber');

  const methods = [
    { id: 'sber', title: 'Сбер ··· 4790', subtitle: 'Мир, до 08/27', icon: <PaymentIcon name="card" size={32} /> },
    { id: 'tbank', title: 'Т-Банк ··· 1122', subtitle: 'Visa, до 11/26', icon: <PaymentIcon name="card" size={32} /> },
    { id: 'sbp', title: 'СБП', subtitle: 'Оплата через приложение банка', icon: <PaymentIcon name="qr_code" size={32} /> },
  ];

  return (
    <>
      <Sticky side="top" zIndex={20} stackChildren={false}>
        <Navbar
          showStatusBar
          surface="opaque"
          showBackButton
          onBackClick={() => window.history.back()}
          showTitle
          title="Оплата"
        />
      </Sticky>
      <CandidatePaymentFlow
        spacingTop={4}
        spacingBottom={12}
        order={{ title: 'Подписка Иви · 1 месяц', subtitle: 'Фильмы, сериалы и мультфильмы', price: '399 ₽', total: '399 ₽' }}
        methods={methods}
        value={method}
        onMethodChange={setMethod}
        methodsTitle="Способ оплаты"
        totalLabel="Итого"
        payLabel="Оплатить {amount}"
        legalText="Подписка продлевается автоматически каждый месяц, отключить автопродление можно в профиле."
        successTitle="Подписка оформлена"
        successText="Следующее списание 8 ноября"
        successActionLabel="Смотреть"
        errorTitle="Не удалось оплатить"
        errorText="Попробуйте ещё раз или выберите другой способ оплаты"
        retryLabel="Повторить"
        simulateResult={method === 'sbp' ? 'error' : 'success'}
        onDone={() => window.history.back()}
      />
      <Sticky side="bottom" disableBodyPadding stackChildren={false}>
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export default PaymentScreen;
export { PaymentScreen };
