import React, { useEffect, useRef, useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { CandidatePaymentStatus } from './components/CandidatePaymentStatus';

const FULL_TX_HASH = '8f3a2b7c1e9d40a6b5f2c8e17d3a9b04e6c2f81a5d7b39e0c4f6a2d81b5d4c91e';
const SHORT_TX_HASH = '8f3a2b…d4c91e';

const TETHER_ICON = '/api/v0/assets/by-global-id/gid_asset_d19702266cd64ced8f37f7b8bb0846d4/content';
const TRON_ICON = '/api/v0/assets/by-global-id/gid_asset_425cbe72669248c2878d6371f284b3a0/content';

type CryptoPaymentSuccessProps = {
    onNavigateHome?: () => void;
};

export default function CryptoPaymentSuccess({ onNavigateHome }: CryptoPaymentSuccessProps = {}) {
    const [copied, setCopied] = useState(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, []);

    const handleCopy = () => {
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
            navigator.clipboard.writeText(FULL_TX_HASH).catch(() => undefined);
        }
        setCopied(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setCopied(false), 2000);
    };

    const handleStartWatching = () => {
        if (onNavigateHome) onNavigateHome();
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton={false}
                    showTitle={false}
                    showCloseButton
                    closeButtonPosition="right"
                    onCloseClick={handleStartWatching}
                />
            </Sticky>
            <CandidatePaymentStatus
                tone="success"
                title="Subscription activated"
                subtitle="Active until 12 March 2026"
                spacingTop={10}
                spacingBottom={8}
            />
            <CellGroup title="Receipt" density="subscription" spacingTop={4} spacingBottom={6}>
                <Cell title="Plan" meta="ivi Annual" actionType="empty" hasDivider />
                <Cell
                    title="Paid"
                    meta="32.48 USDT"
                    actionType="empty"
                    leftSideType="icon"
                    iconSize={32}
                    leftSide={<img src={TETHER_ICON} alt="Tether (USDT)" width={32} height={32} />}
                    hasDivider
                />
                <Cell
                    title="Network fee"
                    meta="1.00 USDT"
                    actionType="empty"
                    leftSideType="icon"
                    iconSize={32}
                    leftSide={<img src={TETHER_ICON} alt="Tether (USDT)" width={32} height={32} />}
                    hasDivider
                />
                <Cell
                    title="Network"
                    meta="TRC-20"
                    actionType="empty"
                    leftSideType="icon"
                    iconSize={32}
                    leftSide={<img src={TRON_ICON} alt="TRON" width={32} height={32} />}
                    hasDivider
                />
                <Cell title="Date" meta="12 March 2025, 14:32" actionType="empty" hasDivider />
                <Cell
                    title="Transaction hash"
                    subtitle={copied ? 'Copied' : SHORT_TX_HASH}
                    actionType="buttonRight"
                    buttonText={copied ? 'Copied' : 'Copy'}
                    onAction={handleCopy}
                />
            </CellGroup>
            <Section spacingTop={6} spacingBottom={10}>
                <Button label="Start watching" style="primary" size={56} fullWidth onClick={handleStartWatching} />
            </Section>
        </>
    );
}

export { CryptoPaymentSuccess };
