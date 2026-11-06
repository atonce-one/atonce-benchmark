import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateCryptoMarketOverview } from './components/CandidateCryptoMarketOverview';

type Period = '1Ч' | '1Д' | '1Н' | '1М' | '1Г';

type Coin = {
    id: string;
    name: string;
    ticker: string;
    letter: string;
    color: string;
    price: string;
    series: Record<Period, number[]>;
};

const COINS: Coin[] = [
    {
        id: 'btc',
        name: 'Биткоин',
        ticker: 'BTC',
        letter: 'B',
        color: '#f7931a',
        price: '5 874 300 ₽',
        series: {
            '1Ч': [5852000, 5856400, 5849100, 5861800, 5866200, 5864000, 5870500, 5869900, 5872800, 5874300],
            '1Д': [5771000, 5790000, 5782000, 5815000, 5801000, 5832000, 5826000, 5850000, 5861000, 5874300],
            '1Н': [6080000, 6031000, 6002000, 5934000, 5961000, 5898000, 5862000, 5910000, 5889000, 5874300],
            '1М': [5310000, 5392000, 5508000, 5452000, 5581000, 5699000, 5643000, 5772000, 5826000, 5874300],
            '1Г': [2690000, 2845000, 3172000, 3018000, 3546000, 3856000, 4358000, 4750000, 5498000, 5874300],
        },
    },
    {
        id: 'eth',
        name: 'Эфириум',
        ticker: 'ETH',
        letter: 'E',
        color: '#8c9eff',
        price: '284 900 ₽',
        series: {
            '1Ч': [285600, 285400, 285900, 285200, 285000, 285300, 284800, 285100, 284700, 284900],
            '1Д': [289400, 288900, 287600, 288100, 286900, 286400, 285700, 285900, 285100, 284900],
            '1Н': [311200, 308500, 305100, 300600, 297900, 292400, 287800, 289100, 286300, 284900],
            '1М': [268000, 272500, 279300, 276100, 281900, 288400, 283200, 287700, 286100, 284900],
            '1Г': [182000, 196400, 221300, 208900, 239100, 251800, 263500, 271900, 279600, 284900],
        },
    },
    {
        id: 'ton',
        name: 'Тонкоин',
        ticker: 'TON',
        letter: 'T',
        color: '#2ea8ff',
        price: '676 ₽',
        series: {
            '1Ч': [671, 672, 670, 673, 674, 673, 675, 674, 675, 676],
            '1Д': [652, 657, 655, 661, 659, 664, 668, 666, 672, 676],
            '1Н': [618, 624, 631, 628, 640, 647, 652, 661, 669, 676],
            '1М': [594, 603, 611, 607, 626, 638, 645, 652, 664, 676],
            '1Г': [212, 248, 296, 341, 389, 452, 498, 561, 624, 676],
        },
    },
    {
        id: 'sol',
        name: 'Солана',
        ticker: 'SOL',
        letter: 'S',
        color: '#14f195',
        price: '13 420 ₽',
        series: {
            '1Ч': [13510, 13490, 13470, 13480, 13455, 13440, 13450, 13430, 13425, 13420],
            '1Д': [13880, 13810, 13760, 13690, 13710, 13620, 13560, 13510, 13470, 13420],
            '1Н': [14320, 14180, 14050, 13990, 13870, 13910, 13760, 13640, 13520, 13420],
            '1М': [12100, 12380, 12650, 12510, 12890, 13140, 13020, 13260, 13380, 13420],
            '1Г': [6100, 6900, 7800, 8600, 9400, 10300, 11200, 12100, 12900, 13420],
        },
    },
];

const formatChange = (points: number[]) => {
    if (points.length < 2 || points[0] === 0) return '0,00%';
    const value = ((points[points.length - 1] - points[0]) / points[0]) * 100;
    const sign = value > 0 ? '+' : value < 0 ? '−' : '';
    return `${sign}${Math.abs(value).toFixed(2).replace('.', ',')}%`;
};

export default function CryptoExchange() {
    const [selectedId, setSelectedId] = useState<string>('btc');
    const [period, setPeriod] = useState<Period>('1Д');
    const [, setLastOrder] = useState<{ side: 'buy' | 'sell'; ticker: string } | null>(null);

    const coin = COINS.find((item) => item.id === selectedId) ?? COINS[0];

    // Демо: только фиксируем намерение, без настоящих транзакций.
    const handleBuy = () => setLastOrder({ side: 'buy', ticker: coin.ticker });
    const handleSell = () => setLastOrder({ side: 'sell', ticker: coin.ticker });

    return (
        <>
            <Sticky side="top" stackChildren={false}>
                <Navbar showStatusBar showTitle title="Биржа" showBackButton={false} />
            </Sticky>

            <CandidateCryptoMarketOverview
                coinName={coin.name}
                ticker={coin.ticker}
                price={coin.price}
                series={coin.series}
                periods={['1Ч', '1Д', '1Н', '1М', '1Г']}
                period={period}
                onPeriodChange={setPeriod}
                buyLabel="Купить"
                sellLabel="Продать"
                onBuy={handleBuy}
                onSell={handleSell}
                spacingTop={2}
                spacingBottom={4}
            />

            <CellGroup title="Монеты" spacingBottom={6}>
                {COINS.map((item, index) => (
                    <Cell
                        key={item.id}
                        title={item.name}
                        subtitle={`${item.ticker} · ${formatChange(item.series[period])} за ${period}`}
                        meta={item.price}
                        leftSideType="avatar"
                        leftSide={<Avatar size="lugano" letter={item.letter} letterColor={item.color} fallbackImageSrc="" />}
                        actionType="empty"
                        onAction={() => setSelectedId(item.id)}
                        hasDivider={index < COINS.length - 1}
                    />
                ))}
            </CellGroup>

            <Sticky side="bottom" disableBodyPadding stackChildren={false}>
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
}

export { CryptoExchange };
