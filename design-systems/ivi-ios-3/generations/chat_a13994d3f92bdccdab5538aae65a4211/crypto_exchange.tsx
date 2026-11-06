import React, { useEffect, useRef, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidatePriceChart } from './components/CandidatePriceChart';

type PeriodData = { change: number; points: number[] };
type CoinKind = 'BTC' | 'ETH' | 'TON';
type Asset = {
    name: string;
    ticker: string;
    price: string;
    color: string;
    icon: CoinKind;
    byPeriod: Record<string, PeriodData>;
};

const PERIODS = ['1Д', '1Н', '1М', '1Г'];

const ASSETS: Record<string, Asset> = {
    BTC: {
        name: 'Биткоин',
        ticker: 'BTC',
        price: '6 842 310 ₽',
        color: '#F7931A',
        icon: 'BTC',
        byPeriod: {
            '1Д': { change: 2.34, points: [62, 64, 61, 66, 70, 68, 72, 71, 75, 74, 78, 82, 80, 84, 83, 88] },
            '1Н': { change: -1.18, points: [80, 82, 79, 81, 77, 78, 74, 76, 73, 75, 72, 74] },
            '1М': { change: 8.7, points: [50, 54, 52, 58, 57, 63, 61, 66, 70, 68, 74, 79] },
            '1Г': { change: 64.2, points: [20, 25, 23, 31, 36, 34, 45, 52, 49, 61, 70, 82] },
        },
    },
    ETH: {
        name: 'Эфириум',
        ticker: 'ETH',
        price: '312 480 ₽',
        color: '#627EEA',
        icon: 'ETH',
        byPeriod: {
            '1Д': { change: -3.12, points: [90, 88, 89, 85, 86, 82, 80, 81, 77, 78, 74, 72] },
            '1Н': { change: 1.45, points: [60, 58, 61, 63, 60, 64, 66, 65, 67, 69] },
            '1М': { change: -6.3, points: [88, 85, 87, 80, 78, 81, 75, 72, 74, 70] },
            '1Г': { change: 21.8, points: [40, 44, 42, 50, 55, 52, 58, 63, 61, 68] },
        },
    },
    TON: {
        name: 'Тонкоин',
        ticker: 'TON',
        price: '498 ₽',
        color: '#0098EA',
        icon: 'TON',
        byPeriod: {
            '1Д': { change: 0.86, points: [44, 45, 43, 46, 47, 46, 48, 49, 48, 50] },
            '1Н': { change: 4.92, points: [30, 33, 31, 36, 38, 37, 41, 44, 43, 47] },
            '1М': { change: -2.4, points: [70, 72, 68, 69, 65, 66, 63, 64, 62, 63] },
            '1Г': { change: -18.5, points: [95, 90, 92, 84, 80, 82, 74, 70, 72, 66] },
        },
    },
};

function CoinIcon({ asset, size = 32 }: { asset: Asset; size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 40 40" role="img" aria-label={asset.name}>
            <circle cx="20" cy="20" r="20" fill={asset.color} />
            {asset.icon === 'BTC' && (
                <g fill="#FFFFFF">
                    <path
                        fillRule="evenodd"
                        d="M14.2 12 H21.8 C24.3 12 25.6 13.5 25.6 15.6 C25.6 17.1 24.8 18.3 23.6 18.8 C25.2 19.3 26.2 20.6 26.2 22.4 C26.2 25.6 24.4 28 21.6 28 H14.2 Z M17.2 14.6 H21.2 C22.3 14.6 22.9 15.4 22.9 16.5 C22.9 17.6 22.3 18.4 21.2 18.4 H17.2 Z M17.2 21.2 H21.7 C22.8 21.2 23.4 22.1 23.4 23.3 C23.4 24.5 22.8 25.4 21.7 25.4 H17.2 Z"
                    />
                    <path d="M17.6 10 H19.2 V12.5 H17.6 Z M20.8 10 H22.4 V12.5 H20.8 Z M17.6 27.5 H19.2 V30 H17.6 Z M20.8 27.5 H22.4 V30 H20.8 Z" />
                </g>
            )}
            {asset.icon === 'ETH' && (
                <g fill="#FFFFFF">
                    <path d="M20 6.5 L28.5 20.6 L20 25.6 L11.5 20.6 Z" />
                    <path d="M20 27.2 L28.5 22.2 L20 33.5 L11.5 22.2 Z" fillOpacity="0.85" />
                </g>
            )}
            {asset.icon === 'TON' && (
                <g>
                    <path
                        d="M13.2 12.5 H26.8 A1.8 1.8 0 0 1 28.4 15.2 L20 30 L11.6 15.2 A1.8 1.8 0 0 1 13.2 12.5 Z"
                        fill="#FFFFFF"
                    />
                    <path d="M20 12.5 V29" stroke={asset.color} strokeWidth="2" />
                </g>
            )}
        </svg>
    );
}

