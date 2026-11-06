import React, { useEffect, useMemo, useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TextBadge } from '@ds/components/TextBadge';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { CandidateSelectableOptionList } from './components/CandidateSelectableOptionList';

const TETHER_ICON = '/api/v0/assets/by-global-id/gid_asset_d19702266cd64ced8f37f7b8bb0846d4/content';
const TRON_ICON = '/api/v0/assets/by-global-id/gid_asset_425cbe72669248c2878d6371f284b3a0/content';
const BITCOIN_ICON = '/api/v0/assets/by-global-id/gid_asset_52a375f8b11c4b219bcc8146482054a5/content';
const ETHEREUM_ICON = '/api/v0/assets/by-global-id/gid_asset_04d020e7aa9b4544b919fa2cd6d919ee/content';

type NetworkInfo = {
    id: string;
    title: string;
    short: string;
    monogram: string;
    fee: string;
    eta: string;
    icon?: string;
};

type CoinInfo = {
    id: string;
    ticker: string;
    name: string;
    monogram: string;
    icon?: string;
    amount: string;
    networks: NetworkInfo[];
};

const COINS: CoinInfo[] = [
    {
        id: 'usdt',
        ticker: 'USDT',
        name: 'Tether',
        monogram: '₮',
        icon: TETHER_ICON,
        amount: '32.48 USDT',
        networks: [
            { id: 'trc20', title: 'TRC-20 (Tron)', short: 'TRC-20', monogram: 'TRX', fee: '1.00 USDT', eta: '~1 min', icon: TRON_ICON },
            { id: 'ton', title: 'TON', short: 'TON', monogram: 'TON', fee: '0.05 USDT', eta: '~10 sec' },
            { id: 'erc20', title: 'ERC-20 (Ethereum)', short: 'ERC-20', monogram: 'Ξ', fee: '4.20 USDT', eta: '~3 min', icon: ETHEREUM_ICON },
        ],
    },
    {
        id: 'btc',
        ticker: 'BTC',
        name: 'Bitcoin',
        monogram: '₿',
        icon: BITCOIN_ICON,
        amount: '0.00051 BTC',
        networks: [{ id: 'bitcoin', title: 'Bitcoin', short: 'Bitcoin', monogram: '₿', fee: '0.00002 BTC', eta: '~30 min', icon: BITCOIN_ICON }],
    },
    {
        id: 'eth',
        ticker: 'ETH',
        name: 'Ethereum',
        monogram: 'Ξ',
        icon: ETHEREUM_ICON,
        amount: '0.0121 ETH',
        networks: [{ id: 'ethereum', title: 'Ethereum (ERC-20)', short: 'ERC-20', monogram: 'Ξ', fee: '0.0006 ETH', eta: '~3 min', icon: ETHEREUM_ICON }],
    },
    {
        id: 'ton',
        ticker: 'TON',
        name: 'Toncoin',
        monogram: 'TON',
        amount: '6.12 TON',
        networks: [{ id: 'ton', title: 'TON', short: 'TON', monogram: 'TON', fee: '0.01 TON', eta: '~10 sec' }],
    },
];

const LOCK_SECONDS = 15 * 60 - 1;

const formatTime = (seconds: number): string => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
};

const renderLogo = (src: string | undefined, alt: string) =>
    src ? <img src={src} alt={alt} width={32} height={32} /> : undefined;

function CryptoCoinNetwork() {
    const [coinId, setCoinId] = useState<string>('usdt');
    const [networkId, setNetworkId] = useState<string>('trc20');
    const [secondsLeft, setSecondsLeft] = useState<number>(LOCK_SECONDS);

    const coin = useMemo(() => COINS.find((c) => c.id === coinId) ?? COINS[0], [coinId]);
    const network = useMemo(
        () => coin.networks.find((n) => n.id === networkId) ?? coin.networks[0],
        [coin, networkId],
    );

    const expired = secondsLeft <= 0;

    useEffect(() => {
        if (expired) return undefined;
        const timer = window.setInterval(() => {
            setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => window.clearInterval(timer);
    }, [expired]);

    const handleCoinChange = (id: string) => {
        const next = COINS.find((c) => c.id === id);
        setCoinId(id);
        if (next) setNetworkId(next.networks[0].id);
    };

    const handleContinue = () => {
        if (expired) {
            setSecondsLeft(LOCK_SECONDS);
            return;
        }
        window.location.href = 'crypto_invoice_pay';
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Pay with crypto"
                    onBackClick={() => window.history.back()}
                />
            </Sticky>
            <CandidateSelectableOptionList
                title="Coin"
                sidePadding="Default"
                spacingTop={4}
                spacingBottom={6}
                value={coinId}
                onChange={handleCoinChange}
                options={COINS.map((c) => ({
                    id: c.id,
                    title: c.ticker,
                    subtitle: c.name + ' · ' + c.amount,
                    monogram: c.monogram,
                }))}
            />
            <CandidateSelectableOptionList
                title="Network"
                indicator="check"
                sidePadding="Default"
                spacingTop={0}
                spacingBottom={6}
                value={network.id}
                onChange={setNetworkId}
                options={coin.networks.map((n) => ({
                    id: n.id,
                    title: n.title,
                    subtitle: 'Fee ≈ ' + n.fee + ' · ' + n.eta,
                    monogram: n.monogram,
                }))}
            />
            <CellGroup title="Summary" density="subscription" sidePadding="Default" spacingTop={0} spacingBottom={4}>
                <Cell
                    title="Amount to pay"
                    meta={coin.amount}
                    actionType="empty"
                    leftSideType={coin.icon ? 'icon' : undefined}
                    iconSize={coin.icon ? 32 : undefined}
                    leftSide={renderLogo(coin.icon, coin.name + ' (' + coin.ticker + ')')}
                    hasDivider
                />
                <Cell
                    title="Network"
                    meta={network.short}
                    actionType="empty"
                    leftSideType={network.icon ? 'icon' : undefined}
                    iconSize={network.icon ? 32 : undefined}
                    leftSide={renderLogo(network.icon, network.title)}
                    hasDivider
                />
                <Cell
                    title="Network fee"
                    meta={network.fee}
                    actionType="empty"
                    leftSideType={coin.icon ? 'icon' : undefined}
                    iconSize={coin.icon ? 32 : undefined}
                    leftSide={renderLogo(coin.icon, coin.name + ' (' + coin.ticker + ')')}
                    hasDivider
                />
                <Cell title="Ruble equivalent" meta="2 990 ₽" actionType="empty" hasDivider />
                <Cell
                    title="Rate locked"
                    actionType="empty"
                    trailingView={
                        <TextBadge
                            size="small"
                            variant={expired ? 'hanoi' : 'shendi'}
                            label={expired ? 'Rate expired' : formatTime(secondsLeft)}
                        />
                    }
                />
            </CellGroup>
            <Section sidePadding="Default" spacingTop={2} spacingBottom={8}>
                <Button
                    style="primary"
                    size={56}
                    fullWidth
                    label={expired ? 'Refresh rate' : 'Create invoice'}
                    onClick={handleContinue}
                />
            </Section>
        </>
    );
}

export default CryptoCoinNetwork;
export { CryptoCoinNetwork };
