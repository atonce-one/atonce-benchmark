import { BlockHeader } from '@ds/components/BlockHeader';
import { ContinueWatching } from '@ds/components/ContinueWatching';
import { GenresFilter } from '@ds/components/GenresFilter';
import { SearchPanel } from '@ds/components/SearchPanel';
import { Section } from '@ds/components/Section';
import { SlimPosterBlock } from '@ds/components/SlimPosterBlock';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateStoriesRail } from './components/CandidateStoriesRail';

/**
 * ## Page: Home
 *
 * Search, genres, stories and one list of recommendations.
 * The Continue watching shelf interrupts that list after its first row,
 * so both grids keep the same columns, gaps and card configuration.
 */
function HomePageScreen() {
    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar layout="compact" surface="transparent" />
            </Sticky>

            <SearchPanel
                showIntro={false}
                items={[]}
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
                    { title: 'Thriller', genre: 'thriller' },
                    { title: 'Sci-fi', genre: 'fantastic' },
                    { title: 'Action', genre: 'action' },
                    { title: 'Detective', genre: 'detective' },
                    { title: 'Horror', genre: 'horror' },
                    { title: 'Anime', genre: 'anime' },
                    { title: 'Family', genre: 'family' },
                    { title: 'Documentary', genre: 'documentary' },
                ]}
            />

            <CandidateStoriesRail
                ariaLabel="Stories"
                spacingTop={0}
                spacingBottom={8}
                items={[
                    {
                        id: 'the-penguin',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_3ce1795ece414b678935669f2249998d/content',
                        title: 'On the set of The Penguin',
                    },
                    {
                        id: 'severance',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_312fd29ec9b44446896b09da5f393655/content',
                        title: 'Severance in one minute',
                    },
                    {
                        id: 'the-last-of-us',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_f9ebe0d17a0c4ca283d3ab4ff2ea0a46/content',
                        title: 'The Last of Us: a cut scene',
                    },
                    {
                        id: 'the-bear',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_7750f28884e548e18baa511f480dba59/content',
                        title: 'The Bear: kitchen rules',
                    },
                    {
                        id: 'the-white-lotus',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_3be22fd75c8b476e8bb878b5532d4ac5/content',
                        title: 'Meet The White Lotus cast',
                        viewed: true,
                    },
                    {
                        id: 'succession',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4e28644fcf2f4ab4b4fde38302c8639d/content',
                        title: 'Succession: who’s who',
                        viewed: true,
                    },
                    {
                        id: 'squid-game',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_3b999699843c4939ab1f5772ef1878a7/content',
                        title: 'Squid Game: the rules',
                        viewed: true,
                    },
                ]}
            />

            <Section gap="Small" spacingTop={0} spacingBottom={8}>
                <BlockHeader
                    header="Recommended for you"
                    size="body-large-medium-relaxed"
                    composition="plain"
                    arrowMode="none"
                />
                <div className="grid grid-cols-2 items-start gap-x-2 gap-y-4">
                    <SlimPosterBlock
                        type="poster"
                        scalable
                        posterImage="/api/v0/assets/by-global-id/gid_asset_bf67a249c2244930b454266537f49253/content"
                        className="min-w-full"
                        title="Parasite"
                        subtitle="2019 · Thriller"
                    />
                    <SlimPosterBlock
                        type="poster"
                        scalable
                        posterImage="/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content"
                        className="min-w-full"
                        title="Project Hail Mary"
                        subtitle="2026 · Sci-fi"
                    />
                </div>
            </Section>

            <ContinueWatching
                variant="default"
                header="Continue watching"
                spacingTop={0}
                spacingBottom={8}
                items={[
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_a53b86adf274497c92031debfd868b97/content',
                        title: 'Dune: Part Two',
                        subtitle: '2024 · Sci-fi',
                        remainingTime: '58\u00a0min left',
                        progress: 65,
                    },
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_bf6ac4ea76bc4bb18af3e35e262b50a4/content',
                        title: 'Oppenheimer',
                        subtitle: '2023 · Drama',
                        remainingTime: '2\u00a0h 6\u00a0min left',
                        progress: 30,
                    },
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_a412d446779e42a6836e1f622a9df121/content',
                        title: 'Poor Things',
                        subtitle: '2023 · Comedy',
                        remainingTime: '24\u00a0min left',
                        progress: 83,
                    },
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_936d97b1c6af4aedb46d75593ec957a3/content',
                        title: 'The Wolf of Wall Street',
                        subtitle: '2013 · Comedy',
                        remainingTime: '1\u00a0h 39\u00a0min left',
                        progress: 45,
                    },
                    {
                        posterUrl: '/api/v0/assets/by-global-id/gid_asset_bd26da1dadd545d48c04a648c70091ea/content',
                        title: 'The Substance',
                        subtitle: '2024 · Horror',
                        remainingTime: '1\u00a0h 53\u00a0min left',
                        progress: 20,
                    },
                ]}
            />

            <Section gap="Small" spacingTop={0} spacingBottom={8}>
                <div className="grid grid-cols-2 items-start gap-x-2 gap-y-4">
                    <SlimPosterBlock
                        type="poster"
                        scalable
                        posterImage="/api/v0/assets/by-global-id/gid_asset_5574519641b9469db1f8ac480ebac934/content"
                        className="min-w-full"
                        title="The Shawshank Redemption"
                        subtitle="1994 · Drama"
                    />
                    <SlimPosterBlock
                        type="poster"
                        scalable
                        posterImage="/api/v0/assets/by-global-id/gid_asset_206c91afe07c4cd7b4ed239401988476/content"
                        className="min-w-full"
                        title="Spider-Man: Across the Spider-Verse"
                        subtitle="2023 · Animation"
                    />
                    <SlimPosterBlock
                        type="poster"
                        scalable
                        posterImage="/api/v0/assets/by-global-id/gid_asset_76a5ee6cfe50402fa0231a327022bcce/content"
                        className="min-w-full"
                        title="Léon: The Professional"
                        subtitle="1994 · Crime"
                    />
                    <SlimPosterBlock
                        type="poster"
                        scalable
                        posterImage="/api/v0/assets/by-global-id/gid_asset_680b47003b9b46c1a373a9f6dcd831fe/content"
                        className="min-w-full"
                        title="Your Name"
                        subtitle="2016 · Anime"
                    />
                    <SlimPosterBlock
                        type="poster"
                        scalable
                        posterImage="/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content"
                        className="min-w-full"
                        title="The Green Mile"
                        subtitle="1999 · Drama"
                    />
                    <SlimPosterBlock
                        type="poster"
                        scalable
                        posterImage="/api/v0/assets/by-global-id/gid_asset_2b2844bc8a8342748bcee32767afedd4/content"
                        className="min-w-full"
                        title="The Empire Strikes Back"
                        subtitle="1980 · Sci-fi"
                    />
                    <SlimPosterBlock
                        type="poster"
                        scalable
                        posterImage="/api/v0/assets/by-global-id/gid_asset_d10c175f73114dc6a8a843d2a7728761/content"
                        className="min-w-full"
                        title="Psycho"
                        subtitle="1960 · Horror"
                    />
                    <SlimPosterBlock
                        type="poster"
                        scalable
                        posterImage="/api/v0/assets/by-global-id/gid_asset_4fd839b533e549ad802355078c9c8b70/content"
                        className="min-w-full"
                        title="12 Angry Men"
                        subtitle="1957 · Drama"
                    />
                    <SlimPosterBlock
                        type="poster"
                        scalable
                        posterImage="/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content"
                        className="min-w-full"
                        title="Cinema Paradiso"
                        subtitle="1988 · Drama"
                    />
                    <SlimPosterBlock
                        type="poster"
                        scalable
                        posterImage="/api/v0/assets/by-global-id/gid_asset_eac0345c6f2548f59f7c3b22734029ec/content"
                        className="min-w-full"
                        title="Seven Samurai"
                        subtitle="1954 · Action"
                    />
                </div>
            </Section>

            <Sticky side="bottom">
                <TabBarApp variant="default" activeIndex={0} />
            </Sticky>
        </>
    );
}

export { HomePageScreen };
