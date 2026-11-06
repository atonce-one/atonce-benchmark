import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { TextBadge } from '@ds/components/TextBadge';

/**
 * ## Page: Gift checkout
 *
 * Step 4 of the gift purchase. Order summary plus payment method selection
 * (saved card or Apple Pay). The selected method is page state; payment itself
 * is a host callback.
 */
function GiftCheckoutScreen() {
  const [method, setMethod] = useState<'card' | 'applePay'>('card');

  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar
          showStatusBar
          surface="opaque"
          showBackButton
          showTitle
          title="Checkout"
          onBackClick={() => window.history.back()}
        />
      </Sticky>

      <CellGroup title="Order" spacingTop={4} spacingBottom={6}>
        <Cell title="ivi gift subscription" meta="3 months" size="regular" actionType="empty" hasDivider />
        <Cell title="Recipient" meta="Anna" size="regular" actionType="empty" hasDivider />
        <Cell title="Delivery" meta="Today" size="regular" actionType="empty" hasDivider />
        <Cell
          title="Total"
          size="regular"
          actionType="empty"
          trailingView={<TextBadge variant="beirut" size="large" label="999 ₽" />}
        />
      </CellGroup>

      <CellGroup
        title="Payment method"
        spacingTop={0}
        spacingBottom={8}
        footer={
          <Button
            style="primary"
            size={48}
            fullWidth
            label="Pay 999 ₽"
            secondaryText={method === 'applePay' ? 'Apple Pay' : undefined}
          />
        }
      >
        <div
          role="radio"
          aria-checked={method === 'card'}
          tabIndex={0}
          onClick={() => setMethod('card')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') setMethod('card');
          }}
        >
          <Cell
            title="Visa ··· 4790"
            size="regular"
            style="primary"
            iconSize={20}
            leftSide={<PaymentIcon name="card" size={20} />}
            actionType="empty"
            hasDivider
          />
        </div>
        <div
          role="radio"
          aria-checked={method === 'applePay'}
          tabIndex={0}
          onClick={() => setMethod('applePay')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') setMethod('applePay');
          }}
        >
          <Cell
            title="Apple Pay"
            size="regular"
            style="primary"
            iconSize={20}
            leftSide={<PaymentIcon name="payment" size={20} />}
            actionType="empty"
          />
        </div>
      </CellGroup>
    </>
  );
}

export default GiftCheckoutScreen;
export { GiftCheckoutScreen };
