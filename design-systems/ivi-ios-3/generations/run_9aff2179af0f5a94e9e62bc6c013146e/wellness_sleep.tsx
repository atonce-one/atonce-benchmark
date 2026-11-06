import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { PromoCard } from '@ds/components/PromoCard';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { runtimeVars } from '@ds/components/internal/runtime';

/**
 * ## Page: Сон
 * Недельный график сна с выводом, один совет на вечер и три вечерних ритуала.
 */
function WellnessSleepScreen() {
  const [activeTab, setActiveTab] = useState(3);
  const [noScreens, setNoScreens] = useState(true);
  const [breathing, setBreathing] = useState(false);

  return <>
    <Sticky side="top">
      <Navbar showStatusBar size="large" style="trugu" titleSize="pageLarge" title="Сон"
        showTitle showBackButton={false} spacingTop={0} spacingBottom={4} />
    </Sticky>

    <Section gap="Medium" spacingTop={2} spacingBottom={6}>
      <BlockHeader header="7 ч 20 мин в среднем" size="section" composition="chep"
        subheader="На 25 мин больше, чем на прошлой неделе" />
      <div className="flex h-16 items-end justify-between gap-2 rounded-lg bg-surface-base-plate p-4">
        <div className="h-runtime w-full rounded-full bg-surface-brand-primary" style={runtimeVars({ height: '62%' })} />
        <div className="h-runtime w-full rounded-full bg-surface-brand-primary" style={runtimeVars({ height: '70%' })} />
        <div className="h-runtime w-full rounded-full bg-surface-brand-primary" style={runtimeVars({ height: '66%' })} />
        <div className="h-runtime w-full rounded-full bg-surface-brand-primary" style={runtimeVars({ height: '78%' })} />
        <div className="h-runtime w-full rounded-full bg-surface-brand-primary" style={runtimeVars({ height: '84%' })} />
        <div className="h-runtime w-full rounded-full bg-surface-brand-primary" style={runtimeVars({ height: '92%' })} />
        <div className="h-runtime w-full rounded-full bg-surface-brand-primary" style={runtimeVars({ height: '88%' })} />
      </div>
      <div className="flex justify-between gap-2 px-4 font-sans text-label text-text-base-tertiary">
        <span>Пн</span>
        <span>Вт</span>
        <span>Ср</span>
        <span>Чт</span>
        <span>Пт</span>
        <span>Сб</span>
        <span>Вс</span>
      </div>
    </Section>

    <Section spacingBottom={6}>
      <PromoCard
        variant="editorial"
        density="slider"
        badgeText="Совет на вечер"
        title="Ложитесь в 23:00"
        text="Тихие звуки помогут уснуть быстрее и спокойнее"
        actionTitle="Включить звуки для сна"
        onClick={() => {}}
      />
    </Section>

    <CellGroup title="Вечерние ритуалы" appearance="plate" spacingBottom={6}>
      <Cell size="medium" style="primary" title="Без экранов за час до сна"
        actionType="switcher" checked={noScreens} onCheckedChange={setNoScreens} />
      <Cell size="medium" style="primary" title="Дыхание 4-7-8" subtitle="5 мин"
        actionType="switcher" checked={breathing} onCheckedChange={setBreathing} />
      <Cell size="medium" style="primary" title="Тёплый душ" subtitle="В 22:30"
        actionType="shevron" />
    </CellGroup>

    <Sticky side="bottom">
      <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
    </Sticky>
  </>;
}

export { WellnessSleepScreen };
