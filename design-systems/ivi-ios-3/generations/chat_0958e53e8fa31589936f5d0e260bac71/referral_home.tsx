import React, { useState } from 'react';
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
 * The home feed with one referral promo directly below the category chips.
 * Tapping the card or its button opens the referral landing.
 */
function ReferralHomeScreen() {
    const [category, setCategory] = useState(0);
    const openReferral = () => window.location.assign('./referral_landing');

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar layout="compact" surface="transparent" />
            </Sticky>

            <CategoryTabs
                variant="feed"
                imageSrc="/api/v0/assets/by-global-id/gid_asset_5442b010ffc047c59bcb931368cc3960/content"
                spacingTop={4}
                spacingBottom={6}
                items={['All', 'Series', 'Movies', 'Mini-dramas', 'Romance'].map((label, index) => ({
                    label,
                    status: index === category ? 'selected' : 'idle',
                    showIcon: false,
                }))}
                onItemClick={setCategory}
            />

            <Section sidePadding="Default" spacingBottom={10} gap="None">
                <SubscriptionPromoCard
                    loading="eager"
                    mediaType="posters"
                    posters={[
                        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_6615f8d817344691b4eb1be6a4a6604e/content', alt: 'Movie poster' },
                        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_192a4ad4ad004ab28cf06d9f0fed6580/content', alt: 'Movie poster' },
                        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_cd412f3d6c6c4c39beaa46bc7d0adc5a/content', alt: 'Movie poster' },
                    ]}
                    brand="ivi"
                    title="Get free subscription days"
                    subtitle="Invite friends: +14 days for every friend who subscribes. Your friend gets a trial bonus too"
                    hasButton
                    buttonText="Invite friends"
                    onClick={openReferral}
                    onButtonClick={openReferral}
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
        </>
    );
}

export default ReferralHomeScreen;
export { ReferralHomeScreen };
