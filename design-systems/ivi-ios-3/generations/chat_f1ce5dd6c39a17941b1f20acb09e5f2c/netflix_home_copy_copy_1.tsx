import { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { ContinueWatching } from '@ds/components/ContinueWatching';
import { PromoCard } from '@ds/components/PromoCard';
import { PosterShelf } from '@ds/components/PosterShelf';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Netflix-style home
 *
 * Главная по схеме Netflix: категории, крупный промо-баннер, «Продолжить просмотр»,
 * ТОП-10 и тематические полки. Только компоненты и ассеты ivi.
 */
function NetflixHomeScreen() {
  const [category, setCategory] = useState(0);

  return <>
    <Sticky side="top" zIndex={20}>
      <StatusBar layout="compact" surface="transparent" />
    </Sticky>

    <CategoryTabs
      variant="feed"
      imageSrc="/api/v0/assets/by-global-id/gid_asset_81cff04bda034b85822138e8ce920a30/content"
      spacingTop={4}
      spacingBottom={6}
      items={['Всё', 'Сериалы', 'Фильмы', 'Мультфильмы'].map((label, index) => ({
        label,
        status: index === category ? 'selected' : 'idle',
        showIcon: false,
      }))}
      onItemClick={setCategory}
    />

    <Section sidePadding="None" spacingBottom={10} gap="None">
      <PromoCard
        title="Хирург"
        imageSrc="/api/v0/assets/by-global-id/gid_asset_81cff04bda034b85822138e8ce920a30/content"
        logoSrc="/api/v0/assets/by-global-id/gid_asset_98944f28cc4649f99baec4efffc38d0c/content"
        badgeText="СЕРИАЛ ИВИ"
        text="Как гений-хирург связан с чёрным рынком органов и убийством журналистки? Триллер с Сергеем Гилёвым"
        actionTitle="Смотреть"
      />
    </Section>

    <ContinueWatching
      variant="feed"
      header="Продолжить просмотр"
      spacingBottom={10}
      items={[
        { posterUrl: '/api/v0/assets/by-global-id/gid_asset_5442b010ffc047c59bcb931368cc3960/content', title: 'Лейла', subtitle: 'Сезон 1, серия 11', newLabel: 'New', progress: 28 },
        { posterUrl: '/api/v0/assets/by-global-id/gid_asset_023695bb42314ee097fb67c93988306a/content', title: 'Белые росы', subtitle: 'Сезон 1, серия 8', newLabel: 'New', progress: 64 },
        { posterUrl: '/api/v0/assets/by-global-id/gid_asset_6c16a0650c9248108c9cff9d207f3bdc/content', title: '1+1', subtitle: '2011, фильм', newLabel: 'New', progress: 45 },
      ]}
    />

    <PosterShelf
      variant="top10"
      header="ТОП-10 за сегодня"
      headerImageSrc="/api/v0/assets/by-global-id/gid_asset_5649acec19ff4cd7b170cf221051e70c/content"
      spacingBottom={10}
      posters={[
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_a999c68a1d6e480cb30b401324ee67cd/content', alt: 'Пророк. История Александра Пушкина', rankImageSrc: '/api/v0/assets/by-global-id/gid_asset_d1ef5ca1566b48eebcb12c29b46bd039/content' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_d811d01ab6da4d629ffcebb7ee9f6c58/content', alt: 'Мелочи жизни', rankImageSrc: '/api/v0/assets/by-global-id/gid_asset_0b7972052be447cd94d703305364d9c4/content' },
      ]}
    />

    <PosterShelf
      variant="default"
      header="Популярное сейчас"
      spacingBottom={10}
      posters={[
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content', alt: 'Уэнсдэй' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content', alt: 'Игра в кальмара' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content', alt: 'Во все тяжкие' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content', alt: 'Одни из нас' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content', alt: 'Сёгун' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content', alt: 'Наследники' },
      ]}
    />

    <Section sidePadding="None" spacingBottom={10} gap="None">
      <PromoCard
        variant="editorial"
        title="Николас Кейдж"
        imageSrc="/api/v0/assets/by-global-id/gid_asset_3a4218cdc83d4a65b7e3ca844c5e5e23/content"
        badgeText="ПОДБОРКА РЕДАКЦИИ"
        text="Обладатель «Оскара», семьянин, оружейный барон и лучший Джон Траволта кинематографа"
      />
    </Section>

    <PosterShelf
      variant="default"
      header="Новинки"
      spacingBottom={10}
      posters={[
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content', alt: 'Пингвин' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content', alt: 'Бедные-несчастные' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content', alt: 'Оппенгеймер' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content', alt: 'Барби' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content', alt: 'Всё везде и сразу' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content', alt: 'Паразиты' },
      ]}
    />

    <PosterShelf
      variant="default"
      header="Культовая классика"
      spacingBottom={10}
      posters={[
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content', alt: 'Матрица' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_a69130016f3440afba6bff7797ea8f37/content', alt: 'Волк с Уолл-стрит' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_7f8d882c51b142e98e2e381a79429cb4/content', alt: 'Матрица. Юбилейное издание' },
      ]}
    />

    <Sticky side="bottom" zIndex={10}>
      <TabBarApp
        activeIndex={0}
        hrefs={['./home', './search', undefined, './my', './profile_new']}
      />
    </Sticky>
  </>;
}

export { NetflixHomeScreen };
