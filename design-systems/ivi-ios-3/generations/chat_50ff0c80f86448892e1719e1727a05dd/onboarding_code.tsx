import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Onboarding code
 * First impression flow, step 4: confirm the phone number with the code from the sms.
 * One code field, a disabled resend button with a timer and one primary button.
 */
export default function OnboardingCodeScreen() {
  const [code, setCode] = useState('');
  const checking = code.length === 4;

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton
          onBackClick={() => window.history.back()}
          showTitle
          title="Введи код"
        />
      </Sticky>

      <Section gap="Medium" spacingTop={4} spacingBottom={6}>
        <p className="text-body text-text-base-secondary">Отправили на +7 900 123-45-67</p>
        <Input
          type="text"
          floatingLabel
          placeholder="Код из смс"
          ariaLabel="Код из смс"
          value={code}
          onChange={(value) => setCode(value.replace(/\D/g, '').slice(0, 4))}
          status={checking ? 'active' : 'inactive'}
          hasRightSide={checking}
          rightSideType="loader"
          inputProps={{
            inputMode: 'numeric',
            maxLength: 4,
            autoComplete: 'one-time-code',
            'aria-busy': checking,
          }}
        />
      </Section>

      <Section gap="Small" spacingBottom={6}>
        <Button
          style="secondaryOverlay"
          size={48}
          fullWidth
          state="disabled"
          disabled
          label="Отправить ещё раз через 0:42"
        />
        <Button
          style="primary"
          size={48}
          fullWidth
          label="Продолжить"
          href="./onboarding_profile_name"
        />
      </Section>
    </>
  );
}

export { OnboardingCodeScreen };
