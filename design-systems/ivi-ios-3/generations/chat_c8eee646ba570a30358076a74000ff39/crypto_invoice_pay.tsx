import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { CandidateCryptoInvoice } from './components/CandidateCryptoInvoice';

const DEEP_LINK = 'tron:TQ7mZ4p1yFh8nK3vR2cW9sLdX6bJ5aE1uP?amount=32.48';
const ADDRESS = 'TQ7mZ4p1yFh8nK3vR2cW9sLdX6bJ5aE1uP';

const navigateTo = (pageId: string) => {
    window.location.assign(`./${pageId}`);
};

/**
 * ## Page: Pay the invoice
 *
 * Step 3 of the crypto subscription flow. QR, exact amount, network, wallet address with copy,
 * invoice countdown, Open in wallet deep link and I've paid.
 */
export default function CryptoInvoicePay() {
    const [expired, setExpired] = useState(false);
    const redirectTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleExpire = useCallback(() => {
        setExpired(true);
        if (redirectTimer.current) clearTimeout(redirectTimer.current);
        redirectTimer.current = setTimeout(() => navigateTo('crypto_payment_error'), 1500);
    }, []);

    useEffect(() => () => {
        if (redirectTimer.current) clearTimeout(redirectTimer.current);
    }, []);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Payment"
                    onBackClick={() => navigateTo('crypto_coin_network')}
                />
            </Sticky>
            <CandidateCryptoInvoice
                spacingTop={4}
                qrValue={DEEP_LINK}
                amount="32.48"
                coin="USDT"
                network="TRC-20 (Tron)"
                networkLabel="Network"
                address={ADDRESS}
                addressLabel="Wallet address"
                secondsLeft={899}
                timerLabel="Expires in"
                expiredLabel="Invoice expired"
                warning="Send only USDT on the TRC-20 network"
                copyLabel="Copy address"
                copiedLabel="Copied"
                onExpire={handleExpire}
            />
            <Section spacingBottom={8} gap="Small">
                <Button
                    style="primary"
                    size={56}
                    fullWidth
                    label="Open in wallet"
                    href={DEEP_LINK}
                    disabled={expired}
                />
                <Button
                    style="secondaryOverlay"
                    size={56}
                    fullWidth
                    label="I've paid"
                    disabled={expired}
                    onClick={() => navigateTo('crypto_confirmations')}
                />
            </Section>
        </>
    );
}

export { CryptoInvoicePay };
