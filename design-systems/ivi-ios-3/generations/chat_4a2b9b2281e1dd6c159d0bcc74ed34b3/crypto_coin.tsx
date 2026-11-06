import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { CandidatePriceChart } from './components/CandidatePriceChart';

const BTC_PERIODS = [
  { key: '1h', label: '1Ч', change: 0.18, changeText: '+11 020 ₽ (0,18%)', points: [6108, 6111, 6106, 6112, 6115, 6113, 6117, 6116, 6119, 6120] },
  { key: '1d', label: '1Д', change: 2.4, changeText: '+143 440 ₽ (2,40%)', points: [5976, 5990, 5982, 6012, 6035, 6021, 6058, 6074, 6066, 6098, 6110, 6120] },
  { key: '1w', label: '1Н', change: -3.1, changeText: '−195 790 ₽ (3,10%)', points: [6316, 6290, 6302, 6244, 6210, 6228, 6175, 6150, 6168, 6131, 6120] },
  { key: '1m', label: '1М', change: 8.6, changeText: '+484 640 ₽ (8,60%)', points: [5635, 5702, 5680, 5790, 5755, 5860, 5920, 5890, 5990, 6045, 6020, 6120] },
  { key: '1y', label: '1Г', change: 61.2, changeText: '+2 323 330 ₽ (61,20%)', points: [3797, 3950, 4210, 4105, 4480, 4720, 4600, 5110, 5380, 5240, 5790, 6120] },
];

function CryptoCoinScreen() {
  const [activeTab, setActiveTab] = useState(0);
  const [period, setPeriod] = useState<string>('1d');

  const goToTrade = (side: 'buy' | 'sell') => {
    window.location.href = `crypto_trade?coin=BTC&side=${side}`;
  };

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton onBackClick={() => window.history.back()}
        showTitle title="Bitcoin" />
    </Sticky>

    <CandidatePriceChart
      ticker="BTC"
      title="Биткоин"
      price="6 120 000 ₽"
      periods={BTC_PERIODS}
      activePeriod={period}
      onPeriodChange={setPeriod}
      spacingTop={2}
      spacingBottom={4}
    />

    <Section gap="Small" spacingBottom={6}>
      <Button label="Купить" style="primary" size={48} fullWidth onClick={() => goToTrade('buy')} />
      <Button label="Продать" style="secondaryOverlay" size={48} fullWidth onClick={() => goToTrade('sell')} />
    </Section>

    <CellGroup title="Статистика" spacingBottom={6}>
      <Cell size="medium" style="primary" title="Капитализация" meta="121,4 трлн ₽" actionType="empty" />
      <Cell size="medium" style="primary" title="Объём за 24 ч" meta="2,87 трлн ₽" actionType="empty" />
      <Cell size="medium" style="primary" title="Максимум за 24 ч" meta="6 148 200 ₽" actionType="empty" />
      <Cell size="medium" style="primary" title="Минимум за 24 ч" meta="5 961 300 ₽" actionType="empty" />
    </CellGroup>

    <Sticky side="bottom">
      <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
    </Sticky>
  </>;
}

export default CryptoCoinScreen;
export { CryptoCoinScreen };
