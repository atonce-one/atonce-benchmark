import React, { useEffect, useRef, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Section } from '@ds/components/Section';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';
import { TabBarApp } from '@ds/components/TabBarApp';

type PlanId = 'basic' | 'standard' | 'premium';

const PLANS: Record<PlanId, { name: string; subtitle: string; price: number }> = {
  basic: { name: 'Basic', subtitle: 'HD 720p · 1 device · With ads', price: 4.99 },
  standard: { name: 'Standard', subtitle: 'Full HD · 2 devices · No ads', price: 8.99 },
  premium: { name: 'Premium', subtitle: '4K HDR · 4 devices · No ads', price: 12.99 },
};

function readPlanId(): PlanId {
  if (typeof window === 'undefined') return 'standard';
  const value = new URLSearchParams(window.location.search).get('plan');
  return value === 'basic' || value === 'standard' || value === 'premium' ? value : 'standard';
}

/**
 * ## Page: Checkout
 *
 * Part 3 of Paywall → Plan comparison → Checkout → Success.
 * The plan comes from the ?plan= query parameter; promo and total state live in page state;
 * STREAM20 takes 20% off the first month.
 */
function CheckoutScreen() {
  const [planId] = useState<PlanId>(readPlanId);
  const [code, setCode] = useState('');
  const [promo, setPromo] = useState<'none' | 'applied' | 'error'>('none');
  const [paying, setPaying] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const plan = PLANS[planId];
  const basePrice = plan.price;
  const discountedPrice = Math.round(basePrice * 80) / 100;
  const baseTotal = `$${basePrice.toFixed(2)}`;
  const discountedTotal = `$${discountedPrice.toFixed(2)}`;
  const total = promo === 'applied' ? discountedTotal : baseTotal;

  const handleChange = (value: string) => {
    setCode(value);
    if (promo === 'error') setPromo('none');
  };

  const handleApply = () => {
    if (code.trim().toUpperCase() === 'STREAM20') {
      setPromo('applied');
    } else {
      setPromo('error');
    }
  };

  const handlePay = () => {
    if (paying) return;
    setPaying(true);
    timer.current = window.setTimeout(() => {
      window.location.assign(`./checkout_success?plan=${planId}`);
    }, 1200);
  };

  const caption =
    promo === 'applied'
      ? 'STREAM20 applied · −20%'
      : promo === 'error'
        ? "This code isn't valid"
        : undefined;

  return (
    <>
      <Sticky side="top" stackChildren={false}>
        <Navbar
          surface="opaque"
          showStatusBar
          showBackButton
          showTitle
          title="Checkout"
          onBackClick={() => window.location.assign('./plan_comparison')}
        />
      </Sticky>

      <CellGroup title="Your plan" spacingTop={4} spacingBottom={0}>
        <Cell
          title={plan.name}
          subtitle={plan.subtitle}
          meta={`$${plan.price}/mo`}
          iconSize={20}
          leftSide={<PaymentIcon name="payment" size={20} />}
          actionType="empty"
          hasDivider={promo === 'applied'}
        />
        {promo === 'applied' ? (
          <Cell
            title="First month with STREAM20"
            meta={discountedTotal}
            iconSize={20}
            leftSide={<PaymentIcon name="discount" size={20} />}
            actionType="empty"
          />
        ) : null}
      </CellGroup>

      <CellGroup title="Payment method" spacingTop={6} spacingBottom={0}>
        <Cell
          title="Visa ··· 4790"
          meta="Change"
          iconSize={20}
          leftSide={<PaymentIcon name="card" size={20} />}
          actionType="shevron"
        />
      </CellGroup>

      <Section spacingTop={6} spacingBottom={8} gap="Medium">
        <Input
          placeholder="Promo code"
          value={code}
          onChange={handleChange}
          rightSideType="button"
          rightSide="Apply"
          rightAriaLabel="Apply"
          hasRightSide
          onRightClick={handleApply}
          reaction={promo === 'error' ? 'error' : 'normal'}
          caption={caption}
          hasCaption={caption !== undefined}
          ariaLabel="Promo code"
        />
        <Button
          style="primary"
          size={48}
          fullWidth
          label={`Pay ${total}`}
          secondaryText="Visa ··· 4790"
          iconMode={paying ? 'withLoader' : 'noIcon'}
          onClick={handlePay}
        />
      </Section>

      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export default CheckoutScreen;
export { CheckoutScreen };
