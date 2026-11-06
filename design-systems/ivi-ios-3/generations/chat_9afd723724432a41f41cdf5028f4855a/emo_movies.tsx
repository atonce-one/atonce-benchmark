import { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Section } from '@ds/components/Section';
import { PromoCard } from '@ds/components/PromoCard';
import { PosterShelf } from '@ds/components/PosterShelf';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Emo movies
 *
 * Catalog collection about emo culture: back navbar, genre chips, one editorial
 * banner on a dusty-pink plate and two poster shelves. Pink is an accent on the
 * dark theme, passed through runtime colour props only.
 */
function EmoMoviesScreen() {
  const [category, setCategory] = useState(0);
  const assets = {
    barbie: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content',
    wednesday: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content',
    poorThings: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content',
    everything: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content',
    matrixAnniversary: '/api/v0/assets/by-global-id/gid_asset_7f8d882c51b142e98e2e381a79429cb4/content',
    lastOfUs: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content',
    squidGame: '/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content',
    whiteLotus: '/api/v0/assets/by-global-id/gid_asset_af82ae4a5abd47f4a81d010182a6d66b/content',
    parasite: '/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content',
    posterSample: '/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content',
  };

  return <>
    <Sticky side="top" zIndex={20}>
      <Navbar
        showStatusBar
        showBackButton
        showTitle
        title="Эмо-кино"
        onBackClick={() => window.history.back()}
      />
    </Sticky>

    <CategoryTabs
      spacingTop={2}
      spacingBottom={6}
      items={['Всё', 'Фильмы', 'Сериалы', 'Драмы', 'Музыкальные'].map((label, index) => ({
        label,
        status: index === category ? 'selected' : 'idle',
        showIcon: false,
      }))}
      onItemClick={setCategory}
    />

    <Section sidePadding="None" spacingBottom={10} gap="None" backgroundColor="#3A1230">
      <PromoCard
        variant="editorial"
        title="Эмо навсегда"
        imageSrc={assets.barbie}
        loading="eager"
        badgeText="ПОДБОРКА РЕДАКЦИИ"
        textColor="#FF9ACB"
        text="Чёлки, розовые кеды и песни о несчастной любви: кино о тех, кто чувствует слишком сильно"
      />
    </Section>

    <PosterShelf
      variant="default"
      header="Фильмы про эмо"
      spacingBottom={10}
      posters={[
        { imageSrc: assets.wednesday, alt: 'Уэнсдэй' },
        { imageSrc: assets.barbie, alt: 'Барби' },
        { imageSrc: assets.poorThings, alt: 'Бедные-несчастные' },
        { imageSrc: assets.everything, alt: 'Всё везде и сразу' },
        { imageSrc: assets.matrixAnniversary, alt: 'Матрица' },
      ]}
    />

    <PosterShelf
      variant="default"
      header="Драмы о взрослении"
      spacingBottom={10}
      posters={[
        { imageSrc: assets.lastOfUs, alt: 'Одни из нас' },
        { imageSrc: assets.posterSample, alt: 'Основатель' },
        { imageSrc: assets.whiteLotus, alt: 'Белый лотос' },
        { imageSrc: assets.squidGame, alt: 'Игра в кальмара' },
        { imageSrc: assets.parasite, alt: 'Паразиты' },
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

export { EmoMoviesScreen };
