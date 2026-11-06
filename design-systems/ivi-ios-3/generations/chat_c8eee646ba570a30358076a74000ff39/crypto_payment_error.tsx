import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TextBadge } from '@ds/components/TextBadge';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { CandidatePaymentStatus } from './components/CandidatePaymentStatus';

type ErrorCase = 'underpaid' | 'expired';

const MISSING_AMOUNT = '2.48';
const COIN = 'USDT';

const goTo = (path: string) => {
    if (typeof window !== 'undefined') {
        window.location.href = path;
    }
};

function CryptoPaymentErrorScreen() {
    const [errorCase, setErrorCase] = useState<ErrorCase>('underpaid');
    const isUnderpaid = errorCase === 'underpaid';

    const handleTopUp = () => goTo(`./crypto_invoice_pay?amount=${MISSING_AMOUNT}&coin=${COIN}&mode=topup`);
    const handleNewInvoice = () => goTo('./crypto_coin_network');

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showNavigation
                    showTitle
                    title="Payment problem"
                    showBackButton={false}
                    showCloseButton
                    closeButtonPosition="left"
                    onCloseClick={() => goTo('./crypto_plan_select')}
                    showExtraButton
                    extraButtonText={isUnderpaid ? 'Show expired' : 'Show underpaid'}
                    onExtraClick={() => setErrorCase(isUnderpaid ? 'expired' : 'underpaid')}
                />
            </Sticky>

            {isUnderpaid ? (
                <CandidatePaymentStatus
                    tone="error"
                    errorIcon="warning"
                    title="Payment is not complete"
                    subtitle={`We received less than the invoice amount. Top up ${MISSING_AMOUNT} ${COIN} to finish.`}
                    spacingTop={10}
                    spacingBottom={6}
                />
            ) : (
                <CandidatePaymentStatus
                    tone="error"
                    errorIcon="warning"
                    title="Invoice has expired"
                    subtitle="The 15-minute rate lock ended before the payment arrived."
                    spacingTop={10}
                    spacingBottom={6}
                />
            )}

            {isUnderpaid && (
                <CellGroup appearance="plate" density="subscription" spacingTop={0} spacingBottom={6}>
                    <Cell title="Expected" meta={`32.48 ${COIN}`} actionType="empty" hasDivider />
                    <Cell title="Received" meta={`30.00 ${COIN}`} actionType="empty" hasDivider />
                    <Cell
                        title="Missing"
                        actionType="empty"
                        trailingView={<TextBadge label={`${MISSING_AMOUNT} ${COIN}`} variant="hanoi" size="medium" />}
                    />
                </CellGroup>
            )}

            <Section spacingTop={0} spacingBottom={8} gap="Small">
                {isUnderpaid && (
                    <Button
                        label={`Top up ${MISSING_AMOUNT} ${COIN}`}
                        style="primary"
                        size={48}
                        fullWidth
                        onClick={handleTopUp}
                    />
                )}
                <Button
                    label="Create new invoice"
                    style={isUnderpaid ? 'secondaryOverlay' : 'primary'}
                    size={48}
                    fullWidth
                    onClick={handleNewInvoice}
                />
            </Section>
        </>
    );
}

export default CryptoPaymentErrorScreen;
export { CryptoPaymentErrorScreen };
