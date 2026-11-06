import React, { useEffect, useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { CandidatePaymentStatus } from './components/CandidatePaymentStatus';

const REQUIRED_CONFIRMATIONS = 20;

const goTo = (pageId: string) => {
    if (typeof window !== 'undefined') {
        window.location.href = `./${pageId}`;
    }
};

/**
 * ## Page: Waiting for confirmation
 *
 * Crypto subscription payment, step 4 of 6. The payment was detected; the confirmations
 * counter grows on a simulated interval and the page moves on to the success screen
 * when the required number is reached.
 */
function CryptoConfirmations() {
    const [confirmations, setConfirmations] = useState(2);

    useEffect(() => {
        if (confirmations >= REQUIRED_CONFIRMATIONS) {
            const done = window.setTimeout(() => goTo('crypto_payment_success'), 600);
            return () => window.clearTimeout(done);
        }
        const tick = window.setTimeout(() => {
            setConfirmations((value) => Math.min(value + 1, REQUIRED_CONFIRMATIONS));
        }, 1500);
        return () => window.clearTimeout(tick);
    }, [confirmations]);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showCloseButton
                    closeButtonPosition="right"
                    showBackButton={false}
                    onCloseClick={() => goTo('crypto_invoice_pay')}
                />
            </Sticky>
            <CandidatePaymentStatus
                tone="pending"
                title="Waiting for confirmation"
                subtitle="You can close the app, we'll notify you"
                progress={{
                    current: confirmations,
                    total: REQUIRED_CONFIRMATIONS,
                    label: `${confirmations} of ${REQUIRED_CONFIRMATIONS} confirmations`,
                }}
            />
            <CellGroup appearance="plate" spacingTop={2} spacingBottom={4}>
                <Cell title="Amount" meta="32.48 USDT" actionType="empty" hasDivider />
                <Cell title="Network" meta="TRC-20" actionType="empty" hasDivider />
                <Cell title="Transaction" meta="8f3a…c91e" actionType="empty" />
            </CellGroup>
            <Section spacingTop={4} spacingBottom={8}>
                <Button label="Back to ivi" style="secondaryOverlay" size={48} fullWidth onClick={() => goTo('crypto_invoice_pay')} />
            </Section>
        </>
    );
}

export default CryptoConfirmations;
export { CryptoConfirmations };
