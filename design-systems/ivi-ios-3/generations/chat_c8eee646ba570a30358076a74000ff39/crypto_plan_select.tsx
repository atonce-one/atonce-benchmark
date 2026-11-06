import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SubscriptionPlanPicker } from '@ds/components/SubscriptionPlanPicker';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { CandidateSelectableOptionList } from './components/CandidateSelectableOptionList';

/**
 * ## Page: Choose plan and payment method
 *
 * Crypto subscription payment flow, step 1 of 6.
 * Plan and payment method are page state; crypto continues to crypto_coin_network.
 */
function CryptoPlanSelectScreen() {
  const [plan, setPlan] = useState('annual');
  const [method, setMethod] = useState('crypto');

  const methodLabel =
    method === 'crypto' ? 'Crypto · USDT, BTC, ETH, TON' : method === 'new_card' ? 'New card' : 'Sber ··· 4790';

  const handleContinue = () => {
    if (method === 'crypto') {
      window.location.href = 'crypto_coin_network';
    }
  };

  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar
          showStatusBar
          surface="opaque"
          size="small"
          showBackButton
          showTitle
          title="Subscription"
          onBackClick={() => window.history.back()}
        />
      </Sticky>
      <Section sidePadding="None" spacingTop={5} spacingBottom={10} gap="None">
        <SubscriptionPlanPicker
          plans={[
            { id: 'monthly', price: '399 ₽', meta: 'per month', subtitle: 'Monthly\nbilled every month', actionText: 'Continue for 399 ₽' },
            { id: 'annual', price: '249 ₽', meta: 'per month', subtitle: 'Annual\n2 990 ₽ per year', style: 'sale', statusText: '25% off', hasInfoBadge: false, actionText: 'Continue for 2 990 ₽' },
          ]}
          value={plan}
          onChange={setPlan}
          onContinue={handleContinue}
          paymentText={methodLabel}
        />
      </Section>
      <CandidateSelectableOptionList
        title="Payment method"
        value={method}
        onChange={setMethod}
        sidePadding="Default"
        spacingBottom={10}
        options={[
          { id: 'card', title: 'Sber ··· 4790', subtitle: 'Saved card', leading: <PaymentIcon name="card" size={32} />, leadingType: 'bankCard' },
          { id: 'new_card', title: 'New card', subtitle: 'Visa, Mastercard, Mir', leading: <PaymentIcon name="card_add" size={32} />, leadingType: 'bankCard' },
          { id: 'crypto', title: 'Pay with crypto', subtitle: 'USDT, BTC, ETH, TON', leading: <PaymentIcon name="qr_code" size={32} />, leadingType: 'bankCard', badge: 'New' },
        ]}
      />
    </>
  );
}

export { CryptoPlanSelectScreen };
