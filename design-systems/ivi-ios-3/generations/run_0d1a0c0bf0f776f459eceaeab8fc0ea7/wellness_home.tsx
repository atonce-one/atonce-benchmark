import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { PromoCard } from '@ds/components/PromoCard';
import { Widget } from '@ds/components/Widget';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { FeedPostCard } from '@ds/components/FeedPostCard';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Wellness home
 *
 * Сводка дня: приветствие, один совет с основной кнопкой, вывод по шагам,
 * три привычки дня и подсказка по питанию. Хром закреплён через Sticky.
 */
function WellnessHomeScreen() {
  return (
    <>
      <Sticky side="top" zIndex={20}>
        <StatusBar layout="compact" surface="transparent" />
      </Sticky>

      <Navbar
        surface="transparent"
        showStatusBar={false}
        showBackButton={false}
        showTitle
        titleSize="pageLarge"
        title="Доброе утро, Анна"
        account={{ title: 'Анна', letter: 'А' }}
        spacingBottom={6}
      />

      <Section sidePadding="None" spacingBottom={8} gap="None">
        <PromoCard
          variant="editorial"
          badgeText="Совет дня"
          title="Мягкий старт"
          text="Вы спали 6 ч 40 мин — чуть меньше обычного. Лёгкая растяжка разбудит тело без лишней нагрузки"
          actionTitle="Начать 10-минутную растяжку"
          href="./wellness_workouts"
        />
      </Section>

      <Widget
        title="7 800 шагов в среднем за неделю"
        subtitle="На 12 % больше, чем неделей ранее. Короткая прогулка после обеда поможет удержать темп"
      />

      <CellGroup title="Привычки дня" appearance="plate" spacingTop={8} spacingBottom={8}>
        <Cell
          title="Стакан воды после пробуждения"
          subtitle="Уже 5 дней подряд"
          actionType="switcher"
          defaultChecked
          hasDivider
        />
        <Cell
          title="Прогулка 20 мин"
          subtitle="Лучше всего до 19:00"
          actionType="switcher"
          hasDivider
        />
        <Cell
          title="Без экрана за час до сна"
          subtitle="Отбой в 23:00"
          actionType="switcher"
        />
      </CellGroup>

      <FeedPostCard
        variant="plate"
        title="Боул с лососем и зеленью"
        imageSrc="/api/v0/assets/by-global-id/gid_asset_49f0c0bb51fe44a1b9926c402f99deff/content"
        contextLabel="Подсказка по питанию"
        text="После растяжки добавьте белок и клетчатку — так энергии хватит до обеда"
        metadata={['завтрак', '15 мин']}
        spacingBottom={8}
      />

      <Sticky side="bottom" zIndex={10}>
        <TabBarApp
          activeIndex={0}
          items={[
            { icon: 'home', label: 'Главная' },
            { icon: 'marathon', label: 'Тренировки' },
            { icon: 'catalog', label: 'Рецепты' },
            { icon: 'clock', label: 'Сон' },
            { icon: 'more', label: 'Ещё' },
          ]}
          hrefs={['./wellness_home', './wellness_workouts', './wellness_recipes', './wellness_sleep', './wellness_more']}
        />
      </Sticky>
    </>
  );
}

export { WellnessHomeScreen };
