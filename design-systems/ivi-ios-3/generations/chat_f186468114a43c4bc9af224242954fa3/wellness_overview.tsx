import { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Section } from '@ds/components/Section';
import { PromoCard } from '@ds/components/PromoCard';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { FeedPostCard } from '@ds/components/FeedPostCard';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { PosterShelf } from '@ds/components/PosterShelf';
import { SubscriptionPlanPicker } from '@ds/components/SubscriptionPlanPicker';
import { TabBarApp } from '@ds/components/TabBarApp';

const NB = '\u00A0';
const DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

type MetricChartCardProps = {
  title: string;
  value: string;
  takeaway: string;
  path: string;
  chartLabel: string;
};

/** Metric card with a big value, a takeaway, a line chart and weekday labels. */
function MetricChartCard(props: MetricChartCardProps) {
  return (
    <Section spacingBottom={8} gap="Small">
      <div className="flex flex-col gap-4 rounded-lg bg-surface-base-plate p-5">
        <div className="flex flex-col gap-1">
          <span className="font-sans text-caption font-medium text-text-base-tertiary">{props.title}</span>
          <span className="font-sans text-title-l font-bold text-text-base-primary">{props.value}</span>
          <span className="font-sans text-callout font-regular text-text-base-secondary">{props.takeaway}</span>
        </div>
        <svg
          className="h-16 w-full text-text-base-primary"
          viewBox="0 0 300 64"
          preserveAspectRatio="none"
          role="img"
          aria-label={props.chartLabel}
        >
          <path
            d={props.path}
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="flex justify-between font-sans text-footnote font-regular text-text-base-tertiary">
          {DAYS.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
      </div>
    </Section>
  );
}

/**
 * ## Page: Сводка
 *
 * Все данные пяти экранов wellness на одной ленте: Главная, Тренировки, Рецепты, Сон и Ещё.
 * Каждый раздел открывается заголовком BlockHeader, порядок повторяет вкладки таб-бара.
 */
function WellnessOverviewScreen() {
  const [water, setWater] = useState(true);
  const [walk, setWalk] = useState(false);
  const [noPhone, setNoPhone] = useState(false);
  const [bowlSaved, setBowlSaved] = useState(false);
  const [workoutCategory, setWorkoutCategory] = useState(0);
  const [recipeCategory, setRecipeCategory] = useState(0);
  const [oatsSaved, setOatsSaved] = useState(false);
  const [salmonSaved, setSalmonSaved] = useState(true);
  const [noScreens, setNoScreens] = useState(true);
  const [breathing, setBreathing] = useState(false);

  return (
    <>
      <Sticky side="top" zIndex={20}>
        <StatusBar layout="compact" surface="opaque" />
        <Navbar size="large" title="Сводка" showTitle showBackButton={false} surface="opaque" />
      </Sticky>

      <Navbar
        surface="transparent"
        showStatusBar={false}
        spacingTop={2}
        spacingBottom={4}
        account={{ title: 'Доброе утро, Анна', letter: 'А' }}
      />

      <Section spacingTop={2} spacingBottom={4}>
        <BlockHeader header="Главная" size="section" />
      </Section>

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

      <MetricChartCard
        title="Шаги за неделю"
        value={`8${NB}240 в${NB}день`}
        takeaway={`На 12${NB}% больше, чем на прошлой неделе — вы${NB}на верном пути`}
        path="M0 48 C 30 44, 45 52, 60 46 S 100 34, 120 38 S 160 30, 180 26 S 220 30, 240 20 S 280 10, 300 12"
        chartLabel="Шаги растут к концу недели"
      />

      <CellGroup title="Привычки дня" appearance="plate" spacingBottom={8}>
        <Cell
          title="Стакан воды после сна"
          subtitle={`Выполнено в${NB}07:40`}
          actionType="switcher"
          checked={water}
          onCheckedChange={setWater}
          hasDivider
        />
        <Cell
          title={`Прогулка 20${NB}мин`}
          subtitle={`Лучше всего — до${NB}обеда`}
          actionType="switcher"
          checked={walk}
          onCheckedChange={setWalk}
          hasDivider
        />
        <Cell
          title={`Без телефона за${NB}час до${NB}сна`}
          subtitle={`Напомним в${NB}22:00`}
          actionType="switcher"
          checked={noPhone}
          onCheckedChange={setNoPhone}
        />
      </CellGroup>

      <FeedPostCard
        variant="plate"
        contextLabel="Питание"
        title="Боул с ягодами и овсом"
        text={`Добавьте к${NB}завтраку белок и${NB}клетчатку — энергии хватит до${NB}обеда без${NB}перекусов`}
        metadata={['завтрак', `15${NB}мин`]}
        selected={bowlSaved}
        onChange={setBowlSaved}
        spacingBottom={10}
      />

      <Section spacingBottom={4}>
        <BlockHeader header="Тренировки" size="section" />
      </Section>

      <CategoryTabs
        variant="default"
        spacingBottom={6}
        items={['Все', 'Йога', 'Мобильность', 'Кардио', 'Силовые', 'Медитация'].map((label, index) => ({
          label,
          status: index === workoutCategory ? 'selected' : 'idle',
          showIcon: false,
        }))}
        onItemClick={setWorkoutCategory}
      />

      <Section sidePadding="None" spacingBottom={8} gap="None">
        <PromoCard
          variant="editorial"
          title="Мягкая йога для утра"
          imageSrc=""
          badgeText={`20${NB}мин · Лёгкий`}
          text={`Спокойный поток, который разбудит тело и${NB}настроит на${NB}ровный день`}
          actionTitle="Начать"
        />
      </Section>

      <PosterShelf
        variant="audio"
        header="Короткие тренировки"
        spacingBottom={10}
        posters={[
          { imageSrc: '', title: 'Мобильность суставов', duration: `7${NB}мин` },
          { imageSrc: '', title: 'Бодрая прогулка', duration: `15${NB}мин` },
          { imageSrc: '', title: 'Пилатес для спины', duration: `10${NB}мин` },
          { imageSrc: '', title: 'Дыхание и тишина', duration: `5${NB}мин` },
        ]}
      />

      <Section spacingBottom={4}>
        <BlockHeader header="Рецепты" size="section" />
      </Section>

      <CategoryTabs
        variant="default"
        spacingBottom={6}
        items={['Завтрак', 'Обед', 'Ужин', 'Перекусы', 'Вегетарианское'].map((label, index) => ({
          label,
          status: index === recipeCategory ? 'selected' : 'idle',
          showIcon: false,
        }))}
        onItemClick={setRecipeCategory}
      />

      <Section sidePadding="None" spacingBottom={8} gap="None">
        <PromoCard
          variant="editorial"
          badgeText="Рецепт дня"
          title="Боул с киноа и авокадо"
          text={`Киноа, печёная тыква, авокадо и${NB}шпинат с${NB}лимонной заправкой. 20${NB}мин · 480${NB}ккал`}
          actionTitle="Готовить"
          imageSrc="/api/v0/assets/by-global-id/gid_asset_ff4fb54eb9794889b6f902d74bbc7e77/versions/gid_asset_version_8623fad1757545c3a9ea497d5c476030/content"
        />
      </Section>

      <FeedPostCard
        title="Овсянка с ягодами"
        text={`Овсяные хлопья на${NB}миндальном молоке с${NB}черникой, малиной и${NB}ложкой мёда`}
        imageSrc="/api/v0/assets/by-global-id/gid_asset_968aa258407d4416815ad932572f29a5/versions/gid_asset_version_b90a0fd9e9f649d5abd25d216ddc366a/content"
        metadata={[`15${NB}мин`, `420${NB}ккал`]}
        metric={{ kind: 'editorial', text: 'просто и быстро' }}
        selected={oatsSaved}
        onChange={setOatsSaved}
      />

      <PosterShelf
        header="Мы рекомендуем"
        spacingTop={4}
        spacingBottom={8}
        posters={[
          {
            title: 'Драники с грибами',
            subtitle: `35${NB}мин · 460${NB}ккал`,
            alt: 'Картофельные драники с шампиньонами и сметанным соусом',
            imageSrc:
              '/api/v0/assets/by-global-id/gid_asset_e7a23d0127c04e2aac8350c46b9397c8/versions/gid_asset_version_7f94a07cf25643cc8b583baf7bfb9606/content',
          },
          {
            title: 'Салат с инжиром и бри',
            subtitle: `10${NB}мин · 320${NB}ккал`,
            alt: 'Салат с инжиром, персиком, сыром бри и грецкими орехами',
            imageSrc:
              '/api/v0/assets/by-global-id/gid_asset_9f431316ca024d4f8ca6745e565e7a9f/versions/gid_asset_version_776c979c376b43afb3406ccce35aa13f/content',
          },
          {
            title: 'Яйца Бенедикт со шпинатом',
            subtitle: `20${NB}мин · 510${NB}ккал`,
            alt: 'Яйца пашот со шпинатом и грибами на цельнозерновом тосте',
            imageSrc:
              '/api/v0/assets/by-global-id/gid_asset_5d6189e627824b00bb1c0ef4a153e2ac/versions/gid_asset_version_afcdbe251eca4416b8e8747ddb9e8135/content',
          },
        ]}
      />

      <FeedPostCard
        title="Запечённый лосось с овощами"
        text={`Лосось с${NB}брокколи, цукини и${NB}черри, запечённые с${NB}оливковым маслом и${NB}травами`}
        imageSrc="/api/v0/assets/by-global-id/gid_asset_05adb11771b64b91bc8b0c1ab0b47052/versions/gid_asset_version_a5ff60a7d11141a790fdec5ef5435f7f/content"
        metadata={[`30${NB}мин`, `540${NB}ккал`]}
        metric={{ kind: 'editorial', text: 'много белка' }}
        selected={salmonSaved}
        onChange={setSalmonSaved}
        spacingBottom={10}
      />

      <Section spacingBottom={4}>
        <BlockHeader header="Сон" size="section" />
      </Section>

      <MetricChartCard
        title="В среднем за ночь"
        value={`7${NB}ч 20${NB}мин`}
        takeaway={`Стабильный сон всю неделю — в${NB}выходные чуть дольше`}
        path="M0 30 C 30 34, 45 26, 60 32 S 100 40, 120 34 S 160 28, 180 30 S 220 24, 240 18 S 280 14, 300 16"
        chartLabel="Продолжительность сна по дням недели"
      />

      <Section spacingBottom={8} gap="Medium">
        <PromoCard
          variant="editorial"
          density="feed"
          title="Совет на вечер"
          text={`Лягте на${NB}15${NB}минут раньше и${NB}дайте себе тихий вечер без${NB}спешки.`}
          actionTitle="Включить звуки для сна"
        />
      </Section>

      <CellGroup title="Вечерние ритуалы" spacingBottom={10}>
        <Cell
          size="medium"
          style="primary"
          title={`Без экранов за${NB}час до${NB}сна`}
          subtitle={`с${NB}22:00`}
          actionType="switcher"
          checked={noScreens}
          onCheckedChange={setNoScreens}
        />
        <Cell
          size="medium"
          style="primary"
          title="Дыхание 4-7-8"
          subtitle={`5${NB}мин`}
          actionType="switcher"
          checked={breathing}
          onCheckedChange={setBreathing}
        />
        <Cell
          size="medium"
          style="primary"
          title={`Тёплый душ и${NB}чай`}
          subtitle={`15${NB}мин`}
          actionType="shevron"
        />
      </CellGroup>

      <Section spacingBottom={4}>
        <BlockHeader header="Ещё" size="section" />
      </Section>

      <Section spacingBottom={6} gap="Medium">
        <PromoCard
          variant="editorial"
          density="feed"
          badgeText="Premium"
          title="Больше заботы о себе"
          text={`Персональные планы питания · Программы тренировок под${NB}ваши цели · Аналитика сна с${NB}советами на${NB}каждый день`}
        />
      </Section>

      <SubscriptionPlanPicker
        defaultValue="year"
        plans={[
          {
            id: 'month',
            price: `499${NB}₽`,
            meta: `в${NB}месяц`,
            subtitle: `Месяц — 499${NB}₽`,
            style: 'success',
            actionText: 'Продолжить',
          },
          {
            id: 'year',
            price: `3${NB}990${NB}₽`,
            meta: `в${NB}год`,
            subtitle: `Год — 3${NB}990${NB}₽\nоколо 333${NB}₽ в${NB}месяц`,
            style: 'sale',
            hasInfoBadge: false,
            actionText: 'Продолжить',
          },
        ]}
      />

      <CellGroup title="Настройки" appearance="plate" spacingTop={8} spacingBottom={8}>
        <Cell title="Профиль" actionType="shevron" hasDivider />
        <Cell title="Мои цели" actionType="shevron" hasDivider />
        <Cell title="Уведомления" actionType="shevron" hasDivider />
        <Cell title="Apple Здоровье" subtitle="Подключено" actionType="shevron" />
      </CellGroup>

      <Sticky side="bottom" zIndex={10}>
        <TabBarApp
          activeIndex={0}
          hrefs={['./wellness_home', './wellness_workouts', './wellness_recipes', './wellness_sleep', './wellness_more']}
        />
      </Sticky>
    </>
  );
}

export { WellnessOverviewScreen };
