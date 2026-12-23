import { useEffect, useState } from 'react';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateTitleOverviewBento } from './components/CandidateTitleOverviewBento';
import { CandidateTitleStoryBento } from './components/CandidateTitleStoryBento';
import { CandidateTitleEpisodesTile } from './components/CandidateTitleEpisodesTile';
import { CandidateSimilarTitlesTile } from './components/CandidateSimilarTitlesTile';

type DownloadState = 'idle' | 'downloading' | 'downloaded';

const PLAYBACK_TICK_MS = 500;
const DOWNLOAD_MS = 2500;
const SHARE_CONFIRMATION_MS = 2000;

const SLIDES = [
    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_312fd29ec9b44446896b09da5f393655/content' },
    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_af039aa6dc30416e8f708bcd990fc5a0/content' },
    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_9df12993c00e447b836fa8d52ba257a2/content' },
    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_830938206e044c2c8e466b47b908cdfa/content' },
    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_3842dfc098dc4e49b6d7b39d6f3b3c5e/content' },
];

const SEASONS = [
    { id: 's1', title: 'Season 1' },
    { id: 's2', title: 'Season 2' },
];

// The library has stills for season 1, episodes 1 to 8. The other episodes use further Severance artwork.
const EPISODES = [
    [
        { id: 's1e1', title: '1. Good News About Hell', duration: '57\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_312dde3d047341c69b67e37234716aba/content' },
        { id: 's1e2', title: '2. Half Loop', duration: '53\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_7cd2ed404e0c456880c1ee8d58926884/content' },
        { id: 's1e3', title: '3. In Perpetuity', duration: '56\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_aef7f77deb4d4683ad90d15d99d05ca8/content' },
        { id: 's1e4', title: '4. The You You Are', duration: '46\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_ae4e5107048c4f9c89b15e729c33977e/content' },
        { id: 's1e5', title: '5. The Grim Barbarity of Optics and Design', duration: '44\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_c8f626a73f9e4f91a220563e7de783fa/content' },
        { id: 's1e6', title: '6. Hide and Seek', duration: '42\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_c7ef3b77110d4839b6d4d0808abdae7e/content' },
        { id: 's1e7', title: '7. Defiant Jazz', duration: '45\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_9061655cf26e475793be0b7f21526b85/content' },
        { id: 's1e8', title: "8. What's for Dinner?", duration: '43\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_c1f44c0130244d4081c82dc9363007e6/content' },
        { id: 's1e9', title: '9. The We We Are', duration: '40\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_1c1b6df64f3d4d509092aae80f1ffee0/content' },
    ],
    [
        { id: 's2e1', title: '1. Hello, Ms. Cobel', duration: '48\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_937aec45561243b8b44effed6785c160/content' },
        { id: 's2e2', title: '2. Goodbye, Mrs. Selvig', duration: '49\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_c7ef3b77110d4839b6d4d0808abdae7e/content' },
        { id: 's2e3', title: '3. Who Is Alive?', duration: '50\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_c1f44c0130244d4081c82dc9363007e6/content' },
        { id: 's2e4', title: "4. Woe's Hollow", duration: '50\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_3842dfc098dc4e49b6d7b39d6f3b3c5e/content' },
        { id: 's2e5', title: "5. Trojan's Horse", duration: '47\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_830938206e044c2c8e466b47b908cdfa/content' },
        { id: 's2e6', title: '6. Attila', duration: '48\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_9061655cf26e475793be0b7f21526b85/content' },
        { id: 's2e7', title: '7. Chikhai Bardo', duration: '50\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_af039aa6dc30416e8f708bcd990fc5a0/content' },
        { id: 's2e8', title: '8. Sweet Vitriol', duration: '37\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_c8f626a73f9e4f91a220563e7de783fa/content' },
        { id: 's2e9', title: '9. The After Hours', duration: '48\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_ae4e5107048c4f9c89b15e729c33977e/content' },
        { id: 's2e10', title: '10. Cold Harbor', duration: '1\u00a0h 16\u00a0min', imageSrc: '/api/v0/assets/by-global-id/gid_asset_1c1b6df64f3d4d509092aae80f1ffee0/content' },
    ],
];

/**
 * ## Page: Title detail, bento layout
 *
 * The series "Severance": the design system player on top, then one bento grid of four sections.
 * The list mark, playback, download, sharing, score, season and current episode are page state.
 */
