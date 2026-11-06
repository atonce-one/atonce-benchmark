import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { TextBadge } from '@ds/components/TextBadge';

/**
 * ## Page: Plan comparison
 *
 * Step 2 of the flow Paywall → Plan comparison → Checkout → Success.
 * Three plans side by side with four aligned feature rows. Standard is recommended and selected by default.
 * The selected plan lives in page state; Continue passes its id to checkout.
 *
 * Alignment: the label column header renders the same header stack as the plan columns
 * (same text styles, blank content), so its height always equals the plan headers and each
 * feature label shares a row with its three values.
 */

type Plan = {
  id: string;
  name: string;
  price: string;
  period?: string;
  recommended?: boolean;
  recommendedLabel?: string;
};

type Feature = {
  id: string;
  label: string;
  values: Record<string, string>;
};

const PLANS: Plan[] = [
  { id: 'basic', name: 'Basic', price: '$4.99', period: '/mo' },
  { id: 'standard', name: 'Standard', price: '$8.99', period: '/mo', recommended: true, recommendedLabel: 'Recommended' },
  { id: 'premium', name: 'Premium', price: '$12.99', period: '/mo' },
];

const FEATURES: Feature[] = [
  { id: 'quality', label: 'Quality', values: { basic: 'HD 720p', standard: 'Full HD', premium: '4K HDR' } },
  { id: 'devices', label: 'Devices', values: { basic: '1', standard: '2', premium: '4' } },
  { id: 'downloads', label: 'Downloads', values: { basic: '—', standard: '10 titles', premium: 'Unlimited' } },
  { id: 'ads', label: 'Ads', values: { basic: 'With ads', standard: 'No ads', premium: 'No ads' } },
];

const HEADER_CLASS = 'flex h-24 w-full flex-none flex-col items-center justify-end pb-2';
const BLANK = '\u00A0';

const HeaderStack = ({ name, price, period }: { name: string; price: string; period?: string }) => (
  <>
    <span className="w-full truncate text-caption font-medium text-text-base-secondary">{name}</span>
    <span className="w-full truncate text-body-l font-bold">{price}</span>
    {period !== undefined && <span className="w-full truncate text-footnote font-regular text-text-base-tertiary">{period}</span>}
  </>
);

function PlanTable({
  plans,
  features,
  value,
  onChange,
  onContinue,
}: {
  plans: Plan[];
  features: Feature[];
  value: string;
  onChange: (id: string) => void;
  onContinue: (id: string) => void;
}) {
  const selected = plans.find((p) => p.id === value) ?? plans[0];
  const label = `Continue with ${selected.name} · ${selected.price}${selected.period ?? ''}`;
  const anyPeriod = plans.some((p) => p.period);

  return (
    <Section spacingTop={4} spacingBottom={6} sidePadding="Default" gap="Medium">
      <div
        className="grid w-full min-w-0 grid-cols-4 gap-1 font-sans text-text-base-primary"
        role="radiogroup"
        aria-label="Compare plans"
      >
        <div className="flex min-w-0 flex-col" aria-hidden="true">
          <span className={HEADER_CLASS}>
            <HeaderStack name={BLANK} price={BLANK} period={anyPeriod ? BLANK : undefined} />
          </span>
          {features.map((feature) => (
            <div
              key={feature.id}
              className="flex h-11 min-w-0 flex-none items-center justify-start gap-1 border-b border-border-overlay-subtle last:border-b-0"
            >
              <span className="min-w-0 truncate text-caption font-regular text-text-base-secondary">{feature.label}</span>
            </div>
          ))}
        </div>
        {plans.map((plan) => {
          const isSelected = plan.id === selected.id;
          return (
            <button
              key={plan.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={[plan.name, `${plan.price}${plan.period ?? ''}`, plan.recommended && (plan.recommendedLabel ?? 'Recommended')]
                .filter(Boolean)
                .join(', ')}
              onClick={() => onChange(plan.id)}
              className={[
                'relative flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-lg border-0 bg-transparent p-0 px-1 text-center font-sans text-text-base-primary tap-highlight-transparent transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-text-base-primary motion-reduce:transition-none',
                isSelected ? 'bg-surface-base-plate inset-ring inset-ring-border-overlay-primary' : 'active:bg-surface-base-plate',
              ].join(' ')}
            >
              {plan.recommended && (
                <span className="absolute top-0 left-1/2 flex -translate-x-1/2" aria-hidden="true">
                  <TextBadge appearance="promo" variant="rolin" label={plan.recommendedLabel ?? 'Recommended'} />
                </span>
              )}
              <span className={HEADER_CLASS} aria-hidden="true">
                <HeaderStack
                  name={plan.name}
                  price={plan.price}
                  period={plan.period ?? (anyPeriod ? BLANK : undefined)}
                />
              </span>
              {features.map((feature) => (
                <span
                  key={feature.id}
                  className="flex h-11 w-full flex-none flex-col items-center justify-center gap-1 border-b border-border-overlay-subtle last:border-b-0"
                >
                  <span className="w-full truncate text-caption font-regular">{feature.values[plan.id] ?? '—'}</span>
                </span>
              ))}
            </button>
          );
        })}
      </div>
      <Button size={48} style="primary" fullWidth label={label} onClick={() => onContinue(selected.id)} />
    </Section>
  );
}

function PlanComparisonScreen() {
  const [plan, setPlan] = useState('standard');

  const goToCheckout = (id: string) => {
    window.location.assign(`./checkout?plan=${encodeURIComponent(id)}`);
  };

  const goBack = () => {
    window.location.assign('./paywall_locked_title');
  };

  return (
    <>
      <Sticky side="top" zIndex={20} stackChildren={false}>
        <Navbar
          showStatusBar
          surface="opaque"
          showBackButton
          showTitle
          title="Choose a plan"
          onBackClick={goBack}
        />
      </Sticky>
      <PlanTable plans={PLANS} features={FEATURES} value={plan} onChange={setPlan} onContinue={goToCheckout} />
      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export default PlanComparisonScreen;
export { PlanComparisonScreen };
