import React, { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Input } from '@ds/components/Input';
import { BlockHeader } from '@ds/components/BlockHeader';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { PosterUprightBlock } from '@ds/components/PosterUprightBlock';
import { SlimPosterBlock } from '@ds/components/SlimPosterBlock';
import { TabBarApp } from '@ds/components/TabBarApp';
import { DefaultIcon } from '@ds/components/DefaultIcon';

/**
 * ## Page: Search — live results
 *
 * Instant results for the partial query "dun", grouped into Titles, People and Collections.
 * The filter control in the field opens search_filters; the clear control empties the query.
 */
export default function SearchResultsScreen() {
    const [query, setQuery] = useState('dun');

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar layout="compact" />
                <Section spacingTop={2} spacingBottom={2} gap="None">
                    <Input
                        rounding="pill"
                        value={query}
                        onChange={setQuery}
                        placeholder="Films, series, people"
                        ariaLabel="Search"
                        leftSideType="button"
                        leftSide={<DefaultIcon name="filter" size={16} color="currentColor" className="text-text-base-secondary" />}
                        leftAriaLabel="Filters"
                        onLeftClick={() => window.location.assign('./search_filters')}
                        rightSideType="icon"
                        rightSide={<DefaultIcon name="close_circle" size={20} bg="light" />}
                        rightAriaLabel="Clear search"
                        onRightClick={() => setQuery('')}
                    />
                </Section>
            </Sticky>

            <Section spacingTop={4} spacingBottom={8} gap="Small">
                <BlockHeader header="Titles" arrowMode="outsideTitle" />
                <BroadPosterBlock
                    loading="eager"
                    posterImage="/asset-manager/ivi/ios/files/posters/parasite_2019.jpg"
                    title="Dune"
                    subtitle="2021 · Sci-fi · USA"
                    duration="2 h 35 min"
                    status="subscription"
                    statusText="Subscription"
                    showAgeBadge
                    age="12+"
                />
                <BroadPosterBlock
                    loading="eager"
                    posterImage="/asset-manager/ivi/ios/files/posters/oldboy_2003.jpg"
                    title="Dune: Part Two"
                    subtitle="2024 · Sci-fi · USA"
                    duration="2 h 46 min"
                    status="default"
                    statusText="Rent from 199 ₽"
                    showAgeBadge
                    age="12+"
                />
                <BroadPosterBlock
                    posterImage="/asset-manager/ivi/ios/files/posters/city_of_god_2002.jpg"
                    title="Dunkirk"
                    subtitle="2017 · War drama · UK"
                    duration="1 h 46 min"
                    status="success"
                    statusText="Free"
                    showAgeBadge
                    age="16+"
                />
                <BroadPosterBlock
                    posterImage="/asset-manager/ivi/ios/files/posters/whiplash_2014.jpg"
                    title="Dune Drifter"
                    subtitle="2020 · Sci-fi · UK"
                    duration="1 h 22 min"
                    status="subscription"
                    statusText="Subscription"
                    showAgeBadge
                    age="16+"
                />
            </Section>

            <Section sidePadding="None" spacingBottom={8} gap="Small">
                <BlockHeader header="People" arrowMode="outsideTitle" className="px-4" />
                <div className="flex gap-4 overflow-x-auto overscroll-x-contain px-4 scrollbar-none">
                    <PosterUprightBlock photoUrl="/api/v0/assets/scopes/base/01b9ff31-7b1dd31e-ivi-ios-3/by-global-id/gid_asset_373c2cf55bb14939b17ef0eb29bcdaf4/content" platform="app" photo={false} firstName="Denis" lastName="Villeneuve" role="Director" />
                    <PosterUprightBlock platform="app" photo={false} firstName="Kirsten" lastName="Dunst" role="Actor" />
                    <PosterUprightBlock platform="app" photo={false} firstName="Griffin" lastName="Dunne" role="Actor" />
                    <PosterUprightBlock platform="app" photo={false} firstName="Faye" lastName="Dunaway" role="Actor" />
                </div>
            </Section>

            <Section sidePadding="None" spacingBottom={8} gap="Small">
                <BlockHeader header="Collections" arrowMode="outsideTitle" className="px-4" />
                <div className="flex gap-4 overflow-x-auto overscroll-x-contain px-4 scrollbar-none">
                    <SlimPosterBlock
                        type="collection"
                        posterImage="/api/v0/assets/by-global-id/gid_asset_3cd2cb087cc3433ba4cab86ce9391c25/content"
                        title="Epic sci-fi"
                        subtitle="24 titles"
                        subtitleVariant="collection"
                    />
                    <SlimPosterBlock
                        type="collection"
                        posterImage="/api/v0/assets/by-global-id/gid_asset_82cb067714cb40819586f4f04b35f626/content"
                        title="Desert adventures"
                        subtitle="18 titles"
                        subtitleVariant="collection"
                    />
                    <SlimPosterBlock
                        type="collection"
                        posterImage="/api/v0/assets/by-global-id/gid_asset_3a4218cdc83d4a65b7e3ca844c5e5e23/content"
                        title="Denis Villeneuve films"
                        subtitle="9 titles"
                        subtitleVariant="collection"
                    />
                </div>
            </Section>

            <Sticky side="bottom" zIndex={10}>
                <TabBarApp activeIndex={1} showGradient hrefs={['./home', './search_start', undefined, './my', './profile_new']} />
            </Sticky>
        </>
    );
}

export { SearchResultsScreen };
