import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateWalletBalanceHero } from './components/CandidateWalletBalanceHero';
import { CandidateCryptoAssetList } from './components/CandidateCryptoAssetList';

const ASSETS = [
  { id: 'btc', name: 'Биткоин', ticker: 'BTC', amount: '0,0125 BTC', price: '115 180 ₽', change: 2.45 },
  { id: 'eth', name: 'Эфириум', ticker: 'ETH', amount: '0,42 ETH', price: '131 400 ₽', change: -1.18 },
  { id: 'ton', name: 'Toncoin', ticker: 'TON', amount: '120 TON', price: '1 950 ₽', change: 5.07 },
];

type CryptoWalletProps = {
  onAction?: (key: string) => void;
};

function CryptoWallet({ onAction }: CryptoWalletProps) {
  const [activeTab, setActiveTab] = useState(0);

  const openAsset = (id: string) => {
    window.location.assign(`crypto_coin?coin=${id}`);
  };

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton onBackClick={() => window.history.back()} />
    </Sticky>

    <Navbar size="large" style="trugu" titleSize="pageLarge" title="Кошелёк"
      showTitle showBackButton={false} spacingTop={0} spacingBottom={2} />

    <CandidateWalletBalanceHero
      label="Общий баланс"
      balance="248 530 ₽"
      changeText="+3 120 ₽ · +1,27%"
      changeDirection="up"
      hiddenText="•••• ₽"
      onAction={(key) => onAction?.(key)}
      spacingTop={4}
      spacingBottom={8}
    />

    <CandidateCryptoAssetList
      title="Мои активы"
      variant="holdings"
      items={ASSETS}
      onAssetClick={openAsset}
      spacingBottom={6}
    />

    <Sticky side="bottom">
      <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
    </Sticky>
  </>;
}

export default CryptoWallet;
export { CryptoWallet };
