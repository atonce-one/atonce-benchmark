import { useState } from 'react';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateTitleBentoOverview } from './components/CandidateTitleBentoOverview';
import { CandidateTitleBentoEpisodes } from './components/CandidateTitleBentoEpisodes';
import { CandidateTitleBentoAbout } from './components/CandidateTitleBentoAbout';
import { CandidateTitleBentoSimilar } from './components/CandidateTitleBentoSimilar';

/**
 * ## Page: Title detail, bento
 *
 * A series title page: the design system's player on top, then one continuous bento grid.
 * Page state holds the list flag, download state, viewer's score, open season and current episode.
 * Watch and similar titles have no destination yet, so they are reported to the host as events.
 */
function TitleDetailBentoScreen() {
    const [inList, setInList] = useState(false);
    const [downloaded, setDownloaded] = useState(false);
    const [score, setScore] = useState(0);
    const [seasonIndex, setSeasonIndex] = useState(0);
    const [current, setCurrent] = useState({ season: 1, episode: 1 });

    const handleShare = () => {
        if (typeof navigator.share === 'function') {
            // Closing the system sheet rejects the promise; nothing on the page changes.
            navigator.share({ title: 'Shogun', url: window.location.href }).catch(() => undefined);
        }
    };
    const handleWatch = () => {
        window.dispatchEvent(new CustomEvent('title:watch', { detail: current }));
    };
    const handleSimilarClick = (title: string) => {
        window.dispatchEvent(new CustomEvent('title:similar', { detail: { title } }));
    };

    return (
        <>
            <PlayerAndActions
                statusBarLayout="compact"
                variant="series"
                isFavorite={inList}
                onFavoriteClick={() => setInList(!inList)}
                onDownloadClick={() => setDownloaded(!downloaded)}
                onShareClick={handleShare}
                onBack={() => window.history.back()}
                slides={[
                    {
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content',
                        videoSrc: '/asset-manager/ivi/ios/files/video/trailer.mp4',
                    },
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_a4e3c5cdaf844cedb19a5eadeb372c09/content' },
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_8f9037519ee14de0b59f3e4a4dad2a90/content' },
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_c1620cf4fed04be0a94d13fa3486bf4a/content' },
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_cf6640b7c4754f31957b09df1c051f21/content' },
                ]}
                videoSrc="/asset-manager/ivi/ios/files/video/trailer.mp4"
                posterSrc="/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content"
                progress={30}
            />

            <CandidateTitleBentoOverview
                title="Shogun"
                meta={['2024', '1\u00A0season', '60\u00A0min per episode']}
                age="18+"
                genres={['Drama', 'History', 'Adventure']}
                watchLabel="Watch"
                watchSubtitle={`Season\u00A0${current.season}, episode\u00A0${current.episode}`}
                ratingsTitle="Ratings"
                ratings={[
                    { source: 'ivi', rating: 8.9, caption: 'ivi', votes: '12.4K\u00A0ratings' },
                    { source: 'imdb', rating: 8.6, caption: 'IMDb' },
                    { source: 'kinopoisk', rating: 8.0, caption: 'Kinopoisk' },
                ]}
                listLabel="Add to list"
                listActiveLabel="In list"
                downloadLabel="Download"
                downloadActiveLabel="Downloaded"
                shareLabel="Share"
                rateLabel="Rate"
                ratedLabel={`Rated\u00A0${score}`}
                ratePickerTitle="Your rating"
                inList={inList}
                onListChange={setInList}
                downloaded={downloaded}
                onDownloadChange={setDownloaded}
                score={score as 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10}
                onScoreChange={setScore}
                onShare={handleShare}
                onWatch={handleWatch}
            />

            <CandidateTitleBentoEpisodes
                title="Seasons and episodes"
                seasonsAriaLabel="Seasons"
                emptyText="Season 2 is in production"
                activeIndex={seasonIndex}
                onSeasonChange={setSeasonIndex}
                currentEpisodeId={`s${current.season}e${current.episode}`}
                onEpisodeClick={(season, episode) =>
                    setCurrent({
                        season: Number(season.id.slice(1)),
                        episode: season.episodes.findIndex((item) => item.id === episode.id) + 1,
                    })
                }
                seasons={[
                    {
                        id: 's1',
                        title: 'Season 1',
                        countText: '10\u00A0episodes',
                        episodes: [
                            {
                                id: 's1e1',
                                title: '1. Anjin',
                                duration: '1\u00A0h 10\u00A0min',
                                posterUrl: '/api/v0/assets/by-global-id/gid_asset_4d52671822234142a2cc8a3fb2191870/content',
                            },
                            {
                                id: 's1e2',
                                title: '2. Servants of Two Masters',
                                duration: '58\u00A0min',
                                posterUrl: '/api/v0/assets/by-global-id/gid_asset_a4e3c5cdaf844cedb19a5eadeb372c09/content',
                            },
                            {
                                id: 's1e3',
                                title: '3. Tomorrow Is Tomorrow',
                                duration: '54\u00A0min',
                                posterUrl: '/api/v0/assets/by-global-id/gid_asset_d3f7b6c0fa14460da9a4f0d7678461ea/content',
                            },
                            {
                                id: 's1e4',
                                title: '4. The Eightfold Fence',
                                duration: '55\u00A0min',
                                posterUrl: '/api/v0/assets/by-global-id/gid_asset_8f9037519ee14de0b59f3e4a4dad2a90/content',
                            },
                            {
                                id: 's1e5',
                                title: '5. Broken to the Fist',
                                duration: '1\u00A0h 1\u00A0min',
                                posterUrl: '/api/v0/assets/by-global-id/gid_asset_4e9be9d3e7e4476b981925c6ee13a1ca/content',
                            },
                            {
                                id: 's1e6',
                                title: '6. Ladies of the Willow World',
                                duration: '57\u00A0min',
                                posterUrl: '/api/v0/assets/by-global-id/gid_asset_c1620cf4fed04be0a94d13fa3486bf4a/content',
                            },
                            {
                                id: 's1e7',
                                title: '7. A Stick of Time',
                                duration: '54\u00A0min',
                                posterUrl: '/api/v0/assets/by-global-id/gid_asset_4ee63c61f83d4094859df5bf135198bc/content',
                            },
                            {
                                id: 's1e8',
                                title: '8. The Abyss of Life',
                                duration: '59\u00A0min',
                                posterUrl: '/api/v0/assets/by-global-id/gid_asset_cf6640b7c4754f31957b09df1c051f21/content',
                            },
                            {
                                id: 's1e9',
                                title: '9. Crimson Sky',
                                duration: '57\u00A0min',
                                posterUrl: '/api/v0/assets/by-global-id/gid_asset_1642df60cde344d8b477838b2db38238/content',
                            },
                            {
                                id: 's1e10',
                                title: '10. A Dream of a Dream',
                                duration: '1\u00A0h 3\u00A0min',
                                posterUrl: '/api/v0/assets/by-global-id/gid_asset_35a3534e39404854b7801c40b335b7d0/content',
                            },
                        ],
                    },
                    { id: 's2', title: 'Season 2', episodes: [] },
                ]}
            />

            <CandidateTitleBentoAbout
                synopsisTitle="Synopsis"
                synopsis="Japan, 1600. Lord Yoshii Toranaga is fighting for his life as his enemies on the Council of Regents unite against him. When a mysterious European ship is found marooned near a fishing village, its English pilot, John Blackthorne, brings secrets that could tip the scales of power. Their fates are tied to their translator, Toda Mariko, a noblewoman and the last of a disgraced line."
                moreLabel="More"
                lessLabel="Less"
                castTitle="Cast and crew"
                people={[
                    {
                        name: 'Hiroyuki',
                        surname: 'Sanada',
                        role: 'Toranaga',
                        photoUrl: '/api/v0/assets/by-global-id/gid_asset_fe7914674ef94067b16bac8fe4a5cb7e/content',
                    },
                    {
                        name: 'Cosmo',
                        surname: 'Jarvis',
                        role: 'Blackthorne',
                        photoUrl: '/api/v0/assets/by-global-id/gid_asset_7c6610f5bfa54f58b74282676aab4b32/content',
                    },
                    {
                        name: 'Anna',
                        surname: 'Sawai',
                        role: 'Mariko',
                        photoUrl: '/api/v0/assets/by-global-id/gid_asset_b945862f7c5a4decaad19664c4e2db32/content',
                    },
                    {
                        name: 'Tadanobu',
                        surname: 'Asano',
                        role: 'Yabushige',
                        photoUrl: '/api/v0/assets/by-global-id/gid_asset_1a9c7c6d953c4245b3c5385ca68462e6/content',
                    },
                    {
                        name: 'Takehiro',
                        surname: 'Hira',
                        role: 'Ishido',
                        photoUrl: '/api/v0/assets/by-global-id/gid_asset_ba1e18be96ed4b9f85b2907d9cf63b56/content',
                    },
                    { name: 'Justin', surname: 'Marks', role: 'Creator' },
                ]}
                factsTitle="Facts"
                facts={[
                    { label: 'Country', value: 'USA' },
                    { label: 'Director', value: 'Jonathan van Tulleken' },
                    { label: 'Audio', value: 'English, Japanese' },
                    { label: 'Subtitles', value: 'English, Japanese' },
                ]}
                qualities={['4k', 'hdr']}
            />

            <CandidateTitleBentoSimilar
                header="Similar titles"
                onPosterClick={(poster) => handleSimilarClick(poster.title)}
                posters={[
                    {
                        title: 'Squid Game',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content',
                        textBadgeText: 'Hit',
                        textBadgeVariant: 'brand',
                    },
                    {
                        title: 'Succession',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content',
                    },
                    {
                        title: 'Severance',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content',
                    },
                    {
                        title: 'Oldboy',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_41a48446df7f43e2a68b00d75d570a72/content',
                    },
                    {
                        title: 'The Godfather Part II',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_0c56ecfcf1b74bc4b2ebabe622281c98/content',
                    },
                    {
                        title: 'Parasite',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content',
                    },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { TitleDetailBentoScreen };
