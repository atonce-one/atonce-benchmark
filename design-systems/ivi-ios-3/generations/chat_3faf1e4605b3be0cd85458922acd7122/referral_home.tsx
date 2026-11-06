import React, { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { SubscriptionPromoCard } from '@ds/components/SubscriptionPromoCard';
import { FeedPostCard } from '@ds/components/FeedPostCard';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Home — referral entry point
 *
 * The familiar home feed with one referral promo card right after the category chips.
 * The card's single button leads to the referral programme landing.
 */
function ReferralHomeScreen() {
  const [category, setCategory] = useState(0);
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
      items={[
        { label: 'All', status: category === 0 ? 'selected' : 'idle', showIcon: false },
        { label: 'Series', status: category === 1 ? 'selected' : 'idle', showIcon: false },
        { label: 'Movies', status: category === 2 ? 'selected' : 'idle', showIcon: false },
        { label: 'Kids', status: category === 3 ? 'selected' : 'idle', showIcon: false },
      ]}
      onItemClick={setCategory}
    />

    <Section spacingBottom={10} gap="None" className="[&_*]:!whitespace-normal [&_*]:![text-overflow:clip] [&_*]:![-webkit-line-clamp:unset]">
      <SubscriptionPromoCard
        loading="eager"
        mediaType="posters"
        posters={[
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_6615f8d817344691b4eb1be6a4a6604e/content', alt: 'Zolotoe dno' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_192a4ad4ad004ab28cf06d9f0fed6580/content', alt: 'Ronin' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_cd412f3d6c6c4c39beaa46bc7d0adc5a/content', alt: 'Po-bratski' },
        ]}
        brand="ivi"
        title="Invite friends and get free subscription days"
        subtitle={'+14\u00a0days for each friend who subscribes'}
        hasButton
        buttonText="Invite friends"
        onClick={goToReferral}
        onButtonClick={goToReferral}
      />
    </Section>

    <FeedPostCard
      title="Two Hills"
      imageSrc="/api/v0/assets/by-global-id/gid_asset_58a674b698ff4911bc8afcffb65f0957/content"
      age="18+"
      text="After a biological war wiped out almost all men, women built a new world of harmony"
      metric={{ kind: 'viewers', text: '35K watching now' }}
      metadata={['sci-fi', '3\u00a0seasons']}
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
