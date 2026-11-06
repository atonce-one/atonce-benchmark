import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateCryptoAssetList } from './components/CandidateCryptoAssetList';

type Coin = {
  id: string;
  name: string;
  ticker: string;
  price: string;
  change: number;
  favorite: boolean;
};

const COINS: Coin[] = [
  { id: 'btc', name: 'Bitcoin', ticker: 'BTC', price: '9 214 530 ₽', change: 2.45, favorite: true },
  { id: 'eth', name: 'Ethereum', ticker: 'ETH', price: '312 870 ₽', change: -1.18, favorite: true },
  { id: 'ton', name: 'Toncoin', ticker: 'TON', price: '548,20 ₽', change: 5.07, favorite: true },
  { id: 'sol', name: 'Solana', ticker: 'SOL', price: '13 480 ₽', change: -3.62, favorite: false },
  { id: 'usdt', name: 'Tether', ticker: 'USDT', price: '92,40 ₽', change: 0.02, favorite: false },
  { id: 'bnb', name: 'BNB', ticker: 'BNB', price: '55 310 ₽', change: -0.84, favorite: false },
];

const FILTERS = ['Все', 'Избранное', 'Рост', 'Падение'];

export default function CryptoMarketScreen() {
  const [filter, setFilter] = useState(0);
  const [activeTab, setActiveTab] = useState(0);

  const visible = COINS.filter((coin) => {
    if (filter === 1) return coin.favorite;
    if (filter === 2) return coin.change > 0;
    if (filter === 3) return coin.change < 0;
    return true;
  });

  const openCoin = (id: string) => {
    window.location.href = `./crypto_coin?coin=${id}`;
  };

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton onBackClick={() => window.history.back()} />
    </Sticky>

    <Navbar size="large" style="trugu" titleSize="pageLarge" title="Рынок"
      showTitle showBackButton={false} spacingTop={0} spacingBottom={4} />

    <CategoryTabs
      variant="subscription"
      items={FILTERS.map((label, index) => ({
        label,
        status: index === filter ? 'selected' : 'idle',
        showIcon: false,
      }))}
      onItemClick={setFilter}
      spacingBottom={4}
    />

    <CandidateCryptoAssetList
      variant="market"
      items={visible.map(({ id, name, ticker, price, change }) => ({ id, name, ticker, price, change }))}
      onAssetClick={openCoin}
      spacingBottom={6}
    />

    <Sticky side="bottom">
      <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
    </Sticky>
  </>;
}

export { CryptoMarketScreen };