const formatMeta = (asset: Asset, period: string) => {
    const change = asset.byPeriod[period]?.change ?? 0;
    const sign = change > 0 ? '+' : change < 0 ? '−' : '';
    return `${asset.price} · ${sign}${Math.abs(change).toFixed(2).replace('.', ',')} %`;
};

function CryptoExchangeScreen() {
    const [ticker, setTicker] = useState('BTC');
    const [period, setPeriod] = useState('1Д');
    const [buyLoading, setBuyLoading] = useState(false);
    const [sellLoading, setSellLoading] = useState(false);
    const timers = useRef<number[]>([]);

    useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

    const asset = ASSETS[ticker] ?? ASSETS.BTC;
    const data = asset.byPeriod[period] ?? { change: 0, points: [] };

    const onBuy = () => {
        setBuyLoading(true);
        timers.current.push(window.setTimeout(() => setBuyLoading(false), 1200));
    };

    const onSell = () => {
        setSellLoading(true);
        timers.current.push(window.setTimeout(() => setSellLoading(false), 1200));
    };

    return (
        <>
            <Sticky side="top" stackChildren={false}>
                <Navbar showStatusBar showTitle title="Биржа" showBackButton={false} surface="opaque" />
            </Sticky>
            <CandidatePriceChart
                spacingTop={4}
                assetName={asset.name}
                ticker={asset.ticker}
                price={asset.price}
                changePercent={data.change}
                points={data.points}
                periods={PERIODS}
                value={period}
                onPeriodChange={setPeriod}
                buyLabel="Купить"
                sellLabel="Продать"
                onBuy={onBuy}
                onSell={onSell}
                buyLoading={buyLoading}
                sellLoading={sellLoading}
            />
            <CellGroup title="Активы" spacingBottom={8}>
                <Cell
                    title={ASSETS.BTC.name}
                    subtitle={ASSETS.BTC.ticker}
                    meta={formatMeta(ASSETS.BTC, period)}
                    size="regular"
                    actionType="empty"
                    iconSize={32}
                    leftSideType="icon"
                    leftSide={<CoinIcon asset={ASSETS.BTC} size={32} />}
                    onAction={() => setTicker('BTC')}
                    hasDivider
                />
                <Cell
                    title={ASSETS.ETH.name}
                    subtitle={ASSETS.ETH.ticker}
                    meta={formatMeta(ASSETS.ETH, period)}
                    size="regular"
                    actionType="empty"
                    iconSize={32}
                    leftSideType="icon"
                    leftSide={<CoinIcon asset={ASSETS.ETH} size={32} />}
                    onAction={() => setTicker('ETH')}
                    hasDivider
                />
                <Cell
                    title={ASSETS.TON.name}
                    subtitle={ASSETS.TON.ticker}
                    meta={formatMeta(ASSETS.TON, period)}
                    size="regular"
                    actionType="empty"
                    iconSize={32}
                    leftSideType="icon"
                    leftSide={<CoinIcon asset={ASSETS.TON} size={32} />}
                    onAction={() => setTicker('TON')}
                />
            </CellGroup>
            <Sticky side="bottom" stackChildren={false}>
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
}

export { CryptoExchangeScreen };
export default CryptoExchangeScreen;
