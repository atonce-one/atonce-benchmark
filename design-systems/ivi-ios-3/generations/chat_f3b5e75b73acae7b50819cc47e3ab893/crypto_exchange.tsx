import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateAssetPriceChart } from './components/CandidateAssetPriceChart';

type Coin = {
    id: string;
    name: string;
    ticker: string;
    logo: string;
    price: string;
    change: Record<string, number>;
    points: Record<string, number[]>;
};

const COINS: Coin[] = [
    {
        id: 'btc',
        name: 'Bitcoin',
        ticker: 'BTC',
        logo: '/api/v0/assets/by-global-id/gid_asset_52a375f8b11c4b219bcc8146482054a5/content',
        price: '5 841 200 ₽',
        change: { '1Д': 3.72, '1Н': 7.78, '1М': -4.11, '1Г': 123.52 },
        points: {
            '1Д': [5631000, 5654000, 5642000, 5686000, 5714000, 5700000, 5741000, 5783000, 5760000, 5806000, 5841200],
            '1Н': [5419000, 5484000, 5594000, 5539000, 5658000, 5787000, 5714000, 5841200],
            '1М': [6091000, 5962000, 6017000, 5732000, 5530000, 5686000, 5493000, 5723000, 5841200],
            '1Г': [2613000, 2871000, 3386000, 3138000, 3911000, 4407000, 4159000, 4840000, 5410000, 5841200],
        },
    },
    {
        id: 'eth',
        name: 'Ethereum',
        ticker: 'ETH',
        logo: '/api/v0/assets/by-global-id/gid_asset_04d020e7aa9b4544b919fa2cd6d919ee/content',
        price: '286 340 ₽',
        change: { '1Д': -2.41, '1Н': 1.35, '1М': -8.02, '1Г': 41.7 },
        points: {
            '1Д': [293400, 292100, 293000, 290600, 289800, 290400, 287900, 288500, 286340],
            '1Н': [282500, 285900, 284100, 289700, 291200, 288400, 286340],
            '1М': [311300, 306800, 308900, 299100, 294600, 296800, 290100, 286340],
            '1Г': [202100, 218400, 241900, 236200, 259800, 274500, 301200, 292700, 286340],
        },
    },
    {
        id: 'ltc',
        name: 'Litecoin',
        ticker: 'LTC',
        logo: '/api/v0/assets/by-global-id/gid_asset_62ad76b23b824fb4b878e284e32faca0/content',
        price: '7 912 ₽',
        change: { '1Д': 1.18, '1Н': -3.24, '1М': 5.6, '1Г': -12.4 },
        points: {
            '1Д': [7820, 7841, 7809, 7865, 7880, 7871, 7899, 7912],
            '1Н': [8177, 8104, 8050, 7988, 8021, 7944, 7912],
            '1М': [7493, 7580, 7702, 7655, 7810, 7768, 7912],
            '1Г': [9032, 8710, 8920, 8301, 8455, 7980, 8102, 7912],
        },
    },
    {
        id: 'xmr',
        name: 'Monero',
        ticker: 'XMR',
        logo: '/api/v0/assets/by-global-id/gid_asset_07c77c8674a44b5c888d69779f125252/content',
        price: '15 420 ₽',
        change: { '1Д': -0.86, '1Н': 2.9, '1М': 9.15, '1Г': 26.3 },
        points: {
            '1Д': [15553, 15520, 15541, 15488, 15460, 15472, 15420],
            '1Н': [14986, 15102, 15050, 15230, 15388, 15310, 15420],
            '1М': [14127, 14390, 14280, 14710, 14950, 15180, 15420],
            '1Г': [12210, 12680, 13350, 13020, 13940, 14520, 14880, 15420],
        },
    },
];

const formatChange = (value: number) =>
    `${value > 0 ? '+' : value < 0 ? '−' : ''}${Math.abs(value).toFixed(2).replace('.', ',')}%`;

export default function CryptoExchange() {
    const [selectedId, setSelectedId] = useState<string>('btc');
    const [period, setPeriod] = useState<string>('1Д');
    const [activeTab, setActiveTab] = useState<number>(0);

    const selected = COINS.find((coin) => coin.id === selectedId) ?? COINS[0];

    return (
        <>
            <Sticky side="top" stackChildren={false}>
                <Navbar showStatusBar showTitle title="Биржа" showBackButton={false} />
            </Sticky>

            <CandidateAssetPriceChart
                assetName={selected.name}
                ticker={selected.ticker}
                price={selected.price}
                change={selected.change}
                points={selected.points}
                periods={['1Д', '1Н', '1М', '1Г']}
                activePeriod={period}
                onPeriodChange={setPeriod}
                onBuy={() => undefined}
                onSell={() => undefined}
                spacingTop={4}
                spacingBottom={6}
            />

            <CellGroup title="Рынок" spacingBottom={6}>
                {COINS.map((coin, index) => (
                    <Cell
                        key={coin.id}
                        title={coin.name}
                        subtitle={`${coin.ticker} · ${formatChange(coin.change['1Д'])} за сутки`}
                        meta={coin.price}
                        leftSideType="avatar"
                        leftSide={<Avatar size="athena" imageSrc={coin.logo} alt={`Логотип ${coin.name}`} />}
                        size="regular"
                        style="primary"
                        actionType="empty"
                        state={coin.id === selectedId ? 'pressed' : 'idle'}
                        hasDivider={index < COINS.length - 1}
                        onAction={() => setSelectedId(coin.id)}
                    />
                ))}
            </CellGroup>

            <Sticky side="bottom" disableBodyPadding stackChildren={false}>
                <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
            </Sticky>
        </>
    );
}

export { CryptoExchange };
