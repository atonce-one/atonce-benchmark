import React, { useEffect, useRef, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { TextBadge } from '@ds/components/TextBadge';
import { Button } from '@ds/components/Button';
import { CandidateCardEntryForm } from './components/CandidateCardEntryForm';

type MethodId = 'sber' | 'sbp' | 'newCard';

export default function PromoPaymentScreen() {
  const [method, setMethod] = useState<MethodId>('sber');
  const [cardValid, setCardValid] = useState(false);
  const [paying, setPaying] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const select = (id: MethodId) => (checked: boolean) => {
    if (checked && !paying) setMethod(id);
  };

  const canPay = method === 'newCard' ? cardValid : true;

  const pay = () => {
    if (!canPay || paying) return;
    setPaying(true);
    timer.current = window.setTimeout(() => {
      window.location.href = './promo_success';
    }, 1200);
  };

  return (
    <>
      <Sticky side="top" zIndex={20} stackChildren={false}>
        <Navbar
          showStatusBar
          showBackButton
          showTitle
          title="Payment"
          surface="opaque"
          onBackClick={() => {
            window.location.href = './promo_offer';
          }}
        />
      </Sticky>

      <Section spacingTop={4} spacingBottom={0} gap="None">
        <BlockHeader
          size="section"
          composition="chep"
          header="First month for 1 ₽"
          subheader="Then 399 ₽ per month. Cancel anytime"
        />
      </Section>

      <CellGroup title="Payment method" spacingTop={6} spacingBottom={0}>
        <Cell
          title="Sber ··· 4790"
          iconSize={20}
          leftSide={<PaymentIcon name="card" size={20} />}
          actionType="switcher"
          checked={method === 'sber'}
          onCheckedChange={select('sber')}
          hasDivider
        />
        <Cell
          title="Tinkoff ··· 1123"
          iconSize={20}
          leftSide={<PaymentIcon name="card" size={20} />}
          state="disabled"
          actionType="empty"
          trailingView={<TextBadge size="small" variant="hanoi" label="Expired" />}
          hasDivider
        />
        <Cell
          title="SBP"
          subtitle="Pay in your bank app"
          iconSize={20}
          leftSide={<PaymentIcon name="qr_code" size={20} />}
          actionType="switcher"
          checked={method === 'sbp'}
          onCheckedChange={select('sbp')}
          hasDivider
        />
        <Cell
          title="New card"
          iconSize={20}
          leftSide={<PaymentIcon name="card_add" size={20} />}
          actionType="switcher"
          checked={method === 'newCard'}
          onCheckedChange={select('newCard')}
        />
      </CellGroup>

      {method === 'newCard' && (
        <CandidateCardEntryForm
          spacingTop={4}
          spacingBottom={0}
          disabled={paying}
          labels={{ number: 'Card number', expiry: 'MM/YY', cvc: 'CVC', save: 'Save card for future payments' }}
          errorCaptions={{ number: 'Check the card number', expiry: 'Check the expiry date', cvc: 'Enter 3 digits' }}
          onValidityChange={setCardValid}
        />
      )}

      <Sticky side="bottom" stackChildren={false}>
        <Section background="Primary" spacingTop={3} spacingBottom={6} gap="Tight">
          <Button
            style="primary"
            size={48}
            fullWidth
            label="Pay 1 ₽"
            iconMode={paying ? 'withLoader' : 'noIcon'}
            disabled={!canPay || paying}
            onClick={pay}
          />
          <BlockHeader size="group" header="Renews automatically at 399 ₽ per month" />
        </Section>
      </Sticky>
    </>
  );
}

export { PromoPaymentScreen };
