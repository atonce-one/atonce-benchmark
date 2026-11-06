import React, { useState } from 'react';
import { Button } from '@ds/components/Button';
import { Input } from '@ds/components/Input';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Promo code
 *
 * One field, one Apply button, one terms line. The rest of the screen stays empty.
 */
function PromoCodeScreen() {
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
                    onBackClick={() => window.history.back()}
                />
            </Sticky>

            <Section spacingTop={2} spacingBottom={4}>
                <Input
                    floatingLabel={false}
                    value={code}
                    onChange={setCode}
                    placeholder="Промокод"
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
                    href={isEmpty ? undefined : './promo_success'}
                />
            </Section>

            <Section spacingBottom={4}>
                <p className="m-0 font-sans text-caption text-text-base-secondary">
                    {'Промокод можно применить один\u00a0раз. Условия акции\u00a0— в\u00a0Пользовательском соглашении'}
                </p>
            </Section>
        </>
    );
}

export { PromoCodeScreen };
