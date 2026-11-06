import React, { useCallback, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { CandidatePinSheet } from './components/CandidatePinSheet';
import { CandidateSuccessToast } from './components/CandidateSuccessToast';

const DEMO_PIN = '1234';

export default function PinConfirmSheet() {
    const [pin, setPin] = useState('');
    const [error, setError] = useState(false);
    const [open, setOpen] = useState(true);
    const [toastVisible, setToastVisible] = useState(false);

    const handleChange = (next: string) => {
        setPin(next);
        if (error) setError(false);
    };

    const handleComplete = (next: string) => {
        if (next === DEMO_PIN) {
            setPin('');
            setError(false);
            setOpen(false);
            setToastVisible(true);
        } else {
            setError(true);
            setPin('');
        }
    };

    const handleClose = () => {
        setPin('');
        setError(false);
        setOpen(false);
    };

    const handleHideToast = useCallback(() => setToastVisible(false), []);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showNavigation
                    showBackButton
                    showTitle
                    title="Restrictions"
                    titleSize="pageLarge"
                    size="large"
                    showExtraButton
                    extraButtonText="Save"
                    onExtraClick={() => setOpen(true)}
                />
            </Sticky>
            <Sticky side="top" disableBodyPadding zIndex={60}>
                <CandidateSuccessToast
                    visible={toastVisible}
                    message="Restrictions saved"
                    tone="success"
                    duration={3000}
                    onHide={handleHideToast}
                />
            </Sticky>
            <CellGroup title="Bedtime" spacingTop={4} spacingBottom={8}>
                <Cell title="Bedtime mode" subtitle="Block watching at night" actionType="switcher" checked hasDivider />
                <Cell title="Starts at" meta="21:00" actionType="shevron" hasDivider />
                <Cell title="Ends at" meta="07:00" actionType="shevron" />
            </CellGroup>
            <CandidatePinSheet
                open={open}
                title="Enter PIN"
                subtitle="Confirm changes to Mia's restrictions"
                length={4}
                value={pin}
                onChange={handleChange}
                onComplete={handleComplete}
                error={error}
                errorText="Wrong PIN. Try again"
                forgotLabel="Forgot PIN?"
                onClose={handleClose}
                onForgot={() => undefined}
            />
        </>
    );
}

export { PinConfirmSheet };
