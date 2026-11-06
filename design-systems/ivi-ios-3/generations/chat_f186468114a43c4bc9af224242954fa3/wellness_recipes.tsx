import { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Section } from '@ds/components/Section';
import { PromoCard } from '@ds/components/PromoCard';
import { FeedPostCard } from '@ds/components/FeedPostCard';
import { PosterShelf } from '@ds/components/PosterShelf';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Рецепты
 *
 * Wellness recipes: meal chips, one recipe of the day, recipe cards with time and calories
 * and a horizontally scrolling «Мы рекомендуем» shelf between the oats and salmon cards.
 */
function WellnessRecipesScreen() {
  const [category, setCategory] = useState(0);
  const [oatsSaved, setOatsSaved] = useState(false);
  const [salmonSaved, setSalmonSaved] = useState(true);

  return (
    <>
      <Sticky side="top" zIndex={20}>
        <StatusBar layout="compact" surface="opaque" />
        <Navbar size="large" title="Рецепты" showTitle showBackButton={false} surface="opaque" />
      </Sticky>

      <CategoryTabs
        variant="default"
        spacingTop={2}
        spacingBottom={6}
        items={['Завтрак', 'Обед', 'Ужин', 'Перекусы', 'Вегетарианское'].map((label, index) => ({
          label,
          status: index === category ? 'selected' : 'idle',
          showIcon: false,
        }))}
        onItemClick={setCategory}
      />

      <Section sidePadding="None" spacingBottom={10} gap="None">
        <PromoCard
          variant="editorial"
          badgeText="Рецепт дня"
          title="Боул с киноа и авокадо"
          text="Киноа, печёная тыква, авокадо и шпинат с лимонной заправкой. 20 мин · 480 ккал"
          actionTitle="Готовить"
          imageSrc="/api/v0/assets/by-global-id/gid_asset_ff4fb54eb9794889b6f902d74bbc7e77/versions/gid_asset_version_8623fad1757545c3a9ea497d5c476030/content"
          loading="eager"
        />
      </Section>

      <FeedPostCard
        title="Овсянка с ягодами"
        text="Овсяные хлопья на миндальном молоке с черникой, малиной и ложкой мёда"
        imageSrc="/api/v0/assets/by-global-id/gid_asset_968aa258407d4416815ad932572f29a5/versions/gid_asset_version_b90a0fd9e9f649d5abd25d216ddc366a/content"
        metadata={['15 мин', '420 ккал']}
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
            subtitle: '35 мин · 460 ккал',
            alt: 'Картофельные драники с шампиньонами и сметанным соусом',
            imageSrc:
              '/api/v0/assets/by-global-id/gid_asset_e7a23d0127c04e2aac8350c46b9397c8/versions/gid_asset_version_7f94a07cf25643cc8b583baf7bfb9606/content',
          },
          {
            title: 'Салат с инжиром и бри',
            subtitle: '10 мин · 320 ккал',
            alt: 'Салат с инжиром, персиком, сыром бри и грецкими орехами',
            imageSrc:
              '/api/v0/assets/by-global-id/gid_asset_9f431316ca024d4f8ca6745e565e7a9f/versions/gid_asset_version_776c979c376b43afb3406ccce35aa13f/content',
          },
          {
            title: 'Яйца Бенедикт со шпинатом',
            subtitle: '20 мин · 510 ккал',
            alt: 'Яйца пашот со шпинатом и грибами на цельнозерновом тосте',
            imageSrc:
              '/api/v0/assets/by-global-id/gid_asset_5d6189e627824b00bb1c0ef4a153e2ac/versions/gid_asset_version_afcdbe251eca4416b8e8747ddb9e8135/content',
          },
        ]}
      />

      <FeedPostCard
        title="Запечённый лосось с овощами"
        text="Лосось с брокколи, цукини и черри, запечённые с оливковым маслом и травами"
        imageSrc="/api/v0/assets/by-global-id/gid_asset_05adb11771b64b91bc8b0c1ab0b47052/versions/gid_asset_version_a5ff60a7d11141a790fdec5ef5435f7f/content"
        metadata={['30 мин', '540 ккал']}
        metric={{ kind: 'editorial', text: 'много белка' }}
        selected={salmonSaved}
        onChange={setSalmonSaved}
      />

      <Sticky side="bottom" zIndex={10}>
        <TabBarApp
          activeIndex={2}
          hrefs={['./wellness_home', './wellness_workouts', './wellness_recipes', './wellness_sleep', './wellness_more']}
        />
      </Sticky>
    </>
  );
}

export { WellnessRecipesScreen };
