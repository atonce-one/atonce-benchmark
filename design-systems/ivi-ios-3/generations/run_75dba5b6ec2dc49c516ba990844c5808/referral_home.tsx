import { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { SubscriptionPromoCard } from '@ds/components/SubscriptionPromoCard';
import { ContinueWatching } from '@ds/components/ContinueWatching';
import { FeedPostCard } from '@ds/components/FeedPostCard';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Home with referral entry
 *
 * Home feed with one referral promo card directly under the category chips.
 * Tapping the card or its button opens ./referral_landing.
 */
function ReferralHomeScreen() {
  const [category, setCategory] = useState(0);
  const [favorite, setFavorite] = useState(false);

  const goToReferral = () => window.location.assign('./referral_landing');

  return <>
    <Sticky side="top" zIndex={20}>
      <StatusBar layout="compact" surface="transparent" />
    </Sticky>

    <CategoryTabs
      variant="feed"
      imageSrc="/api/v0/assets/by-global-id/gid_asset_5442b010ffc047c59bcb931368cc3960/content"
      spacingTop={4}
      spacingBottom={6}
      items={['All', 'Series', 'Movies', 'Mini dramas', 'Romance'].map((label, index) => ({
        label,
        status: index === category ? 'selected' : 'idle',
        showIcon: false,
      }))}
      onItemClick={setCategory}
    />

    <Section spacingBottom={10} gap="None">
      <SubscriptionPromoCard
        loading="eager"
        mediaType="image"
        imageSrc="/api/v0/assets/by-global-id/gid_asset_17faf231854f4d79a0400c6aed838e3a/content"
        imageAlt="Collage of movies and series on ivi"
        brand="ivi"
        title="Invite friends and get free subscription days"
        subtitle="+14 days for every friend who subscribes. Your friend gets a trial bonus too."
        hasButton
        buttonText="Invite friends"
        buttonSize={32}
        onClick={goToReferral}
        onButtonClick={goToReferral}
      />
    </Section>

    <ContinueWatching
      variant="feed"
      header="Continue watching"
      spacingBottom={10}
      items={[
        { posterUrl: '/api/v0/assets/by-global-id/gid_asset_5442b010ffc047c59bcb931368cc3960/content', title: 'Leyla', subtitle: 'Season 1, Episode 11', newLabel: 'New', progress: 28 },
        { posterUrl: '/api/v0/assets/by-global-id/gid_asset_6c16a0650c9248108c9cff9d207f3bdc/content', title: 'The Intouchables', subtitle: '2011, Movies', newLabel: 'New', progress: 28 },
      ]}
    />

    <FeedPostCard
      title="Two Hills"
      imageSrc="/api/v0/assets/by-global-id/gid_asset_58a674b698ff4911bc8afcffb65f0957/content"
      age="18+"
      selected={favorite}
      onChange={setFavorite}
      text="After a biological war wiped out almost all men, women built a new world full of harmony"
      metric={{ kind: 'viewers', text: '35K watching now' }}
      metadata={['sci-fi', '3 seasons']}
    />

    <Sticky side="bottom" zIndex={10}>
      <TabBarApp
        activeIndex={0}
        hrefs={['./referral_home', './search', undefined, './my', './profile_new']}
      />
    </Sticky>
  </>;
}

export { ReferralHomeScreen };
