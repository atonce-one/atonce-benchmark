A screen of the product, composed from this system's components: `auth.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { useState } from 'react';
import { Artwork } from './components/Artwork';
import { BlockHeader } from './components/BlockHeader';
import { Button } from './components/Button';
import { Input } from './components/Input';
import { Navbar } from './components/Navbar';
import { Section } from './components/Section';
import { SegmentControl } from './components/SegmentControl';
import { Sticky } from './components/Sticky';

/**
 * ## Page: Auth
 *
 * Sign-in, step 1 of 2. Phone or email, one continue button, one other way in.
 * The keyboard picture sits under the form; it is not a control.
 * Figma CvICJ6QjAEFyHmhbLlVdzo, node 0:9602.
 */
export function AuthScreen() {
    const [method, setMethod] = useState(0);
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="transparent"
                    size="large"
                    style="trugu"
                    titleSize="pageLarge"
                    showTitle
                    title="Вход или регистрация"
                    showBackButton={false}
                    showCloseButton
                    closeButtonPosition="right"
                />
            </Sticky>

            <Section gap="Small" spacingTop={2} spacingBottom={4}>
                <BlockHeader header="Шаг 1 из 2" size="group" arrowMode="none" />
                <SegmentControl value={method} onChange={setMethod} />
                <Input
                    floatingLabel={false}
                    defaultValue={method === 0 ? '+7 (920) 123 4567' : ''}
                    placeholder={method === 0 ? 'Телефон' : 'Email'}
                    ariaLabel={method === 0 ? 'Телефон' : 'Email'}
                />
            </Section>

            <Section gap="Small" spacingBottom={4}>
                <Button style="primary" size={48} fullWidth label="Продолжить" />
                <BlockHeader header="или" size="group" arrowMode="none" className="justify-center" />
                <Button style="player" size={48} fullWidth label="Продолжить с Google" />
            </Section>

            <Section spacingBottom={4}>
                <p className="m-0 font-sans text-caption text-text-base-secondary">
                    Нажимая «Продолжить», я соглашаюсь с Политикой конфиденциальности и Пользовательским соглашением
                </p>
            </Section>

            <Artwork
                imageSrc="/asset-manager/ivi/ios/files/images/screens/keyboard.png"
                alt=""
            />
        </>
    );
}
```
