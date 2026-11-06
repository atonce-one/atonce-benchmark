import React, { useState } from 'react';
import { Button } from '@ds/components/Button';
import { Input } from '@ds/components/Input';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

export default function PromoCodeScreen() {
    const [code, setCode] = useState('');
    const isEmpty = code.trim().length === 0;
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="transparent"
                    showBackButton
                    showTitle
                    title="Промокод"
                />
            </Sticky>

            <Section spacingTop={2} spacingBottom={4}>
                <Input
                    floatingLabel={false}
                    value={code}
                    onChange={setCode}
                    placeholder="Введите промокод"
                    ariaLabel="Промокод"
                />
            </Section>

            <Section spacingBottom={4}>
                <Button
                    style="primary"
                    size={48}
                    fullWidth
                    label="Применить"
                    disabled={isEmpty}
                    onClick={() => setCode(code.trim())}
                />
            </Section>

            <Section spacingBottom={4}>
                <p className="m-0 font-sans text-caption text-text-base-secondary">
                    Промокод действует один раз. Условия акции&nbsp;— в&nbsp;Пользовательском соглашении
                </p>
            </Section>
        </>
    );
}

export { PromoCodeScreen };