function TitleDetailBentoScreen() {
    const [inList, setInList] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [progress, setProgress] = useState(30);
    const [downloadState, setDownloadState] = useState<DownloadState>('idle');
    const [shared, setShared] = useState(false);
    const [userScore, setUserScore] = useState(0);
    const [seasonIndex, setSeasonIndex] = useState(0);
    const [currentEpisode, setCurrentEpisode] = useState({ id: 's1e1', season: 1, number: 1 });

    useEffect(() => {
        if (!playing) return undefined;
        const timer = setInterval(() => setProgress((value) => Math.min(100, value + 0.5)), PLAYBACK_TICK_MS);
        return () => clearInterval(timer);
    }, [playing]);

    useEffect(() => {
        if (progress >= 100) setPlaying(false);
    }, [progress]);

    useEffect(() => {
        if (downloadState !== 'downloading') return undefined;
        const timer = setTimeout(() => setDownloadState('downloaded'), DOWNLOAD_MS);
        return () => clearTimeout(timer);
    }, [downloadState]);

    useEffect(() => {
        if (!shared) return undefined;
        const timer = setTimeout(() => setShared(false), SHARE_CONFIRMATION_MS);
        return () => clearTimeout(timer);
    }, [shared]);

    const toggleWatch = () => {
        if (!playing && progress >= 100) setProgress(0);
        setPlaying(!playing);
    };

    const sharePage = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setShared(true);
        } catch {
            setShared(false);
        }
    };

    const selectEpisode = (id: string) => {
        const index = EPISODES[seasonIndex].findIndex((episode) => episode.id === id);
        if (index >= 0) setCurrentEpisode({ id, season: seasonIndex + 1, number: index + 1 });
    };

    return (
        <>
            <PlayerAndActions
                statusBarLayout="compact"
                variant="series"
                isFavorite={inList}
                onFavoriteClick={() => setInList(!inList)}
                onDownloadClick={() => setDownloadState(downloadState === 'idle' ? 'downloading' : 'idle')}
                onShareClick={sharePage}
                onBack={() => window.history.back()}
                slides={SLIDES}
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_312fd29ec9b44446896b09da5f393655/content"
                autoPlay={false}
                progress={progress}
            />

            <CandidateTitleOverviewBento
                title="Severance"
                year="2022"
                duration={'2\u00a0seasons · 50\u00a0min'}
                ageRating="18+"
                genres={['Drama', 'Sci-fi', 'Thriller']}
                watchLabel={playing ? 'Pause' : 'Watch'}
                watchSubtitle={`Season ${currentEpisode.season}, episode ${currentEpisode.number}`}
                playing={playing}
                onWatch={toggleWatch}
                ratingsTitle="Ratings"
                rating={8.9}
                ratingText="8.9"
                ratingSource="ivi"
                ratingSourceTitle="ivi"
                voteCountText="12,480 ratings"
                otherRatings={[
                    { title: 'IMDb', value: '8.7' },
                    { title: 'Kinopoisk', value: '8.2' },
                ]}
                userScore={userScore}
                userScoreLabel="Your rating"
                onRate={setUserScore}
                inList={inList}
                onListChange={setInList}
                addToListLabel="Add to list"
                inListLabel="Added"
                downloadState={downloadState}
                onDownloadChange={setDownloadState}
                downloadLabel="Download"
                downloadingLabel="Downloading"
                downloadedLabel="Downloaded"
                shared={shared}
                onShare={sharePage}
                shareLabel="Share"
                sharedLabel="Link copied"
                rateLabel="Rate"
                ratedLabel="Rated"
                scorePickerTitle="Rate Severance"
                closeAriaLabel="Close"
                actionsAriaLabel="Actions"
            />

            <CandidateTitleStoryBento
                synopsisTitle="Synopsis"
                synopsis="Mark Scout leads a team at Lumon Industries whose employees have had their memories surgically divided between work and home. At the office they know nothing about their families, and at home they remember nothing about their jobs. When a former colleague finds Mark outside work with a warning, he starts to question what Lumon really does, and both halves of his life begin looking for the truth."
                moreLabel="More"
                lessLabel="Less"
                castTitle="Cast and crew"
                people={[
                    { name: 'Dan Erickson', role: 'Creator', imageSrc: '/api/v0/assets/by-global-id/gid_asset_c7d1da713b5344bf9f76afcea3b4c2e3/content' },
                    { name: 'Adam Scott', role: 'Mark Scout', imageSrc: '/api/v0/assets/by-global-id/gid_asset_f04b9642ba0c4adf9c502b86d4179dc8/content' },
                    { name: 'Britt Lower', role: 'Helly R.', imageSrc: '/api/v0/assets/by-global-id/gid_asset_1759604780e64b0083ac9766c7daaab4/content' },
                    { name: 'Tramell Tillman', role: 'Seth Milchick', imageSrc: '/api/v0/assets/by-global-id/gid_asset_b3df8f843fc241e8b89640726dd9e4dd/content' },
                    { name: 'Zach Cherry', role: 'Dylan G.', imageSrc: '/api/v0/assets/by-global-id/gid_asset_9626c3c0ffd5462f8ac86c0ffbc6cbab/content' },
                ]}
                castMoreLabel="Show all"
                castLessLabel="Show less"
                factsTitle="Facts"
                facts={[
                    { label: 'Country', value: 'USA' },
                    { label: 'Director', value: 'Ben Stiller, Aoife McArdle' },
                    { label: 'Audio', value: 'English, Russian' },
                    { label: 'Subtitles', value: 'English, Russian, Spanish' },
                ]}
                qualities={['4k', 'hdr']}
            />

            <CandidateTitleEpisodesTile
                title="Seasons and episodes"
                seasons={SEASONS}
                activeIndex={seasonIndex}
                onSeasonChange={setSeasonIndex}
                episodes={EPISODES[seasonIndex]}
                currentEpisodeId={currentEpisode.id}
                onEpisodeSelect={selectEpisode}
                emptyText="No episodes yet"
                tabsAriaLabel="Seasons"
            />

            <CandidateSimilarTitlesTile
                title="Similar titles"
                posters={[
                    { title: 'Fallout', textBadgeText: 'Hit', textBadgeVariant: 'brand', imageSrc: '/api/v0/assets/by-global-id/gid_asset_c9b1c0f6167e42fea51c37e119ea2d94/content' },
                    { title: 'The Last of Us', imageSrc: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content' },
                    { title: 'Succession', imageSrc: '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content' },
                    { title: 'The Penguin', textBadgeText: 'Exclusive', textBadgeVariant: 'info', imageSrc: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content' },
                    { title: 'Wednesday', imageSrc: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content' },
                    { title: 'The Bear', imageSrc: '/api/v0/assets/by-global-id/gid_asset_c93a83a506fa4ea69b8efacc0bf5dffb/content' },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { TitleDetailBentoScreen };
