import { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { SearchPanel } from '@ds/components/SearchPanel';
import { GenresFilter } from '@ds/components/GenresFilter';
import { ContinueWatching } from '@ds/components/ContinueWatching';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateStoriesRail } from './components/CandidateStoriesRail';
import { CandidateRecommendationGrid } from './components/CandidateRecommendationGrid';

/**
 * ## Page: Home
 *
 * Home feed: search field, genres, stories and one list of recommendations
 * interrupted after its first row by the films the viewer has not finished.
 */
function HomeFeedScreen() {
    const [query, setQuery] = useState('');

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
                    { title: 'Action', genre: 'action' },
                    { title: 'Comedy', genre: 'comedy' },
                    { title: 'Drama', genre: 'drama' },
                    { title: 'Sci-fi', genre: 'fantastic' },
                    { title: 'Thriller', genre: 'thriller' },
                    { title: 'Detective', genre: 'detective' },
                    { title: 'Horror', genre: 'horror' },
                    { title: 'Fantasy', genre: 'fantasy' },
                    { title: 'Anime', genre: 'anime' },
                    { title: 'Family', genre: 'family' },
                    { title: 'Romance', genre: 'melodrama' },
                    { title: 'Documentary', genre: 'documentary' },
                ]}
            />

            <CandidateStoriesRail
                ariaLabel="Stories"
                spacingTop={0}
                spacingBottom={6}
                stories={[
                    {
                        id: 'severance',
                        caption: 'Inside Severance',
                        previewSrc: '/api/v0/assets/by-global-id/gid_asset_4b3efec047df45e5bc4b7970011fb3fb/content',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content',
                        title: 'Severance',
                        text: 'Office workers split their memories between work and home',
                    },
                    {
                        id: 'the-penguin',
                        caption: 'Gotham after dark',
                        previewSrc: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content',
                        title: 'The Penguin',
                        text: 'Oz Cobb makes his move for control of the city',
                    },
                    {
                        id: 'super-mario-galaxy',
                        caption: 'Mario goes to space',
                        previewSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
                        title: 'The Super Mario Galaxy Movie',
                        text: 'An animated adventure for the whole family',
                    },
                    {
                        id: 'wednesday',
                        caption: 'Back to Nevermore',
                        previewSrc: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content',
                        title: 'Wednesday',
                        text: 'A gloomy student, a strange school and a murder mystery',
                    },
                    {
                        id: 'the-bear',
                        caption: 'Heat in the kitchen',
                        previewSrc: '/api/v0/assets/by-global-id/gid_asset_d72ba8c38ef94b62ba4dad24fcac134c/content',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d72ba8c38ef94b62ba4dad24fcac134c/content',
                        title: 'The Bear',
                        text: 'A fine-dining chef takes over the family sandwich shop',
                    },
                    {
                        id: 'chainsaw-man-reze-arc',
                        caption: 'Denji meets Reze',
                        previewSrc: '/api/v0/assets/by-global-id/gid_asset_23b8bfac1e9248478c3d69c946cb8f39/content',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_23b8bfac1e9248478c3d69c946cb8f39/content',
                        title: 'Chainsaw Man – The Movie: Reze Arc',
                        text: 'A chance meeting in the rain turns into a fight for survival',
                        seen: true,
                    },
                    {
                        id: 'succession',
                        caption: 'The Roy family feud',
                        previewSrc: '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content',
                        title: 'Succession',
                        text: 'Four siblings fight over a media empire',
                        seen: true,
                    },
                ]}
            />

            <CandidateRecommendationGrid
                header="Recommended for you"
                spacingTop={0}
                spacingBottom={6}
                films={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                        title: 'Project Hail Mary',
                        subtitle: 'Sci-fi, 2026',
                        textBadgeText: 'New',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_76a5ee6cfe50402fa0231a327022bcce/content',
                        title: 'Léon: The Professional',
                        subtitle: 'Thriller, 1994',
                    },
                ]}
            />

            <ContinueWatching
                header="Continue watching"
                spacingTop={0}
                spacingBottom={6}
                items={[
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_ae06941fb19545cca1efbacf7d8a911f/content',
                        title: 'The Matrix',
                        subtitle: 'Sci-fi, 1999',
                        remainingTime: '48\u00a0min left',
                        progress: 65,
                    },
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_d4540dfb9fe041f3ac82945589900d24/content',
                        title: 'Everything Everywhere All at Once',
                        subtitle: 'Fantasy, 2022',
                        remainingTime: '1\u00a0h 40\u00a0min left',
                        progress: 28,
                    },
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_a412d446779e42a6836e1f622a9df121/content',
                        title: 'Poor Things',
                        subtitle: 'Comedy, 2023',
                        remainingTime: '25\u00a0min left',
                        progress: 82,
                    },
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_936d97b1c6af4aedb46d75593ec957a3/content',
                        title: 'The Wolf of Wall Street',
                        subtitle: 'Drama, 2013',
                        remainingTime: '1\u00a0h 39\u00a0min left',
                        progress: 45,
                    },
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_939fdf4f1e4a4a1a883bf9d1044b5313/content',
                        title: 'Parasite',
                        subtitle: 'Thriller, 2019',
                        remainingTime: '1\u00a0h 56\u00a0min left',
                        progress: 12,
                    },
                ]}
            />

            <CandidateRecommendationGrid
                spacingTop={0}
                spacingBottom={12}
                films={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_2c76f61fad224736b5a4d96b9c999fbf/content',
                        title: 'Spider-Man: Into the Spider-Verse',
                        subtitle: 'Animation, 2018',
                        textBadgeText: 'ivi pick',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content',
                        title: 'The Dark Knight',
                        subtitle: 'Action, 2008',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content',
                        title: 'The Green Mile',
                        subtitle: 'Drama, 1999',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_41a48446df7f43e2a68b00d75d570a72/content',
                        title: 'Oldboy',
                        subtitle: 'Thriller, 2003',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content',
                        title: 'Cinema Paradiso',
                        subtitle: 'Drama, 1988',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_5eb9a322931d4fccaf4ef060eaa00c7b/content',
                        title: 'Perfect Blue',
                        subtitle: 'Anime, 1998',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_5574519641b9469db1f8ac480ebac934/content',
                        title: 'The Shawshank Redemption',
                        subtitle: 'Drama, 1994',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_748c6a6a9352488b80cde44ac0bcef2f/content',
                        title: 'Rear Window',
                        subtitle: 'Detective, 1954',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_911a9bf932084f38b0976a46dc4f0581/content',
                        title: 'The Godfather',
                        subtitle: 'Crime, 1972',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_eac0345c6f2548f59f7c3b22734029ec/content',
                        title: 'Seven Samurai',
                        subtitle: 'Action, 1954',
                    },
                ]}
            />

            <Sticky side="bottom" zIndex={10}>
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
}

export { HomeFeedScreen };
