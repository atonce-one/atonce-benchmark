import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Onboarding — phone
 *
 * Шаг 3 из 8 флоу первого запуска: одно поле номера телефона и одна кнопка «Получить код».
 */
function OnboardingPhoneScreen() {
  const [phone, setPhone] = useState('+7 900 123-45-67');
  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton onBackClick={() => window.history.back()} />
    </Sticky>

    <Section gap="Medium" spacingTop={2} spacingBottom={6}>
      <BlockHeader size="pageLarge" header="Введите номер телефона" />
      <p className="text-footnote text-text-base-secondary">
        {'Пришлём код в\u00a0смс'}
      </p>
    </Section>

    <Section gap="Medium" spacingBottom={6}>
      <Input
        type="tel"
        floatingLabel
        placeholder="Номер телефона"
        value={phone}
        onChange={setPhone}
        ariaLabel="Номер телефона"
      />
      <Button style="primary" size={56} fullWidth label="Получить код" />
      <p className="text-footnote text-text-base-secondary">
        {'Нажимая «Получить код», вы\u00a0принимаете условия пользовательского соглашения'}
      </p>
    </Section>
  </>;
}

export default OnboardingPhoneScreen;
export { OnboardingPhoneScreen };
