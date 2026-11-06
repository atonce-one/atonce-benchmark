import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';

type Reason = 'too_expensive' | 'nothing_to_watch' | 'technical_issues' | 'watching_elsewhere' | 'other';

function CancelReasonScreen() {
  const [reason, setReason] = useState<Reason | null>(null);

  const check = (value: Reason) =>
    reason === value ? <SymbolIcon name="selected" size={20} /> : undefined;

  const handleContinue = () => {
    if (!reason) return;
    window.location.href = `retention_offer?reason=${encodeURIComponent(reason)}`;
  };

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton
          onBackClick={() => window.history.back()}
          showTitle
          title="Why are you leaving?"
        />
      </Sticky>

      <CellGroup title="Pick the main reason" spacingTop={4} spacingBottom={6}>
        <Cell
          size="regular"
          style="primary"
          title="Too expensive"
          iconSize={20}
          leftSide={<DefaultIcon name="certificate" size={20} />}
          actionType="empty"
          trailingView={check('too_expensive')}
          onAction={() => setReason('too_expensive')}
          hasDivider
        />
        <Cell
          size="regular"
          style="primary"
          title="Nothing to watch"
          iconSize={20}
          leftSide={<DefaultIcon name="catalog" size={20} />}
          actionType="empty"
          trailingView={check('nothing_to_watch')}
          onAction={() => setReason('nothing_to_watch')}
          hasDivider
        />
        <Cell
          size="regular"
          style="primary"
          title="Technical issues"
          iconSize={20}
          leftSide={<DefaultIcon name="tech_questions" size={20} />}
          actionType="empty"
          trailingView={check('technical_issues')}
          onAction={() => setReason('technical_issues')}
          hasDivider
        />
        <Cell
          size="regular"
          style="primary"
          title="Watching on another service"
          iconSize={20}
          leftSide={<DefaultIcon name="external_link" size={20} />}
          actionType="empty"
          trailingView={check('watching_elsewhere')}
          onAction={() => setReason('watching_elsewhere')}
          hasDivider
        />
        <Cell
          size="regular"
          style="primary"
          title="Other"
          iconSize={20}
          leftSide={<DefaultIcon name="more" size={20} />}
          actionType="empty"
          trailingView={check('other')}
          onAction={() => setReason('other')}
          hasDivider={false}
        />
      </CellGroup>

      <Section spacingTop={2} spacingBottom={8}>
        <Button
          style="primary"
          size={48}
          fullWidth
          label="Continue"
          disabled={reason === null}
          onClick={handleContinue}
        />
      </Section>
    </>
  );
}

export default CancelReasonScreen;
export { CancelReasonScreen };
