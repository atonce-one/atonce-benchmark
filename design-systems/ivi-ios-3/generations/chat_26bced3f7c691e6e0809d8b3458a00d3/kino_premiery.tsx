import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Section } from '@ds/components/Section';
import { PromoCard } from '@ds/components/PromoCard';
import { TabBarApp } from '@ds/components/TabBarApp';

function KinoPremiery() {
  const [genre, setGenre] = useState(0);
  const genres = ['Все', 'Комедии', 'Фэнтези', 'Драмы'];

  return <>
    <Sticky side="top" zIndex={20}>
      <Navbar
        showStatusBar
        showBackButton
        showTitle
        title="Премьеры месяца"
        surface="opaque"
        onBackClick={() => window.history.back()}
      />
    </Sticky>

    <CategoryTabs
      variant="feed"
      spacingTop={4}
      spacingBottom={6}
      items={genres.map((label, index) => ({
        label,
        status: index === genre ? 'selected' : 'idle',
        showIcon: false,
      }))}
      onItemClick={setGenre}
    />

    <PosterShelf
      header="Уже в кино"
      spacingBottom={10}
      posters={[
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_cd412f3d6c6c4c39beaa46bc7d0adc5a/content', alt: 'Холоп 2' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content', alt: 'Летучий корабль' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_4b22f27f54964f00bbb1f2badc3073dd/content', alt: 'Финист. Первый богатырь' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_5f69e4166aa44fef9591737f6e0b25fb/content', alt: 'Мастер и Маргарита' },
      ]}
    />

    <Section sidePadding="None" spacingBottom={10} gap="None">
      <PromoCard
        variant="editorial"
        title={'Иви за полцены\u00A0с картой Finom'}
        imageSrc="/api/v0/assets/by-global-id/gid_asset_a6884b0f721b43b19404bb6dc50aa86f/content"
        badgeText="РЕКЛАМА · FINOM"
        text="Оплатите подписку Иви картой Finom и сэкономьте половину"
        actionTitle="Подробнее"
        href="./finom_ivi_offer"
      />
    </Section>

    <PosterShelf
      header="Скоро в кино"
      spacingBottom={10}
      posters={[
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_0b0d71f8cae84cbcba1abb36737877cc/content', alt: 'Чебурашка 2' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_9f4a5b0a9ddb447083f25769b682b057/content', alt: 'Волшебник Изумрудного города. Дорога из жёлтого кирпича' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_d1a52714d62a46e99777a5fc83f89707/content', alt: 'Иван Царевич и Серый Волк 6' },
      ]}
    />

    <Sticky side="bottom" zIndex={10}>
      <TabBarApp activeIndex={0} />
    </Sticky>
  </>;
}

export { KinoPremiery };
