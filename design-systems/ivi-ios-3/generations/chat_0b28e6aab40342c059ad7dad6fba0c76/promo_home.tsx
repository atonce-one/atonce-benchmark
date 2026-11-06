import React, { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { SubscriptionPromoCard } from '@ds/components/SubscriptionPromoCard';
import { PosterShelf } from '@ds/components/PosterShelf';
import { TabBarApp } from '@ds/components/TabBarApp';

function PromoHomeScreen() {
  const [category, setCategory] = useState(0);
  const goToOffer = () => window.location.assign('./promo_offer');
  const tabHrefs = ['./promo_home', './search', undefined, './my', './profile_new'];

  return (
    <>
      <Sticky side="top" zIndex={20}>
        <StatusBar layout="compact" surface="transparent" />
      </Sticky>

      <CategoryTabs
        variant="feed"
        spacingTop={4}
        spacingBottom={6}
        items={['All', 'Series', 'Films', 'Mini-dramas', 'Romance'].map((label, index) => ({
          label,
          status: index === category ? 'selected' : 'idle',
          showIcon: false,
        }))}
        onItemClick={setCategory}
      />

      <Section sidePadding="None" spacingBottom={10} gap="None">
        <SubscriptionPromoCard
          loading="eager"
          brand="ivi"
          mediaType="posters"
          posters={[
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_5442b010ffc047c59bcb931368cc3960/content', alt: 'Leyla' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_a999c68a1d6e480cb30b401324ee67cd/content', alt: 'The Prophet' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_6c16a0650c9248108c9cff9d207f3bdc/content', alt: 'The Intouchables' },
          ]}
          title="First month for 1 ₽"
          subtitle="Then 399 ₽ per month, cancel anytime"
          hasButton
          buttonText="Get it for 1 ₽"
          onClick={goToOffer}
          onButtonClick={goToOffer}
        />
      </Section>

      <PosterShelf
        header="Trending now"
        spacingBottom={10}
        posters={[
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_d811d01ab6da4d629ffcebb7ee9f6c58/content', alt: 'Little Things in Life' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_6c16a0650c9248108c9cff9d207f3bdc/content', alt: 'The Intouchables' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_a999c68a1d6e480cb30b401324ee67cd/content', alt: 'The Prophet' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_5442b010ffc047c59bcb931368cc3960/content', alt: 'Leyla' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content', alt: 'Featured film' },
        ]}
      />

      <Sticky side="bottom" zIndex={10}>
        <TabBarApp
          activeIndex={0}
          hrefs={tabHrefs}
          onItemClick={(index) => {
            const href = tabHrefs[index];
            if (href && index !== 0) window.location.assign(href);
          }}
        />
      </Sticky>
    </>
  );
}

export default PromoHomeScreen;
export { PromoHomeScreen };
