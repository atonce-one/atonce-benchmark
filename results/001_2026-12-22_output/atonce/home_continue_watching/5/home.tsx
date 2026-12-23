import { useState } from 'react';
import { ContinueWatching } from '@ds/components/ContinueWatching';
import { GenresFilter } from '@ds/components/GenresFilter';
import { SearchPanel } from '@ds/components/SearchPanel';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateRecommendationGrid } from './components/CandidateRecommendationGrid';
import { CandidateStoriesRail } from './components/CandidateStoriesRail';

/**
 * ## Page: Home
 *
 * Search, genres, stories and one recommendation feed that the Continue watching shelf
 * interrupts after its first row. The query and the viewed stories live in page state.
 */
function HomeScreen() {
    const [query, setQuery] = useState('');
    const [viewedStories, setViewedStories] = useState<string[]>([
        'the-bear',
        'severance',
        'the-penguin',
        'succession',
    ]);

    const markStoryViewed = (id: string) =>
        setViewedStories((ids) => (ids.includes(id) ? ids : [...ids, id]));

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar layout="compact" surface="transparent" />
            </Sticky>

            <SearchPanel
                showIntro={false}
                items={[]}
                value={query}
                onChange={setQuery}
                placeholder="Films, series, actors"
                spacingTop={2}
                spacingBottom={6}
            />

            <GenresFilter
                header="Genres"
                spacingTop={0}
                spacingBottom={6}
                genres={[
                    { title: 'Comedy', genre: 'comedy' },
                    { title: 'Drama', genre: 'drama' },
                    { title: 'Action', genre: 'action' },
                    { title: 'Detective', genre: 'detective' },
                    { title: 'Sci-Fi', genre: 'fantastic' },
                    { title: 'Thriller', genre: 'thriller' },
                    { title: 'Horror', genre: 'horror' },
                    { title: 'Fantasy', genre: 'fantasy' },
                    { title: 'Romance', genre: 'melodrama' },
                    { title: 'Family', genre: 'family' },
                    { title: 'Anime', genre: 'anime' },
                    { title: 'Documentary', genre: 'documentary' },
                ]}
            />

            <CandidateStoriesRail
                header="Stories"
                width={106}
                ariaLabel="Stories"
                newStoryLabel="New story"
                viewedStoryLabel="Viewed story"
                spacingTop={0}
                spacingBottom={6}
                onStoryClick={markStoryViewed}
                stories={[
                    {
                        id: 'wednesday',
                        title: 'Wednesday: on set',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content',
                        viewed: viewedStories.includes('wednesday'),
                    },
                    {
                        id: 'the-last-of-us',
                        title: 'The Last of Us: cut scene',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content',
                        viewed: viewedStories.includes('the-last-of-us'),
                    },
                    {
                        id: 'the-white-lotus',
                        title: 'The White Lotus: teaser',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_af82ae4a5abd47f4a81d010182a6d66b/content',
                        viewed: viewedStories.includes('the-white-lotus'),
                    },
                    {
                        id: 'the-bear',
                        title: 'The Bear: best clip',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c93a83a506fa4ea69b8efacc0bf5dffb/content',
                        viewed: viewedStories.includes('the-bear'),
                    },
                    {
                        id: 'severance',
                        title: 'Severance: trailer',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content',
                        viewed: viewedStories.includes('severance'),
                    },
                    {
                        id: 'the-penguin',
                        title: 'The Penguin: on set',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content',
                        viewed: viewedStories.includes('the-penguin'),
                    },
                    {
                        id: 'succession',
                        title: 'Succession: the cast',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content',
                        viewed: viewedStories.includes('succession'),
                    },
                ]}
            />

            <CandidateRecommendationGrid
                title="Recommended for you"
                spacingTop={0}
                spacingBottom={6}
                items={[
                    {
                        id: 'parasite',
                        title: 'Parasite',
                        subtitle: '2019 · Thriller',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bf67a249c2244930b454266537f49253/content',
                        ageBadgeValue: '18+',
                        textBadgeText: 'ivi pick',
                        textBadgeVariant: 'brand',
                    },
                    {
                        id: 'forrest-gump',
                        title: 'Forrest Gump',
                        subtitle: '1994 · Drama',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4665efa29f68472999d36829c81e606b/content',
                        ageBadgeValue: '16+',
                    },
                ]}
            />

            <ContinueWatching
                header="Continue watching"
                spacingTop={0}
                spacingBottom={6}
                items={[
                    {
                        title: 'Poor Things',
                        subtitle: '2023 · Comedy',
                        remainingTime: '49\u00A0min left',
                        progress: 65,
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_a412d446779e42a6836e1f622a9df121/content',
                    },
                    {
                        title: 'Oppenheimer',
                        subtitle: '2023 · Drama',
                        remainingTime: '1\u00A0h 48\u00A0min left',
                        progress: 40,
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_180493f50f984f0da971b8f2cf0267ef/content',
                    },
                    {
                        title: 'Dune: Part Two',
                        subtitle: '2024 · Sci-Fi',
                        remainingTime: '25\u00A0min left',
                        progress: 85,
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_a53b86adf274497c92031debfd868b97/content',
                    },
                    {
                        title: 'Everything Everywhere All at Once',
                        subtitle: '2022 · Comedy',
                        remainingTime: '1\u00A0h 57\u00A0min left',
                        progress: 16,
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_d4540dfb9fe041f3ac82945589900d24/content',
                    },
                ]}
            />

            <CandidateRecommendationGrid
                spacingTop={0}
                spacingBottom={12}
                items={[
                    {
                        id: 'project-hail-mary',
                        title: 'Project Hail Mary',
                        subtitle: '2026 · Sci-Fi',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                        ageBadgeValue: '12+',
                        textBadgeText: 'New',
                        textBadgeVariant: 'brand',
                    },
                    {
                        id: 'leon-the-professional',
                        title: 'Léon: The Professional',
                        subtitle: '1994 · Thriller',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_76a5ee6cfe50402fa0231a327022bcce/content',
                        ageBadgeValue: '18+',
                    },
                    {
                        id: 'the-empire-strikes-back',
                        title: 'The Empire Strikes Back',
                        subtitle: '1980 · Sci-Fi',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_2b2844bc8a8342748bcee32767afedd4/content',
                        ageBadgeValue: '12+',
                    },
                    {
                        id: 'se7en',
                        title: 'Se7en',
                        subtitle: '1995 · Detective',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_055faf979378422d9239aa0f9d4ce343/content',
                        ageBadgeValue: '18+',
                    },
                    {
                        id: 'the-green-mile',
                        title: 'The Green Mile',
                        subtitle: '1999 · Drama',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content',
                        ageBadgeValue: '16+',
                    },
                    {
                        id: 'perfect-blue',
                        title: 'Perfect Blue',
                        subtitle: '1998 · Anime',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_5eb9a322931d4fccaf4ef060eaa00c7b/content',
                        ageBadgeValue: '18+',
                    },
                    {
                        id: 'once-upon-a-time-in-america',
                        title: 'Once Upon a Time in America',
                        subtitle: '1984 · Drama',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_9a3f7e7c8a64425082715b9e854e05f0/content',
                        ageBadgeValue: '18+',
                    },
                    {
                        id: 'rear-window',
                        title: 'Rear Window',
                        subtitle: '1954 · Detective',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_748c6a6a9352488b80cde44ac0bcef2f/content',
                        ageBadgeValue: '12+',
                    },
                    {
                        id: 'goodfellas',
                        title: 'Goodfellas',
                        subtitle: '1990 · Drama',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_1cd79d36b0754423abdecd03bba2ad58/content',
                        ageBadgeValue: '18+',
                    },
                    {
                        id: 'life-is-beautiful',
                        title: 'Life Is Beautiful',
                        subtitle: '1997 · Drama',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_fc558fb5700c4a6ebc1c750364bcc07d/content',
                        ageBadgeValue: '12+',
                    },
                ]}
            />

            <Sticky side="bottom" zIndex={10}>
                <TabBarApp
                    variant="default"
                    activeIndex={0}
                    layout="fixed"
                    animateOnScroll={false}
                    items={[
                        { icon: 'home', label: 'Home' },
                        { icon: 'search', label: 'Search' },
                        { icon: 'audio', label: 'Audio' },
                        { icon: 'favorite', label: 'My ivi' },
                        { icon: 'signin', label: 'Sign in' },
                    ]}
                />
            </Sticky>
        </>
    );
}

export { HomeScreen };
