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
 * The home feed: search field, genres, stories, one row of recommendations, the unfinished films,
 * then the rest of the same recommendation list.
 */
function HomeFeedScreen() {
    return (
        <>
            <Sticky side="top">
                <StatusBar layout="compact" surface="transparent" />
            </Sticky>

            <SearchPanel showIntro={false} items={[]} placeholder="Films, series, people" />

            <GenresFilter
                header="Genres"
                spacingBottom={6}
                genres={[
                    { title: 'Comedy', genre: 'comedy' },
                    { title: 'Drama', genre: 'drama' },
                    { title: 'Thrillers', genre: 'thriller' },
                    { title: 'Sci-fi', genre: 'fantastic' },
                    { title: 'Detective', genre: 'detective' },
                    { title: 'Fantasy', genre: 'fantasy' },
                    { title: 'Horror', genre: 'horror' },
                    { title: 'Family', genre: 'family' },
                    { title: 'Anime', genre: 'anime' },
                    { title: 'Documentary', genre: 'documentary' },
                ]}
            />

            <CandidateStoriesRail
                header=""
                ariaLabel="Stories"
                seenLabel="seen"
                unseenLabel="not seen yet"
                stories={[
                    {
                        id: 'the-penguin',
                        title: 'Becoming The Penguin',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_7a3a5c6a72c64a46a946831b1165b1d7/content',
                    },
                    {
                        id: 'severance',
                        title: 'Inside Lumon',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content',
                    },
                    {
                        id: 'the-last-of-us',
                        title: 'The Last of Us: on set',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content',
                    },
                    {
                        id: 'wednesday',
                        title: "Wednesday's best looks",
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content',
                    },
                    {
                        id: 'the-bear',
                        title: 'Kitchen secrets of The Bear',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c93a83a506fa4ea69b8efacc0bf5dffb/content',
                        seen: true,
                    },
                    {
                        id: 'succession',
                        title: "Who's who in Succession",
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content',
                        seen: true,
                    },
                ]}
            />

            <CandidateRecommendationGrid
                header="Recommended for you"
                items={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                        title: 'Project Hail Mary',
                        metadata: '2026 · Sci-fi',
                        rating: '8.2',
                        ageValue: '12+',
                        textBadgeText: 'New',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_5574519641b9469db1f8ac480ebac934/content',
                        title: 'The Shawshank Redemption',
                        metadata: '1994 · Drama',
                        rating: '8.7',
                        ageValue: '16+',
                    },
                ]}
            />

            <ContinueWatching
                header="Continue watching"
                items={[
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_5eacbdb9c6bd4826a1a59115d180acba/content',
                        title: 'Oppenheimer',
                        subtitle: '2023 · Drama',
                        remainingTime: '1\u00A0h 48\u00A0min left',
                        progress: 40,
                    },
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_a412d446779e42a6836e1f622a9df121/content',
                        title: 'Poor Things',
                        subtitle: '2023 · Comedy',
                        remainingTime: '35\u00A0min left',
                        progress: 75,
                    },
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_939fdf4f1e4a4a1a883bf9d1044b5313/content',
                        title: 'Parasite',
                        subtitle: '2019 · Thriller',
                        remainingTime: '53\u00A0min left',
                        progress: 60,
                    },
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_ae06941fb19545cca1efbacf7d8a911f/content',
                        title: 'The Matrix',
                        subtitle: '1999 · Sci-fi',
                        remainingTime: '1\u00A0h 42\u00A0min left',
                        progress: 25,
                    },
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_936d97b1c6af4aedb46d75593ec957a3/content',
                        title: 'The Wolf of Wall Street',
                        subtitle: '2013 · Comedy',
                        remainingTime: '18\u00A0min left',
                        progress: 90,
                    },
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_d4540dfb9fe041f3ac82945589900d24/content',
                        title: 'Everything Everywhere All at Once',
                        subtitle: '2022 · Sci-fi',
                        remainingTime: '1\u00A0h 10\u00A0min left',
                        progress: 50,
                    },
                ]}
            />

            <CandidateRecommendationGrid
                spacingBottom={12}
                items={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content',
                        title: 'The Green Mile',
                        metadata: '1999 · Drama',
                        rating: '8.5',
                        ageValue: '16+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_680b47003b9b46c1a373a9f6dcd831fe/content',
                        title: 'Your Name',
                        metadata: '2016 · Anime',
                        rating: '8.5',
                        ageValue: '12+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_76a5ee6cfe50402fa0231a327022bcce/content',
                        title: 'Léon: The Professional',
                        metadata: '1994 · Thriller',
                        rating: '8.3',
                        ageValue: '18+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_748c6a6a9352488b80cde44ac0bcef2f/content',
                        title: 'Rear Window',
                        metadata: '1954 · Detective',
                        rating: '8.3',
                        ageValue: '12+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_2b2844bc8a8342748bcee32767afedd4/content',
                        title: 'The Empire Strikes Back',
                        metadata: '1980 · Sci-fi',
                        rating: '8.4',
                        ageValue: '12+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content',
                        title: 'Cinema Paradiso',
                        metadata: '1988 · Drama',
                        rating: '8.4',
                        ageValue: '16+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_eac0345c6f2548f59f7c3b22734029ec/content',
                        title: 'Seven Samurai',
                        metadata: '1954 · Action',
                        rating: '8.5',
                        ageValue: '12+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4fd839b533e549ad802355078c9c8b70/content',
                        title: '12 Angry Men',
                        metadata: '1957 · Drama',
                        rating: '8.5',
                        ageValue: '12+',
                    },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp variant="default" activeIndex={0} />
            </Sticky>
        </>
    );
}

export { HomeFeedScreen };
