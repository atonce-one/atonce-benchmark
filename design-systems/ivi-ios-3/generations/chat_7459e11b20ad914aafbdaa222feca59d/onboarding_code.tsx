import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Onboarding — code
 *
 * Step 4 of 8 of the first impression flow: the viewer confirms the phone number
 * with the code from the text message. One field, one primary button, resend is
 * disabled while the timer runs.
 */
export default function OnboardingCodeScreen() {
  const [code, setCode] = useState('');
  return (
    <>
      <Sticky side="top">
        <Navbar showStatusBar showBackButton onBackClick={() => window.history.back()} />
      </Sticky>

      <Section spacingTop={4} spacingBottom={6}>
        <BlockHeader
          header="Введите код"
          subheader="Отправили на +7 912 ***-**-89"
          size="page"
          composition="tebhat"
        />
      </Section>

      <Section spacingBottom={6}>
        <Input
          floatingLabel
          placeholder="Код из смс"
          ariaLabel="Код из смс"
          type="text"
          value={code}
          onChange={setCode}
          inputProps={{ inputMode: 'numeric', autoComplete: 'one-time-code', maxLength: 6 }}
        />
      </Section>

      <Section gap="Small" spacingBottom={6}>
        <Button
          label="Продолжить"
          style="primary"
          size={56}
          fullWidth
          state={code.length === 6 ? 'idle' : 'disabled'}
          disabled={code.length !== 6}
        />
        <Button
          label="Отправить код ещё раз через 0:42"
          style="tertiary"
          size={56}
          fullWidth
          state="disabled"
          disabled
        />
      </Section>
    </>
  );
}

export { OnboardingCodeScreen };
