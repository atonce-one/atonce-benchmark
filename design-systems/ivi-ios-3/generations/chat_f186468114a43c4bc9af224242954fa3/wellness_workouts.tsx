import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Section } from '@ds/components/Section';
import { PromoCard } from '@ds/components/PromoCard';
import { PosterShelf } from '@ds/components/PosterShelf';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Тренировки
 *
 * Wellness workouts: a large title, category chips, one recommended workout with
 * a single «Начать» button and one shelf of short workouts.
 * No matching photos exist in Asset Manager, so image sources are left empty.
 */
function WellnessWorkoutsScreen() {
  const [category, setCategory] = useState(0);
  const categories = ['Все', 'Йога', 'Мобильность', 'Кардио', 'Силовые', 'Медитация'];

  return <>
    <Sticky side="top" zIndex={20}>
      <Navbar
        showStatusBar
        size="large"
        titleSize="pageLarge"
        showBackButton={false}
        showTitle
        title="Тренировки"
        surface="opaque"
      />
    </Sticky>

    <CategoryTabs
      variant="default"
      spacingTop={2}
      spacingBottom={6}
      items={categories.map((label, index) => ({
        label,
        status: index === category ? 'selected' : 'idle',
        showIcon: false,
      }))}
      onItemClick={setCategory}
    />

    <Section sidePadding="None" spacingBottom={10} gap="None">
      <PromoCard
        variant="editorial"
        title="Мягкая йога для утра"
        imageSrc=""
        badgeText={'20\u00A0мин · Лёгкий'}
        text="Спокойный поток, который разбудит тело и настроит на ровный день"
        actionTitle="Начать"
        loading="eager"
      />
    </Section>

    <PosterShelf
      variant="audio"
      header="Короткие тренировки"
      spacingBottom={10}
      posters={[
        { imageSrc: '', title: 'Мобильность суставов', duration: '7\u00A0мин' },
        { imageSrc: '', title: 'Бодрая прогулка', duration: '15\u00A0мин' },
        { imageSrc: '', title: 'Пилатес для спины', duration: '10\u00A0мин' },
        { imageSrc: '', title: 'Дыхание и тишина', duration: '5\u00A0мин' },
      ]}
    />

    <Sticky side="bottom" zIndex={10}>
      <TabBarApp activeIndex={1} />
    </Sticky>
  </>;
}

export { WellnessWorkoutsScreen };
