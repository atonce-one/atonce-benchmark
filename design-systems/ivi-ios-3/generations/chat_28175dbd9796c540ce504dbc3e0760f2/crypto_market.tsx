import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateCryptoBalanceHero } from './components/CandidateCryptoBalanceHero';

type Coin = {
    name: string;
    ticker: string;
    price: string;
    change: number;
    letterColor: string;
    favorite: boolean;
};

const COINS: Coin[] = [
    { name: 'Bitcoin', ticker: 'BTC', price: '6 412 300 ₽', change: 2.4, letterColor: '#F7931A', favorite: true },
    { name: 'Ethereum', ticker: 'ETH', price: '312 840 ₽', change: 1.8, letterColor: '#8C8CF7', favorite: true },
    { name: 'Toncoin', ticker: 'TON', price: '498 ₽', change: -3.1, letterColor: '#0098EA', favorite: false },
    { name: 'Solana', ticker: 'SOL', price: '14 260 ₽', change: 5.6, letterColor: '#14F195', favorite: false },
    { name: 'Tether', ticker: 'USDT', price: '92,40 ₽', change: -0.1, letterColor: '#26A17B', favorite: false },
];

const FILTERS = ['Все', 'Растут', 'Падают', 'Избранное'];

const formatChange = (value: number) => {
    const abs = Math.abs(value).toFixed(1).replace('.', ',');
    return value >= 0 ? `+${abs}%` : `−${abs}%`;
};

const navigate = (pageId: string) => {
    if (typeof window !== 'undefined') {
        window.location.assign(pageId);
    }
};

export default function CryptoMarket() {
    const [filter, setFilter] = useState(0);

    const visibleCoins = COINS.filter((coin) => {
        if (filter === 1) return coin.change > 0;
        if (filter === 2) return coin.change < 0;
        if (filter === 3) return coin.favorite;
        return true;
    });

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Крипто"
                    titleSize="page"
                    onBackClick={() => {
                        if (typeof window !== 'undefined') window.history.back();
                    }}
                />
            </Sticky>

            <CandidateCryptoBalanceHero
                label="Портфель"
                amount="134 820 ₽"
                change="+3 240 ₽ · +2,4%"
                trend="up"
                actions={[
                    { label: 'Пополнить', style: 'primary', onClick: () => navigate('crypto_wallet') },
                    { label: 'Обмен', style: 'secondaryOverlay', onClick: () => navigate('crypto_trade') },
                ]}
            />

            <CategoryTabs
                items={FILTERS.map((label, index) => ({
                    label,
                    status: index === filter ? 'selected' : 'idle',
                    showIcon: false,
                }))}
                onItemClick={setFilter}
                spacingBottom={4}
            />

            <CellGroup title="Монеты" spacingBottom={6}>
                {visibleCoins.map((coin, index) => (
                    <Cell
                        key={coin.ticker}
                        title={coin.name}
                        subtitle={coin.ticker}
                        meta={`${coin.price} · ${formatChange(coin.change)}`}
                        leftSideType="avatar"
                        leftSide={<Avatar letter={coin.ticker.charAt(0)} letterColor={coin.letterColor} alt={coin.name} />}
                        actionType="shevron"
                        hasDivider={index < visibleCoins.length - 1}
                        onAction={() => navigate('crypto_coin')}
                    />
                ))}
                {visibleCoins.length === 0 && (
                    <Cell title="Нет монет в этой категории" actionType="empty" />
                )}
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp activeIndex={3} showGradient />
            </Sticky>
        </>
    );
}

export { CryptoMarket };
