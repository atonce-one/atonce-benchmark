import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Cell } from '@ds/components/Cell';
import { SimpleTile } from '@ds/components/SimpleTile';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';
import { CandidatePinCodeField } from './components/CandidatePinCodeField';

const DURATIONS = ['30 min', '1 h', '1.5 h', '2 h'];
const BEDTIMES = ['19:00', '20:00', '21:00', '22:00'];

function KidsProfileParentalControls() {
  const [pin, setPin] = useState('');
  const [limitOn, setLimitOn] = useState(false);
  const [duration, setDuration] = useState('1 h');
  const [bedtimeOn, setBedtimeOn] = useState(false);
  const [bedtime, setBedtime] = useState('21:00');

  const pinComplete = pin.length === 4;

  const goNext = () => {
    if (!pinComplete) return;
    window.location.href = './kids_profile_success';
  };

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton onBackClick={() => window.history.back()}
        showTitle title="Parental controls" />
    </Sticky>

    <CandidatePinCodeField
      header="PIN to exit kids profile"
      caption="The child will need this PIN to switch to another profile"
      length={4}
      value={pin}
      onChange={setPin}
      spacingTop={4}
      spacingBottom={6}
    />

    <Section gap="Medium" spacingBottom={6}>
      <BlockHeader header="Limits" size="section" composition="chep"
        subheader="Optional. You can change these later in profile settings" />
      <Section sidePadding="None" spacingBottom={0} gap="Small">
        <Cell hasDivider={false} defaultChecked={false} size="regular" style="primary" title="Daily screen-time limit"
          subtitle={limitOn ? `Up to ${duration} a day` : 'No limit'}
          actionType="switcher" checked={limitOn} onCheckedChange={setLimitOn} />
        {limitOn && (
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Daily screen-time limit">
            {DURATIONS.map((d) => (
              <SimpleTile key={d} label={d} status={duration === d ? 'selected' : 'idle'}
                onClick={() => setDuration(d)} ariaLabel={`Limit ${d} a day`} />
            ))}
          </div>
        )}
      </Section>
      <Section sidePadding="None" spacingBottom={0} gap="Small">
        <Cell size="regular" style="primary" title="Bedtime lock"
          subtitle={bedtimeOn ? `Locked from ${bedtime} until morning` : 'Off'}
          actionType="switcher" checked={bedtimeOn} onCheckedChange={setBedtimeOn} />
        {bedtimeOn && (
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Bedtime lock time">
            {BEDTIMES.map((t) => (
              <SimpleTile key={t} label={t} status={bedtime === t ? 'selected' : 'idle'}
                onClick={() => setBedtime(t)} ariaLabel={`Lock at ${t}`} />
            ))}
          </div>
        )}
      </Section>
    </Section>

    <Sticky side="bottom">
      <Section background="Primary" spacingTop={3} spacingBottom={6}>
        <Button style="primary" size={56} fullWidth label="Save and continue"
          disabled={!pinComplete} state={pinComplete ? 'idle' : 'disabled'} onClick={goNext} />
      </Section>
    </Sticky>
  </>;
}

export default KidsProfileParentalControls;
export { KidsProfileParentalControls };
