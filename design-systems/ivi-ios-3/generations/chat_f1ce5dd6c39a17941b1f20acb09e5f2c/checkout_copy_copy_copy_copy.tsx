import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionPack } from '@ds/components/SubscriptionPack';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TextBadge } from '@ds/components/TextBadge';
import { ArrowIcon } from '@ds/components/ArrowIcon';
import { Accordion } from "@ds/components/Accordion";

/**
 * ## Page: Checkout
 *
 * Subscription checkout: plan choice, order summary, Apple Pay payment.
 */
const SYSTEM_FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif';

function ApplePayButton({ onClick }: { onClick?: () => void }) {
  // Follows Apple Pay HIG: white style on dark background, black Apple mark + "Pay",
  // full width, min height 44pt, system font, no custom label or extra decoration.
  return (
    <button
      type="button"
      aria-label="Pay with Apple Pay"
      onClick={onClick}
      style={{
        width: '100%',
        height: 50,
        minHeight: 44,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        color: '#000000',
        border: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        cursor: 'pointer',
        fontFamily: SYSTEM_FONT,
        fontSize: 22,
        fontWeight: 500,
        letterSpacing: -0.3,
        lineHeight: 1,
      }}
    >
      <svg width="18" height="22" viewBox="0 0 814 1000" aria-hidden="true" style={{ marginTop: -3 }}>
        <path
          fill="#000000"
          d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.300 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.300 0-7.1-.6-14.300-1.900-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"
        />
      </svg>
      <span>Pay</span>
    </button>
  );
}

function CheckoutScreen() {
  const [plan, setPlan] = useState<'year' | 'month'>('year');
  return (
    <>
      <Sticky side="top">
        <div className="relative">
          <Navbar closeButtonPosition="left" showStatusBar showBackButton={false} size="large" titleSize="pageLarge" showTitle title="Checkout" />
          <button
            type="button"
            aria-label="Back"
            onClick={() => window.history.back()}
            className="absolute left-4 flex h-14 items-center"
            style={{ top: 52 }}
          >
            <ArrowIcon name="left" size={20} />
          </button>
        </div>
      </Sticky>

      <Section gap="Joined" sidePadding="Default" spacingTop={4} spacingBottom={0}>
        <div className="flex gap-2">
          <SubscriptionPack disabled={false}
            price="$7.49"
            meta="per month"
            subtitle="$89.99 yearly"
            style="sale"
            status={plan === 'year' ? 'selected' : 'unselected'}
            statusText="Save 25%"
            hasInfoBadge={false}
            onSelect={() => setPlan('year')}
          />
          <SubscriptionPack
            price="$9.99"
            meta="per month"
            subtitle="billed monthly"
            style="base"
            status={plan === 'month' ? 'selected' : 'unselected'}
            hasInfoBadge={false}
            onSelect={() => setPlan('month')}
          />
        </div>
      </Section>

      <Section spacingTop={8} spacingBottom={0} gap="Small">
        <Accordion
                        title="Можно смотреть без интернета?"
                        description="Да — скачайте фильм или серию заранее в разделе «Загрузки». Контент хранится на устройстве 30 дней, после чего его нужно обновить при подключении к сети."
                        defaultOpen
                    />
        <BlockHeader header="Order summary" size="section" />
        <CellGroup spacingTop={0} spacingBottom={0} sidePadding="None">
          <Cell title="Annual plan" subtitle="" meta="$119.88" actionType="empty" hasDivider />
          <Cell title="Discount" meta="−$29.89" trailingView={<TextBadge decoration="none" appearance="solid" variant="madrid" size="small" label="save 25%" />} actionType="empty" hasDivider />
          <Cell title="Total due today" meta="$89.99" actionType="empty" />
        </CellGroup>
      </Section>

      <Section spacingTop={6} spacingBottom={0}>
      </Section>


      <Section spacingTop={0} spacingBottom={4}>
        <Cell
          style="transparent"
          title="The subscription renews automatically"
          subtitle="You will be charged $89.99 per billing period. Cancel anytime in your ivi profile."
          subtitleLines="two"
          actionType="shevron"
        />
      </Section>

      <Sticky side="bottom">
        <Section spacingTop={2} spacingBottom={6} background="Primary">
          <ApplePayButton />
        </Section>
      </Sticky>
    </>
  );
}

export default CheckoutScreen;
export { CheckoutScreen };
