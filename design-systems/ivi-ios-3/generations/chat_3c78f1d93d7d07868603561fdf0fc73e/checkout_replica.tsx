import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionPack } from '@ds/components/SubscriptionPack';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TextBadge } from '@ds/components/TextBadge';
import { Input } from '@ds/components/Input';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Button } from '@ds/components/Button';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Checkout
 *
 * Subscription checkout: plan choice, order summary, card details, auto-renewal note and Pay button.
 */
function CheckoutReplicaScreen() {
  const [plan, setPlan] = useState<'month' | 'year'>('year');
  return (
    <>
      <Sticky side="top">
        <Navbar closeButtonPosition="left" showStatusBar size="large" titleSize="pageLarge" showTitle title="Checkout" onBackClick={() => window.history.back()} />
      </Sticky>

      <Section gap="Joined" sidePadding="Default" spacingTop={4} spacingBottom={0}>
        <div className="flex gap-2">
          <SubscriptionPack
            price="$9.99"
            meta="per month"
            subtitle="billed monthly"
            style="base"
            status={plan === 'month' ? 'selected' : 'unselected'}
            hasInfoBadge={false}
            onSelect={() => setPlan('month')}
          />
          <SubscriptionPack
            price="$7.49"
            meta="per month"
            subtitle="$89.99 yearly"
            style="sale"
            statusText="Save 25%"
            status={plan === 'year' ? 'selected' : 'unselected'}
            hasInfoBadge={false}
            onSelect={() => setPlan('year')}
          />
        </div>
      </Section>

      <Section spacingTop={8} spacingBottom={0} gap="Small">
        <BlockHeader header="Order summary" size="section" />
        <CellGroup spacingTop={0} spacingBottom={0} sidePadding="None">
          <Cell title="Annual plan" subtitle="$7.49 per month, billed once a year" meta="$119.88" actionType="shevron" hasDivider />
          <Cell
            title="Discount"
            meta="−$29.89"
            trailingView={<TextBadge decoration="none" appearance="solid" variant="hanoi" size="small" label="Save 25%" />}
            actionType="shevron"
            hasDivider
          />
          <Cell title="Total due today" meta="$89.99" actionType="shevron" />
        </CellGroup>
      </Section>

      <Section spacingTop={8} spacingBottom={0} gap="Small">
        <BlockHeader header="Card details" size="section" />
        <Input placeholder="Card number" type="text" leftSideType="icon" hasLeftSide leftSide={<PaymentIcon name="card" size={20} />} ariaLabel="Card number" />
        <div className="grid grid-cols-2 gap-2">
          <Input placeholder="MM / YY" type="text" ariaLabel="Expiry date" />
          <Input placeholder="CVC" type="text" ariaLabel="CVC" />
        </div>
        <Input placeholder="Cardholder name" type="text" ariaLabel="Cardholder name" />
      </Section>

      <Section spacingTop={6} spacingBottom={4}>
        <Cell
          style="transparent"
          title="The subscription renews automatically"
          subtitle="You will be charged $89.99 per billing period. Cancel anytime in your ivi profile."
          subtitleLines="two"
          actionType="shevron"
        />
      </Section>

      <Sticky side="bottom">
        <Section spacingTop={2} spacingBottom={0} background="Primary">
          <Button style="primary" size={48} fullWidth label="Pay $89.99" />
        </Section>
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export default CheckoutReplicaScreen;
export { CheckoutReplicaScreen };
