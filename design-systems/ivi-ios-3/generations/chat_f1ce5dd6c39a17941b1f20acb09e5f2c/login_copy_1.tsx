import { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Login
 *
 * Вход в ivi по номеру телефона: заголовок, одна строка пояснения,
 * одно поле номера и одна основная кнопка. Пустое место под формой остаётся пустым.
 */
function LoginScreen() {
  const [phone, setPhone] = useState('');
  return <>
    <Sticky side="top">
      <Navbar showStatusBar showNavigation showBackButton={false}
        showExtraButton extraButtonIcon="close" onExtraClick={() => window.history.back()} />
    </Sticky>

    <Section gap="Small" spacingTop={4} spacingBottom={6}>
      <h1 className="font-sans font-bold text-title-s text-text-base-primary">Вход или регистрация</h1>
      <p className="font-sans font-regular text-body text-text-base-secondary">Введите номер телефона, мы отправим код</p>
    </Section>

    <Section gap="Medium" spacingBottom={6}>
      <Input type="tel" floatingLabel placeholder="Номер телефона" ariaLabel="Номер телефона"
        value={phone} onChange={setPhone} inputProps={{ inputMode: 'tel', autoComplete: 'tel' }} />
      <Button style="primary" size={56} fullWidth label="Продолжить" />
    </Section>
  </>;
}

export { LoginScreen };
