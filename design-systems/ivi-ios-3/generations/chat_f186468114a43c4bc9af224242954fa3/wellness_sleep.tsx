import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { PromoCard } from '@ds/components/PromoCard';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateMetricChartCard } from './components/CandidateMetricChartCard';

/**
 * ## Page: Сон
 * Weekly sleep chart with a plain takeaway, one evening tip and three evening rituals.
 */
function WellnessSleepScreen() {
  const [activeTab, setActiveTab] = useState(3);
  const [noScreens, setNoScreens] = useState(true);
  const [breathing, setBreathing] = useState(false);

  return (
    <>
      <Sticky side="top">
        <Navbar showStatusBar showBackButton={false} />
      </Sticky>

      <Navbar size="large" style="trugu" titleSize="pageLarge" title="Сон"
        showTitle showBackButton={false} spacingTop={0} spacingBottom={6} />

      <CandidateMetricChartCard
        title="В среднем за ночь"
        value="7 ч 20 мин"
      />

      <Section gap="Medium" spacingBottom={6}>
        <PromoCard
          variant="editorial"
          density="feed"
          title="Совет на вечер"
          text="Лягте на 15 минут раньше и дайте себе тихий вечер без спешки."
          actionTitle="Включить звуки для сна"
        />
      </Section>

      <CellGroup title="Вечерние ритуалы" spacingBottom={6}>
        <Cell size="medium" style="primary" title="Без экранов за час до сна" subtitle="с 22:00"
          actionType="switcher" checked={noScreens} onCheckedChange={setNoScreens} />
        <Cell size="medium" style="primary" title="Дыхание 4-7-8" subtitle="5 мин"
          actionType="switcher" checked={breathing} onCheckedChange={setBreathing} />
        <Cell size="medium" style="primary" title="Тёплый душ и чай" subtitle="15 мин"
          actionType="shevron" />
      </CellGroup>

      <Sticky side="bottom">
        <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
      </Sticky>
    </>
  );
}

export default WellnessSleepScreen;
export { WellnessSleepScreen };
