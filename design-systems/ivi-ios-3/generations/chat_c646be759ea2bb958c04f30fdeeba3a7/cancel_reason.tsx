import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { Button } from '@ds/components/Button';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Cancel subscription — reason
 * Step 4 of 5 of the cancel flow: one reason from a short single-choice list.
 * Continue leads to retention_offer and stays disabled until a reason is picked.
 */
export default function CancelReasonScreen() {
  const [reason, setReason] = useState<string | null>(null);

  const check = (value: string) =>
    reason === value ? <SymbolIcon name="check" size={20} /> : undefined;

  const rowClass = 'block w-full cursor-pointer border-0 bg-transparent p-0 text-left';

  return (
    <>
      <Sticky side="top">
        <Navbar showStatusBar showBackButton onBackClick={() => window.history.back()}
          showTitle title="Cancel subscription" />
      </Sticky>

      <Section gap="Medium" spacingTop={4} spacingBottom={6}>
        <div className="flex flex-col gap-1">
          <BlockHeader header="Why are you leaving?" size="section" />
          <p className="m-0 text-[15px] leading-5 text-white/60">Your answer helps us get better</p>
        </div>
        <CellGroup sidePadding="None" spacingTop={0} spacingBottom={0}>
          <div role="radiogroup" aria-label="Why are you leaving?">
            <button type="button" role="radio" aria-checked={reason === 'expensive'}
              className={rowClass} onClick={() => setReason('expensive')}>
              <Cell size="medium" style="primary" title="Too expensive" actionType="empty"
                trailingView={check('expensive')} hasDivider />
            </button>
            <button type="button" role="radio" aria-checked={reason === 'nothing'}
              className={rowClass} onClick={() => setReason('nothing')}>
              <Cell size="medium" style="primary" title="Nothing to watch" actionType="empty"
                trailingView={check('nothing')} hasDivider />
            </button>
            <button type="button" role="radio" aria-checked={reason === 'another'}
              className={rowClass} onClick={() => setReason('another')}>
              <Cell size="medium" style="primary" title="Watching on another service" actionType="empty"
                trailingView={check('another')} hasDivider />
            </button>
            <button type="button" role="radio" aria-checked={reason === 'break'}
              className={rowClass} onClick={() => setReason('break')}>
              <Cell size="medium" style="primary" title="Taking a break" actionType="empty"
                trailingView={check('break')} hasDivider />
            </button>
            <button type="button" role="radio" aria-checked={reason === 'technical'}
              className={rowClass} onClick={() => setReason('technical')}>
              <Cell size="medium" style="primary" title="Technical problems" actionType="empty"
                trailingView={check('technical')} hasDivider />
            </button>
            <button type="button" role="radio" aria-checked={reason === 'other'}
              className={rowClass} onClick={() => setReason('other')}>
              <Cell size="medium" style="primary" title="Other" actionType="empty"
                trailingView={check('other')} />
            </button>
          </div>
        </CellGroup>
      </Section>

      <Section gap="Small" spacingBottom={6}>
        <Button label="Continue" style="primary" size={56} fullWidth
          disabled={reason === null} state={reason === null ? 'disabled' : 'idle'}
          href={reason === null ? undefined : 'retention_offer'} />
        <Button label="Keep subscription" style="tertiary" size={56} fullWidth
          href="my_subscription" />
      </Section>

      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export { CancelReasonScreen };
