import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Input } from '@ds/components/Input';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';

const LIMITS = ['30 min', '1 h', '1 h 30 min', '2 h'];
const HOURS = ['20:00–07:00', '21:00–07:00', '22:00–08:00'];

export default function KidsParentalControls() {
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [dailyLimit, setDailyLimit] = useState(true);
  const [limitIndex, setLimitIndex] = useState(2);
  const [bedtime, setBedtime] = useState(true);
  const [hoursIndex, setHoursIndex] = useState(1);

  const handlePinChange = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    setPin(digits);
    if (pinError && digits.length === 4) setPinError(false);
  };

  const handleCreate = () => {
    if (pin.length < 4) {
      setPinError(true);
      return;
    }
    window.location.href = './kids_profile_ready';
  };

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton showTitle title="Kids profile"
        onBackClick={() => window.history.back()} />
    </Sticky>

    <Navbar size="large" style="trugu" titleSize="pageLarge" title="Parental controls"
      showTitle showBackButton={false} spacingTop={0} spacingBottom={6} />

    <Section gap="Medium" spacingBottom={6}>
      <BlockHeader header="Exit PIN" size="section" composition="chep"
        subheader="Needed to leave the kids profile" />
      <Input
        type="password"
        placeholder="4-digit PIN"
        ariaLabel="4-digit PIN"
        value={pin}
        onChange={handlePinChange}
        rightSideType="password"
        hasRightSide
        defaultHidePassword
        reaction={pinError ? 'error' : 'normal'}
        caption={pinError ? 'Enter 4 digits' : undefined}
        hasCaption={pinError}
        inputProps={{ inputMode: 'numeric', pattern: '[0-9]*', maxLength: 4, autoComplete: 'off' }}
      />
    </Section>

    <Section gap="Medium" spacingBottom={6}>
      <BlockHeader header="Screen time" size="section" />
      <Section sidePadding="None" spacingBottom={0} gap="Joined">
        <Cell size="medium" style="primary" title="Daily limit" actionType="switcher"
          checked={dailyLimit} onCheckedChange={setDailyLimit} />
        {dailyLimit && (
          <Cell size="medium" style="primary" title="Limit" meta={LIMITS[limitIndex]}
            actionType="shevron"
            onAction={() => setLimitIndex((i) => (i + 1) % LIMITS.length)} />
        )}
      </Section>
    </Section>

    <Section gap="Medium" spacingBottom={6}>
      <BlockHeader header="Bedtime" size="section" />
      <Section sidePadding="None" spacingBottom={0} gap="Joined">
        <Cell size="medium" style="primary" title="Bedtime lock" actionType="switcher"
          checked={bedtime} onCheckedChange={setBedtime} />
        {bedtime && (
          <Cell size="medium" style="primary" title="Lock hours" meta={HOURS[hoursIndex]}
            actionType="shevron"
            onAction={() => setHoursIndex((i) => (i + 1) % HOURS.length)} />
        )}
      </Section>
    </Section>

    <Section spacingTop={2} spacingBottom={8}>
      <Button style="primary" size={48} fullWidth label="Create profile" onClick={handleCreate} />
    </Section>
  </>;
}

export { KidsParentalControls };
