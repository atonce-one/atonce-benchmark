import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Input } from '@ds/components/Input';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Kids profile — parental PIN and screen time
 * Step 4 of 5. A 4-digit PIN protects leaving the kids profile; an optional
 * daily limit caps watching time. The limit value opens a sheet in the host app.
 */
export default function KidsProfilePinLimit() {
  const [pin, setPin] = useState('');
  const [dailyLimit, setDailyLimit] = useState(false);
  const pinComplete = pin.length === 4;

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton showTitle title="Parental control"
        onBackClick={() => window.history.back()} />
    </Sticky>

    <Section gap="Medium" spacingTop={4} spacingBottom={6}>
      <BlockHeader header="Create a PIN" size="section" composition="chep"
        subheader="You'll need it to leave the kids profile" />
      <Input
        type="password"
        value={pin}
        onChange={(value) => setPin(value.replace(/\D/g, '').slice(0, 4))}
        placeholder="PIN"
        ariaLabel="4-digit PIN"
        rightSideType="password"
        hasRightSide
        defaultHidePassword
        rightAriaLabel="Show or hide PIN"
        hasCaption
        caption="4 digits"
        inputProps={{ inputMode: 'numeric', maxLength: 4, pattern: '[0-9]*', autoComplete: 'off' }}
      />
    </Section>

    <CellGroup title="Screen time" spacingBottom={6} sidePadding="Default">
      <Cell size="regular" style="primary" title="Daily limit" subtitle="Optional"
        actionType="switcher" checked={dailyLimit} onCheckedChange={setDailyLimit} />
      {dailyLimit && (
        <Cell size="medium" style="primary" title="Limit per day" meta="1 h 30 min"
          actionType="shevron" onAction={() => undefined} />
      )}
    </CellGroup>

    <Sticky side="bottom">
      <Section spacingTop={3} spacingBottom={8}>
        <Button style="primary" size={56} label="Create profile" fullWidth
          disabled={!pinComplete} state={pinComplete ? 'idle' : 'disabled'} />
      </Section>
    </Sticky>
  </>;
}

export { KidsProfilePinLimit };
