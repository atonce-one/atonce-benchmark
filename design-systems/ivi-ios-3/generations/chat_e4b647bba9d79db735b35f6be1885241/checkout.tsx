import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Checkout
 *
 * Step 3 of the rent flow: order summary, payment method, promo code and one Pay button.
 */
function CheckoutScreen() {
  const [method, setMethod] = useState<'card' | 'applePay'>('card');
  const [promo, setPromo] = useState('');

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

      <Section spacingTop={4} spacingBottom={0} gap="None">
        <BroadPosterBlock
          posterImage="/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content"
          title="Dune: Part Two"
          subtitle="Rent · 4K · 48 hours after start"
          duration=" "
          statusText="299 ₽"
          status="default"
          showPoster
          showDownload={false}
          showAgeBadge={false}
          loading="eager"
        />
      </Section>

      <Section spacingTop={8} spacingBottom={0} gap="None">
        <CellGroup title="Payment method" density="subscription" spacingTop={0} spacingBottom={0}>
          <Cell
            title="Visa ··· 4790"
            subtitle="Saved card"
            iconSize={20}
            leftSide={<PaymentIcon name="card" size={20} />}
            trailingView={method === 'card' ? <SymbolIcon name="check" size={20} /> : undefined}
            onAction={() => setMethod('card')}
            hasDivider
          />
          <Cell
            title="Apple Pay"
            subtitle="Pay with Face ID"
            iconSize={20}
            leftSide={<PaymentIcon name="payment" size={20} />}
            trailingView={method === 'applePay' ? <SymbolIcon name="check" size={20} /> : undefined}
            onAction={() => setMethod('applePay')}
          />
        </CellGroup>
      </Section>

      <Section spacingTop={8} spacingBottom={0} gap="None">
        <div className="flex items-center gap-2">
          <div className="flex-1 min-w-0">
            <Input
              placeholder="Promo code"
              ariaLabel="Promo code"
              value={promo}
              onChange={setPromo}
            />
          </div>
          <Button size={32} style="secondaryOverlay" label="Apply" />
        </div>
      </Section>

      <Sticky side="bottom">
        <Section spacingTop={4} spacingBottom={8} gap="Small" background="Primary">
          <Button style="primary" size={56} fullWidth label="Pay 299 ₽" />
          <p className="text-footnote text-text-base-secondary text-center">
            By paying you agree to the Terms of Use
          </p>
        </Section>
      </Sticky>
    </>
  );
}

export { CheckoutScreen };
