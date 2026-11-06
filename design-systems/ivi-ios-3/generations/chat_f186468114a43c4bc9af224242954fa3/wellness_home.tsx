import { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { PromoCard } from '@ds/components/PromoCard';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { FeedPostCard } from '@ds/components/FeedPostCard';
import { TabBarApp } from '@ds/components/TabBarApp';

const NB = '\u00A0';

/**
 * ## Page: Wellness home
 *
 * Calm daily summary: greeting, one tip of the day with a single primary action,
 * a weekly steps metric with a short takeaway, three habits and a nutrition hint.
 */
function WellnessHome() {
  const [favourite, setFavourite] = useState(false);

  return (
    <>
      <Sticky side="top" zIndex={20}>
        <StatusBar layout="compact" surface="opaque" />
      </Sticky>

      <Navbar
        surface="transparent"
        showStatusBar={false}
        spacingTop={2}
        spacingBottom={6}
        account={{ title: 'Доброе утро, Анна', letter: 'А' }}
      />

      <Section sidePadding="None" spacingBottom={8} gap="None">
        <PromoCard
          variant="editorial"
          badgeText="СОВЕТ ДНЯ"
          title="Мягкое утро"
          text={`Вы спали меньше обычного. Лёгкая растяжка разбудит тело без${NB}нагрузки и${NB}снимет напряжение в${NB}спине`}
          actionTitle="Начать 10-минутную растяжку"
          loading="eager"
        />
      </Section>

      <Section spacingBottom={8} gap="Small">
        <div className="flex flex-col gap-4 rounded-lg bg-surface-base-plate p-5">
          <div className="flex flex-col gap-1">
            <span className="font-sans text-caption font-medium text-text-base-tertiary">Шаги за неделю</span>
            <span className="font-sans text-title-l font-bold text-text-base-primary">{`8${NB}240 в${NB}день`}</span>
            <span className="font-sans text-callout font-regular text-text-base-secondary">
              {`На 12${NB}% больше, чем на прошлой неделе — вы${NB}на верном пути`}
            </span>
          </div>
          <svg
            className="h-16 w-full text-text-base-primary"
            viewBox="0 0 300 64"
            preserveAspectRatio="none"
            role="img"
            aria-label="Шаги растут к концу недели"
          >
            <path
              d="M0 48 C 30 44, 45 52, 60 46 S 100 34, 120 38 S 160 30, 180 26 S 220 30, 240 20 S 280 10, 300 12"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="flex justify-between font-sans text-footnote font-regular text-text-base-tertiary">
            <span>Пн</span>
            <span>Вт</span>
            <span>Ср</span>
            <span>Чт</span>
            <span>Пт</span>
            <span>Сб</span>
            <span>Вс</span>
          </div>
        </div>
      </Section>

      <CellGroup title="Привычки дня" appearance="plate" spacingBottom={8}>
        <Cell
          title="Стакан воды после сна"
          subtitle="Выполнено в 07:40"
          actionType="switcher"
          defaultChecked
          hasDivider
        />
        <Cell
          title={`Прогулка 20${NB}мин`}
          subtitle={`Лучше всего — до${NB}обеда`}
          actionType="switcher"
          hasDivider
        />
        <Cell
          title={`Без телефона за${NB}час до${NB}сна`}
          subtitle={`Напомним в${NB}22:00`}
          actionType="switcher"
        />
      </CellGroup>

      <FeedPostCard
        variant="plate"
        contextLabel="Питание"
        title="Боул с ягодами и овсом"
        text={`Добавьте к${NB}завтраку белок и${NB}клетчатку — энергии хватит до${NB}обеда без${NB}перекусов`}
        metadata={['завтрак', `15${NB}мин`]}
        selected={favourite}
        onChange={setFavourite}
        spacingBottom={8}
      />

      <Sticky side="bottom" zIndex={10}>
        <TabBarApp
          activeIndex={0}
          hrefs={['./wellness_home', './wellness_workouts', './wellness_recipes', './wellness_sleep', './wellness_more']}
        />
      </Sticky>
    </>
  );
}

export { WellnessHome };
