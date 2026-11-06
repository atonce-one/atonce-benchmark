import { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { SubscriptionPack } from '@ds/components/SubscriptionPack';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Pause subscription
 *
 * Step 3 of the subscription management flow: choose a pause of 1, 2 or 3 months,
 * see when billing resumes and confirm the pause.
 */
function PauseSubscriptionScreen() {
  const [months, setMonths] = useState(1);
  const resumeDate = months === 1 ? '30 January' : months === 2 ? '28 February' : '30 March';
  const buttonLabel = months === 1 ? 'Pause for 1 month' : `Pause for ${months} months`;

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton
          showTitle
          title="Pause subscription"
          onBackClick={() => window.history.back()}
        />
      </Sticky>
      <Section spacingTop={4} spacingBottom={0} gap="None">
        <BlockHeader
          size="section"
          header="How long do you need a break?"
          subheader="Your profile, watch history and list stay with you. You won’t be charged during the pause."
        />
        <p className="mt-2 text-[15px] leading-5 text-white/60">
          Your profile, watch history and list stay with you. You won’t be charged during the pause.
        </p>
      </Section>
      <Section spacingTop={5} spacingBottom={0} gap="None">
        <div className="grid grid-cols-3 gap-2 [&>*]:!w-full [&>*]:!min-w-0 [&>*]:!max-w-none">
          <SubscriptionPack
            className="!w-full !min-w-0"
            style="frozen"
            price="1 month"
            hasMeta={false}
            hasInfoBadge={false}
            statusText="Paused"
            subtitle={'billing resumes\n30 January'}
            status={months === 1 ? 'selected' : 'unselected'}
            onSelect={() => setMonths(1)}
          />
          <SubscriptionPack
            className="!w-full !min-w-0"
            style="frozen"
            price="2 months"
            hasMeta={false}
            hasInfoBadge={false}
            statusText="Paused"
            subtitle={'billing resumes\n28 February'}
            status={months === 2 ? 'selected' : 'unselected'}
            onSelect={() => setMonths(2)}
          />
          <SubscriptionPack
            className="!w-full !min-w-0"
            style="frozen"
            price="3 months"
            hasMeta={false}
            hasInfoBadge={false}
            statusText="Paused"
            subtitle={'billing resumes\n30 March'}
            status={months === 3 ? 'selected' : 'unselected'}
            onSelect={() => setMonths(3)}
          />
        </div>
      </Section>
      <Section spacingTop={6} spacingBottom={0} gap="Small">
        <CellGroup density="subscription" sidePadding="None" spacingTop={0} spacingBottom={0}>
          <Cell
            title={`Billing resumes ${resumeDate}`}
            subtitle="Sber ··· 4790"
            iconSize={20}
            leftSide={<PaymentIcon name="card" size={20} />}
          />
        </CellGroup>
        <Button style="primary" size={56} fullWidth label={buttonLabel} />
      </Section>
      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export { PauseSubscriptionScreen };
