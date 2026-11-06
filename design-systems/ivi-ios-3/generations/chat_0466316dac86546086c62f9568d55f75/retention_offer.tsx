import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Widget } from '@ds/components/Widget';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';

type Reason = 'too_expensive' | 'nothing_to_watch' | 'watching_elsewhere' | 'technical_issues' | 'other';

const REASONS: Reason[] = ['too_expensive', 'nothing_to_watch', 'watching_elsewhere', 'technical_issues', 'other'];

function readReason(): Reason {
  if (typeof window === 'undefined') return 'too_expensive';
  const value = new URLSearchParams(window.location.search).get('reason');
  return value && (REASONS as string[]).includes(value) ? (value as Reason) : 'too_expensive';
}

function go(page: string, params: Record<string, string>) {
  if (typeof window === 'undefined') return;
  const query = new URLSearchParams(params).toString();
  window.location.href = `${page}${query ? `?${query}` : ''}`;
}

const MONTH_OPTIONS = [1, 2, 3];

export default function RetentionOffer() {
  const [reason] = useState<Reason>(readReason);
  const [months, setMonths] = useState(2);

  const pauseFirst = reason === 'nothing_to_watch' || reason === 'other' || reason === 'technical_issues';
  const showSupport = reason === 'technical_issues';
  const monthLabel = (n: number) => `${n} month${n === 1 ? '' : 's'}`;

  const discountTitle = '50% off for 3 months';
  const discountSubtitle = '199 ₽ a month instead of 399 ₽.\nAfter 3 months the usual price applies.';
  const pauseTitle = 'Take a break instead';
  const pauseSubtitle = 'Pause for 1, 2 or 3 months. Your history and downloads are kept.';

  const discountOffer = (
    <Widget
      key="discount"
      title={discountTitle}
      subtitle={discountSubtitle}
      config={{ title: discountTitle, subtitle: discountSubtitle }}
      buttonLabel="Get 50% off"
      buttonVariant={pauseFirst ? 'Secondary' : 'Primary'}
      onAction={() => go('offer_applied', { offer: 'discount', reason })}
    />
  );

  const pauseOffer = (
    <Widget
      key="pause"
      title={pauseTitle}
      subtitle={pauseSubtitle}
      config={{ title: pauseTitle, subtitle: pauseSubtitle }}
      buttonLabel={`Pause for ${monthLabel(months)}`}
      buttonVariant={pauseFirst ? 'Primary' : 'Secondary'}
      onAction={() => go('offer_applied', { offer: 'pause', months: String(months), reason })}
    >
      <CategoryTabs
        variant="subscription"
        spacingTop={0}
        spacingBottom={0}
        items={MONTH_OPTIONS.map((n) => ({
          label: monthLabel(n),
          status: n === months ? 'selected' : 'idle',
          showIcon: false,
        }))}
        onItemClick={(index) => setMonths(MONTH_OPTIONS[index])}
      />
    </Widget>
  );

  const offers = pauseFirst ? [pauseOffer, discountOffer] : [discountOffer, pauseOffer];

  return (
    <>
      <Sticky side="top" zIndex={20} stackChildren={false}>
        <Navbar
          showStatusBar
          showBackButton
          showTitle
          title="We have an offer for you"
          onBackClick={() => go('cancel_reason', {})}
        />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingTop={4} spacingBottom={0} gap="None">
        {showSupport && (
          <Section sidePadding="None" spacingTop={0} spacingBottom={4} gap="None">
            <CellGroup density="subscription" spacingTop={0} spacingBottom={0}>
              <Cell
                title="Contact support"
                subtitle="We'll help you fix playback or app issues"
                actionType="shevron"
                onAction={() => go('support', { reason })}
              />
            </CellGroup>
          </Section>
        )}
        <Section sidePadding="None" spacingTop={0} spacingBottom={0} gap="Small">
          {offers}
        </Section>
        <Section sidePadding="None" spacingTop={6} spacingBottom={0} gap="None">
          <CellGroup density="subscription" appearance="outlined" spacingTop={0} spacingBottom={0}>
            <Cell
              title="Switch to ivi Light"
              subtitle="The same catalogue with ads"
              promoText="249 ₽ / month"
              promoNote="instead of 399 ₽"
              actionType="buttonDown"
              buttonText="Switch to ivi Light"
              onAction={() => go('offer_applied', { offer: 'cheaper_plan', reason })}
            />
          </CellGroup>
        </Section>
        <Section spacingTop={8} spacingBottom={10} gap="None">
          <Button
            style="tertiary"
            size={48}
            fullWidth
            label="No thanks, cancel anyway"
            onClick={() => go('cancel_confirmed', { reason })}
          />
        </Section>
      </Section>
    </>
  );
}

export { RetentionOffer };
