import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateCryptoTicker } from './components/CandidateCryptoTicker';

type Coin = {
  name: string;
  ticker: string;
  imageSrc: string;
  price: number;
  amount: string;
  total: string;
  periods: { label: string; change: number; points: number[] }[];
};

const coins: Coin[] = [
  {
    name: 'Биткоин',
    ticker: 'BTC',
    imageSrc: '/api/v0/assets/by-global-id/gid_asset_52a375f8b11c4b219bcc8146482054a5/content',
    price: 6712400.0,
    amount: '0,0124 BTC',
    total: '83\u00A0234\u00A0₽',
    periods: [
      { label: '1Д', change: 1.58, points: [66.0, 66.3, 65.9, 66.5, 66.8, 66.4, 66.9, 67.3, 66.8, 67.0, 67.4, 67.1] },
      { label: '1Н', change: 3.94, points: [64.6, 65.1, 64.3, 65.6, 66.2, 65.8, 66.9, 66.4, 67.5, 66.9, 67.1] },
      { label: '1М', change: 11.2, points: [60.4, 61.2, 60.7, 62.5, 63.1, 62.6, 64.4, 65.0, 64.3, 66.2, 66.8, 67.1] },
      { label: '1Г', change: 47.5, points: [45.5, 47.9, 47.0, 50.8, 52.1, 55.4, 54.0, 58.6, 60.2, 62.9, 65.3, 67.1] },
    ],
  },
  {
    name: 'Эфириум',
    ticker: 'ETH',
    imageSrc: '/api/v0/assets/by-global-id/gid_asset_04d020e7aa9b4544b919fa2cd6d919ee/content',
    price: 298650.4,
    amount: '0,35 ETH',
    total: '104\u00A0528\u00A0₽',
    periods: [
      { label: '1Д', change: -0.94, points: [301.5, 302.2, 300.8, 301.9, 300.1, 299.4, 300.2, 299.0, 298.7] },
      { label: '1Н', change: -4.42, points: [312.5, 310.8, 309.1, 306.4, 307.2, 303.0, 300.6, 299.9, 298.7] },
      { label: '1М', change: -2.1, points: [305.1, 308.4, 303.9, 306.2, 301.7, 303.5, 299.8, 298.7] },
      { label: '1Г', change: 13.4, points: [263.4, 272.8, 284.1, 279.6, 293.2, 305.4, 301.1, 298.7] },
    ],
  },
  {
    name: 'BNB',
    ticker: 'BNB',
    imageSrc: '/api/v0/assets/by-global-id/gid_asset_b93d90519e204831961eb46ed3a90dc3/content',
    price: 58420.5,
    amount: '0,63 BNB',
    total: '36\u00A0805\u00A0₽',
    periods: [
      { label: '1Д', change: 2.36, points: [570.7, 573.2, 572.1, 576.8, 579.4, 577.6, 581.9, 584.2] },
      { label: '1Н', change: 6.12, points: [550.5, 556.3, 553.0, 562.8, 568.1, 565.4, 576.9, 584.2] },
      { label: '1М', change: 9.8, points: [532.1, 538.6, 535.2, 549.7, 557.3, 563.8, 575.0, 584.2] },
      { label: '1Г', change: 41.3, points: [413.5, 438.2, 455.9, 449.1, 497.6, 521.4, 560.3, 584.2] },
    ],
  },
  {
    name: 'Рипл',
    ticker: 'XRP',
    imageSrc: '/api/v0/assets/by-global-id/gid_asset_3ccd143b9b4e4d09b21fe97243c7341c/content',
    price: 205.3,
    amount: '266 XRP',
    total: '54\u00A0610\u00A0₽',
    periods: [
      { label: '1Д', change: -1.21, points: [207.8, 207.1, 208.0, 206.5, 206.2, 205.7, 205.3] },
      { label: '1Н', change: -5.57, points: [217.4, 215.3, 213.3, 211.4, 210.2, 207.3, 205.3] },
      { label: '1М', change: -12.4, points: [234.4, 230.1, 226.3, 220.8, 214.7, 209.7, 205.3] },
      { label: '1Г', change: 15.5, points: [177.8, 184.3, 192.6, 189.2, 200.6, 207.9, 205.3] },
    ],
  },
];

/**
 * ## Page: Криптобиржа Иви
 * Тикер выбранной монеты с графиком, периодами и кнопками «Купить»/«Продать»,
 * под ним список активов с логотипами монет — нажатие на строку меняет монету в тикере.
 */
function CryptoExchangeScreen() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [, setLastAction] = useState<string>('');
  const coin = coins[selectedIndex];

  return (
    <>
      <Sticky side="top">
        <Navbar showStatusBar showBackButton={false} showTitle title="Биржа" />
      </Sticky>

      <CandidateCryptoTicker
        key={coin.ticker}
        coinName={coin.name}
        coinTicker={coin.ticker}
        price={coin.price}
        periods={coin.periods}
        defaultPeriodIndex={0}
        onBuy={() => setLastAction(`buy:${coin.ticker}`)}
        onSell={() => setLastAction(`sell:${coin.ticker}`)}
        spacingTop={2}
        spacingBottom={6}
      />

      <CellGroup title="Мои активы" spacingTop={0} spacingBottom={6}>
        {coins.map((c, index) => (
          <Cell
            key={c.ticker}
            size="regular"
            style="primary"
            title={c.name}
            subtitle={c.amount}
            meta={c.total}
            leftSideType="avatar"
            leftSide={<Avatar imageSrc={c.imageSrc} alt={`Логотип ${c.name}`} />}
            actionType="shevron"
            onAction={() => setSelectedIndex(index)}
            hasDivider={index < coins.length - 1}
          />
        ))}
      </CellGroup>

      <Sticky side="bottom">
        <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
      </Sticky>
    </>
  );
}

export { CryptoExchangeScreen };
