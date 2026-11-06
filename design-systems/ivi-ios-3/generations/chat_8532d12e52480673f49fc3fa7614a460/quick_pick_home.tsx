import React, { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { ContinueWatching } from '@ds/components/ContinueWatching';
import { PromoCard } from '@ds/components/PromoCard';
import { PosterShelf } from '@ds/components/PosterShelf';
import { TabBarApp } from '@ds/components/TabBarApp';

export default function QuickPickHome() {
  const [category, setCategory] = useState(0);
  const assets = {
    leyla: '/api/v0/assets/by-global-id/gid_asset_5442b010ffc047c59bcb931368cc3960/content',
    intouchables: '/api/v0/assets/by-global-id/gid_asset_6c16a0650c9248108c9cff9d207f3bdc/content',
    moodArt: '/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content',
    matrix: '/api/v0/assets/by-global-id/gid_asset_7f8d882c51b142e98e2e381a79429cb4/content',
    fallout: '/api/v0/assets/by-global-id/gid_asset_c9b1c0f6167e42fea51c37e119ea2d94/content',
    wolf: '/api/v0/assets/by-global-id/gid_asset_e0abbfbb90db4533b0fb53dcfec154ad/content',
    squidGame: '/api/v0/assets/by-global-id/gid_asset_28c55a0204454775aa484a7ed30d4d08/content',
    barbie: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content',
    breakingBad: '/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content',
  };

  return <>
    <Sticky side="top" zIndex={20}>
      <StatusBar layout="compact" surface="transparent" />
    </Sticky>

    <CategoryTabs
      variant="feed"
      imageSrc={assets.leyla}
      spacingTop={4}
      spacingBottom={6}
      items={['All', 'Series', 'Movies', 'Mini-dramas', 'Romance'].map((label, index) => ({
        label,
        status: index === category ? 'selected' : 'idle',
        showIcon: false,
      }))}
      onItemClick={setCategory}
    />

    <ContinueWatching
      variant="feed"
      header="Continue watching"
      spacingBottom={10}
      items={[
        { posterUrl: assets.leyla, title: 'Leyla', subtitle: 'Season 1, Episode 11', newLabel: 'New', progress: 42 },
        { posterUrl: assets.intouchables, title: 'The Intouchables', subtitle: '2011, Movie', progress: 58 },
      ]}
    />

    <Section sidePadding="None" spacingBottom={10} gap="None">
      <PromoCard
        title="Can't decide? Pick by mood"
        imageSrc={assets.moodArt}
        loading="eager"
        badgeText="WHAT TO WATCH TONIGHT"
        text="Answer two quick questions and get a pick for tonight"
        actionTitle="Pick by mood"
        href="./quick_pick_mood"
      />
    </Section>

    <PosterShelf
      header="Popular tonight"
      spacingBottom={10}
      posters={[
        { imageSrc: assets.breakingBad, alt: 'Breaking Bad' },
        { imageSrc: assets.fallout, alt: 'Fallout' },
        { imageSrc: assets.squidGame, alt: 'Squid Game' },
        { imageSrc: assets.barbie, alt: 'Barbie' },
        { imageSrc: assets.matrix, alt: 'The Matrix' },
        { imageSrc: assets.wolf, alt: 'The Wolf of Wall Street' },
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

export { QuickPickHome };
