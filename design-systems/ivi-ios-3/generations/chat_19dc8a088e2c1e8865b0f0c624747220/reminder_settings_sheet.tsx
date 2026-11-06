import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Reminder settings
 * Sheet opened from «Remind me» on the premiere detail: choose when to be notified, then save.
 */
export default function ReminderSettingsSheet() {
  const [atRelease, setAtRelease] = useState(true);
  const [hourBefore, setHourBefore] = useState(true);
  const [dayBefore, setDayBefore] = useState(false);

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showNavigation
          showBackButton={false}
          showTitle
          title="Reminder"
          showExtraButton
          extraButtonIcon="close"
          onExtraClick={() => window.history.back()}
        />
      </Sticky>

      <Section gap="Medium" spacingTop={4} spacingBottom={6}>
        <BlockHeader
          header="Cold"
          subheader={'Season\u00a02 premiere · 17\u00a0April, 21:00'}
          size="section"
          composition="chep"
        />
        <CellGroup sidePadding="None" spacingTop={0} spacingBottom={0} gap="Joined">
          <Cell
            size="medium"
            style="primary"
            title="At release"
            actionType="switcher"
            checked={atRelease}
            onCheckedChange={setAtRelease}
          />
          <Cell
            size="medium"
            style="primary"
            title={'1\u00a0hour before'}
            actionType="switcher"
            checked={hourBefore}
            onCheckedChange={setHourBefore}
          />
          <Cell
            size="medium"
            style="primary"
            title={'1\u00a0day before'}
            actionType="switcher"
            checked={dayBefore}
            onCheckedChange={setDayBefore}
          />
        </CellGroup>
      </Section>

      <Section spacingBottom={6}>
        <Button
          label="Save"
          style="primary"
          size={48}
          fullWidth
          onClick={() => window.history.back()}
        />
      </Section>
    </>
  );
}

export { ReminderSettingsSheet };
