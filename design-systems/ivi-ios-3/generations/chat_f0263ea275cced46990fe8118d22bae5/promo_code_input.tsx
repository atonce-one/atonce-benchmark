import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';
import { OtherIcon } from '@ds/components/OtherIcon';

const VALID_CODE = 'IVI2026';
const ERROR_CAPTION = 'Такого промокода не существует или он уже использован';

function PromoCodeInput() {
    const [code, setCode] = useState('');
    const [hasError, setHasError] = useState(false);

    const handleScan = () => {
        setCode(VALID_CODE);
        setHasError(false);
    };

    const handleChange = (value: string) => {
        setCode(value);
        if (hasError) {
            setHasError(false);
        }
    };

    const handleSubmit = () => {
        if (code.trim() === VALID_CODE) {
            setHasError(false);
            window.location.hash = 'promo_success';
        } else {
            setHasError(true);
        }
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showBackButton showTitle title="Промокод" />
            </Sticky>

            <Section gap="Small" spacingTop={2} spacingBottom={4}>
                <Input
                    floatingLabel={false}
                    placeholder="Промокод"
                    ariaLabel="Промокод"
                    value={code}
                    onChange={handleChange}
                    reaction={hasError ? 'error' : 'normal'}
                    caption={hasError ? ERROR_CAPTION : undefined}
                    hasCaption={hasError}
                    rightSideType="button"
                    rightSide={<OtherIcon name="camera" size={20} />}
                    rightAriaLabel="Сканировать промокод"
                    onRightClick={handleScan}
                />
                <Button
                    style="primary"
                    size={48}
                    fullWidth
                    label="Применить"
                    disabled={code.trim().length === 0}
                    onClick={handleSubmit}
                />
            </Section>
        </>
    );
}

export default PromoCodeInput;
export { PromoCodeInput };
