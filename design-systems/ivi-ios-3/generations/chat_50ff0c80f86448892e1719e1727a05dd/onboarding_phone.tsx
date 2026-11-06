import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Onboarding phone
 * First impression flow, step 3: sign in or sign up with a phone number.
 * One tel field and one primary button; the empty space below is intentional.
 */
function OnboardingPhoneScreen() {
    const [phone, setPhone] = useState('');
    const isEmpty = phone.trim().length === 0;

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    onBackClick={() => window.history.back()}
                    showTitle
                    title="Вход или регистрация"
                />
            </Sticky>

            <Section gap="Medium" spacingTop={4} spacingBottom={6}>
                <Input
                    floatingLabel
                    type="tel"
                    placeholder="Номер телефона"
                    value={phone}
                    onChange={setPhone}
                    hasCaption
                    caption="Отправим код в смс"
                    ariaLabel="Номер телефона"
                    inputProps={{ autoComplete: 'tel', inputMode: 'tel' }}
                />
                <Button
                    style="primary"
                    size={56}
                    fullWidth
                    label="Получить код"
                    disabled={isEmpty}
                    state={isEmpty ? 'disabled' : 'idle'}
                />
                <p className="text-footnote text-text-base-secondary text-center">
                    Продолжая, вы принимаете пользовательское соглашение
                </p>
            </Section>
        </>
    );
}

export { OnboardingPhoneScreen };
