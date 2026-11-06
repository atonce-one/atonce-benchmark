import { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { FeedPostCard } from '@ds/components/FeedPostCard';
import { PosterShelf } from '@ds/components/PosterShelf';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Onboarding feed
 *
 * The first personalised home feed after taste onboarding. Every row traces back to the picks.
 */
function OnboardingFeedScreen() {
  const [category, setCategory] = useState(0);
  const assets = {
    twoHills: '/api/v0/assets/by-global-id/gid_asset_58a674b698ff4911bc8afcffb65f0957/content',
    whiteDew: '/api/v0/assets/by-global-id/gid_asset_7ca678ef07334a4e94c38cdff350abd7/content',
    dune: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content',
    matrix: '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content',
    oppenheimer: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
    everything: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content',
    poorThings: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content',
    lastOfUs: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content',
    parasite: '/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content',
    penguin: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content',
    squidGame: '/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content',
    breakingBad: '/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content',
    shogun: '/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content',
    wednesday: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content',
  };

  return <>
    <Sticky side="top" zIndex={20}>
      <StatusBar layout="compact" surface="transparent" />
    </Sticky>

    <CategoryTabs
      variant="feed"
      spacingTop={4}
      spacingBottom={6}
      items={['For you', 'Series', 'Movies', 'Sci-fi', 'Thrillers', 'Drama'].map((label, index) => ({
        label,
        status: index === category ? 'selected' : 'idle',
        showIcon: false,
      }))}
      onItemClick={setCategory}
    />

    <FeedPostCard
      title="Two Hills"
      imageSrc={assets.twoHills}
      loading="eager"
      age="18+"
      contextLabel="Picked for you"
      text="After a biological war wiped out almost all men, women built a new world of harmony. Until one stranger arrives"
      metric={{ kind: 'feature', icon: 'magnet', text: '94% match • hooks you fast' }}
      metadata={['sci-fi', '3 seasons']}
    />

    <PosterShelf
      header="Because you picked Interstellar"
      spacingBottom={10}
      posters={[
        { imageSrc: assets.dune, alt: 'Dune: Part Two' },
        { imageSrc: assets.matrix, alt: 'The Matrix' },
        { imageSrc: assets.oppenheimer, alt: 'Oppenheimer' },
        { imageSrc: assets.everything, alt: 'Everything Everywhere All at Once' },
        { imageSrc: assets.poorThings, alt: 'Poor Things' },
        { imageSrc: assets.lastOfUs, alt: 'The Last of Us' },
      ]}
    />

    <FeedPostCard
      variant="plate"
      title="White Dew"
      imageSrc={assets.whiteDew}
      contextLabel="Because you picked Drama"
      text="A doctor dad, a cop son and a mum from the housing office set their neighbourhood straight"
    />

    <PosterShelf
      header="Because you like Thrillers"
      spacingBottom={10}
      posters={[
        { imageSrc: assets.parasite, alt: 'Parasite' },
        { imageSrc: assets.penguin, alt: 'The Penguin' },
        { imageSrc: assets.squidGame, alt: 'Squid Game' },
        { imageSrc: assets.breakingBad, alt: 'Breaking Bad' },
        { imageSrc: assets.shogun, alt: 'Shogun' },
        { imageSrc: assets.wednesday, alt: 'Wednesday' },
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

export { OnboardingFeedScreen };
