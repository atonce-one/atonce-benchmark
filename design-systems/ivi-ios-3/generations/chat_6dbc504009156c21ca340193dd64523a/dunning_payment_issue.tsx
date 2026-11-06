import React from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { TextBadge } from '@ds/components/TextBadge';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Button } from '@ds/components/Button';

type Reason = 'funds' | 'expired';

const reasons: Record<Reason, { title: string; subtitle: string; help: string }> = {
  funds: {
    title: 'Insufficient funds',
    subtitle: 'Reason',
    help: 'There wasn’t enough money on your card. Top up Sber ··· 4790 and retry the payment — your subscription will renew right away.',
  },
  expired: {
    title: 'Card expired',
    subtitle: 'Reason',
    help: 'Your Sber ··· 4790 card has expired. Add a new card to renew your subscription and keep watching without interruption.',
  },
};

export default function DunningPaymentIssue() {
  const [reason] = React.useState<Reason>('funds');
  const current = reasons[reason];

  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar showStatusBar surface="opaque" showBackButton title="Payment issue" onBackClick={() => window.history.back()} />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingTop={0} spacingBottom={12} gap="None">
        <Section spacingTop={8} spacingBottom={0} gap="None">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-error-transparent24">
              <PaymentIcon name="money_questions" size={32} />
            </div>
            <h1 className="m-0 text-title-s font-bold text-text-base-primary">
              We couldn’t renew your subscription
            </h1>
            <p className="m-0 text-body text-text-base-secondary">
              Your access stays on until 12 December
            </p>
            <TextBadge label="3 days left" variant="madrid" size="medium" />
          </div>
        </Section>

        <Section sidePadding="None" spacingTop={8} spacingBottom={0} gap="Joined">
          <CellGroup density="subscription" title="Payment details" spacingBottom={0}>
            <Cell
              title={current.title}
              subtitle={current.subtitle}
              subtitlePosition="above"
              iconSize={20}
              leftSide={<DefaultIcon name="about" size={20} />}
              hasDivider
            />
            <Cell
              title="Sber ··· 4790"
              subtitle="Card"
              subtitlePosition="above"
              iconSize={20}
              leftSide={<PaymentIcon name="card" size={20} />}
              hasDivider
            />
            <Cell
              title="399 ₽ / month"
              subtitle="Amount · ivi subscription"
              subtitlePosition="above"
              iconSize={20}
              leftSide={<PaymentIcon name="payment" size={20} />}
              hasDivider
            />
            <Cell
              title="9 December, 10:14"
              subtitle="Last attempt"
              subtitlePosition="above"
              iconSize={20}
              leftSide={<PaymentIcon name="history" size={20} />}
            />
          </CellGroup>
        </Section>

        <Section spacingTop={4} spacingBottom={0} gap="None">
          <p className="m-0 text-caption text-text-base-secondary">{current.help}</p>
        </Section>

        <Section spacingTop={8} spacingBottom={0} gap="Small">
          <Button
            style="primary"
            size={56}
            fullWidth
            label="Retry payment — 399 ₽"
          />
          <Button
            style="secondaryOverlay"
            size={56}
            fullWidth
            label="Change payment method"
          />
        </Section>

        <Section sidePadding="None" spacingTop={8} spacingBottom={0} gap="None">
          <CellGroup density="subscription" spacingBottom={0}>
            <Cell size="medium" subtitleLines="two"
              title="Other ways to keep watching"
              subtitle="Cheaper plans and special offers"
              iconSize={20}
              leftSide={<PaymentIcon name="discount" size={20} />}
              actionType="shevron"
            />
          </CellGroup>
        </Section>
      </Section>
    </>
  );
}
