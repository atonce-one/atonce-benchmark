import { useState } from 'react';
import { ContinueWatching } from '@ds/components/ContinueWatching';
import { GenresFilter } from '@ds/components/GenresFilter';
import { SearchPanel } from '@ds/components/SearchPanel';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateRecommendationGrid } from './components/CandidateRecommendationGrid';
import { CandidateStoriesShelf } from './components/CandidateStoriesShelf';

/**
 * ## Page: Home
 *
 * Search field, genre rubricator, stories and one recommendation list
 * with the "Continue watching" shelf inserted after its first row.
 */
function HomeScreen() {
    const [query, setQuery] = useState('');
    const [, setSubmittedQuery] = useState('');
    const [, setChosenFilm] = useState('');
    const [, setLastStory] = useState('');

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
                onSearch={setSubmittedQuery}
                placeholder="Films, series, people"
                spacingTop={2}
                spacingBottom={4}
            />

            <GenresFilter
                header="Genres"
                spacingTop={0}
                spacingBottom={4}
                genres={[
                    { title: 'Comedy', genre: 'comedy' },
                    { title: 'Drama', genre: 'drama' },
                    { title: 'Thriller', genre: 'thriller' },
                    { title: 'Sci-fi', genre: 'fantastic' },
                    { title: 'Crime', genre: 'criminal' },
                    { title: 'Detective', genre: 'detective' },
                    { title: 'Adventure', genre: 'adventure' },
                    { title: 'Anime', genre: 'anime' },
                    { title: 'Horror', genre: 'horror' },
                    { title: 'Family', genre: 'family' },
                ]}
            />

            <CandidateStoriesShelf
                header=""
                ariaLabel="Stories"
                unseenLabel="new"
                viewedLabel="viewed"
                spacingTop={0}
                spacingBottom={5}
                onStoryClick={setLastStory}
                stories={[
                    {
                        id: 'penguin-on-set',
                        title: 'The Penguin: on set',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_9734c1fd20194967b640882ecf7b4a9d/content',
                        viewed: false,
                    },
                    {
                        id: 'bear-kitchen',
                        title: 'Inside The Bear kitchen',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_330f8897a7364a70aca9c14aa230ccae/content',
                        viewed: false,
                    },
                    {
                        id: 'cage-best-roles',
                        title: 'Nicolas Cage: best roles',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_8147eeb35893404b9ff13d51732effac/content',
                        viewed: false,
                    },
                    {
                        id: 'making-last-of-us',
                        title: 'Making The Last of Us',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_045b689d1c4d4bb19c3c49fe6ab5cafe/content',
                        viewed: true,
                    },
                    {
                        id: 'cska-spartak',
                        title: 'CSKA – Spartak preview',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_63c3091f9d8e42f6bb737694fd29cc2e/content',
                        viewed: true,
                    },
                    {
                        id: 'squid-game-rules',
                        title: 'Squid Game: the rules',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cda45f7edcae4675b2bbaedee0539c9b/content',
                        viewed: true,
                    },
                    {
                        id: 'succession-who-is-who',
                        title: 'Succession: who is who',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4dc8d5b125a9414e943af4494413e75e/content',
                        viewed: true,
                    },
                ]}
            />

            <CandidateRecommendationGrid
                header="Recommended for you"
                onFilmClick={(film) => setChosenFilm(film.title)}
                films={[
                    {
                        id: 'project-hail-mary',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                        title: 'Project Hail Mary',
                        metadata: '2026 · Sci-fi',
                        ageBadgeValue: '12+',
                        textBadgeText: 'New',
                        textBadgeVariant: 'success',
                    },
                    {
                        id: 'parasite',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bf67a249c2244930b454266537f49253/content',
                        title: 'Parasite',
                        metadata: '2019 · Thriller',
                        ageBadgeValue: '18+',
                    },
                ]}
            />

            <ContinueWatching
                header="Continue watching"
                spacingBottom={6}
                items={[
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_a412d446779e42a6836e1f622a9df121/content',
                        title: 'Poor Things',
                        subtitle: '2023 · Comedy',
                        remainingTime: '1\u00a0h 4\u00a0min left',
                        progress: 55,
                    },
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_bd26da1dadd545d48c04a648c70091ea/content',
                        title: 'The Substance',
                        subtitle: '2024 · Horror',
                        remainingTime: '38\u00a0min left',
                        progress: 73,
                    },
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_d4540dfb9fe041f3ac82945589900d24/content',
                        title: 'Everything Everywhere All at Once',
                        subtitle: '2022 · Sci-fi',
                        remainingTime: '1\u00a0h 52\u00a0min left',
                        progress: 19,
                    },
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_6c16a0650c9248108c9cff9d207f3bdc/content',
                        title: 'The Intouchables',
                        subtitle: '2011 · Comedy',
                        remainingTime: '12\u00a0min left',
                        progress: 89,
                    },
                ]}
            />

            <CandidateRecommendationGrid
                spacingBottom={10}
                onFilmClick={(film) => setChosenFilm(film.title)}
                films={[
                    {
                        id: 'the-dark-knight',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content',
                        title: 'The Dark Knight',
                        metadata: '2008 · Action',
                        ageBadgeValue: '16+',
                    },
                    {
                        id: 'across-the-spider-verse',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_206c91afe07c4cd7b4ed239401988476/content',
                        title: 'Spider-Man: Across the Spider-Verse',
                        metadata: '2023 · Animation',
                        ageBadgeValue: '12+',
                    },
                    {
                        id: 'leon',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_76a5ee6cfe50402fa0231a327022bcce/content',
                        title: 'Léon: The Professional',
                        metadata: '1994 · Crime',
                        ageBadgeValue: '18+',
                    },
                    {
                        id: 'your-name',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_680b47003b9b46c1a373a9f6dcd831fe/content',
                        title: 'Your Name',
                        metadata: '2016 · Anime',
                        ageBadgeValue: '12+',
                    },
                    {
                        id: 'the-green-mile',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content',
                        title: 'The Green Mile',
                        metadata: '1999 · Drama',
                        ageBadgeValue: '16+',
                    },
                    {
                        id: 'fight-club',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4c3201dc26054f52b99e55721299a9cc/content',
                        title: 'Fight Club',
                        metadata: '1999 · Drama',
                        ageBadgeValue: '18+',
                    },
                    {
                        id: 'dead-poets-society',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_656c50a3a8974c7290824febe0802ae1/content',
                        title: 'Dead Poets Society',
                        metadata: '1989 · Drama',
                        ageBadgeValue: '16+',
                    },
                    {
                        id: 'rear-window',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_748c6a6a9352488b80cde44ac0bcef2f/content',
                        title: 'Rear Window',
                        metadata: '1954 · Detective',
                        ageBadgeValue: '12+',
                    },
                    {
                        id: 'cinema-paradiso',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content',
                        title: 'Cinema Paradiso',
                        metadata: '1988 · Drama',
                        ageBadgeValue: '16+',
                    },
                    {
                        id: 'oldboy',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_41a48446df7f43e2a68b00d75d570a72/content',
                        title: 'Oldboy',
                        metadata: '2003 · Thriller',
                        ageBadgeValue: '18+',
                    },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp
                    layout="fixed"
                    activeIndex={0}
                    animateOnScroll={false}
                    hrefs={[undefined, undefined, undefined, undefined, undefined]}
                    items={[
                        { icon: 'home', label: 'Home' },
                        { icon: 'search', label: 'Search' },
                        { icon: 'audio', label: 'Audio' },
                        { icon: 'favorite', label: 'My ivi' },
                        { icon: 'signin', label: 'Profile' },
                    ]}
                />
            </Sticky>
        </>
    );
}

export { HomeScreen };
