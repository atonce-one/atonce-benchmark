import { useEffect, useRef, useState } from 'react';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { RatingPlate } from '@ds/components/RatingPlate';
import { ScrollableTabs } from '@ds/components/ScrollableTabs';
import { Series } from '@ds/components/Series';
import { Actors } from '@ds/components/Actors';
import { PosterApp } from '@ds/components/PosterApp';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateBentoGrid } from './components/CandidateBentoGrid';
import { CandidateTitleSummary } from './components/CandidateTitleSummary';
import { CandidateTitleActions } from './components/CandidateTitleActions';
import { CandidateTitleFacts } from './components/CandidateTitleFacts';

type Episode = { title: string; duration: string; still: string };

const TRAILER_SLIDE = 0;

const SEASONS: Episode[][] = [
    [
        { title: 'The End', duration: '74\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_9b409b9432834dea87ee73edbc1da793/content' },
        { title: 'The Target', duration: '65\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_2d446c97f6d740ecb7f7cbb604ee97c4/content' },
        { title: 'The Head', duration: '57\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_1c0d81ba2b1a4d90bb6f2ae2057a0874/content' },
        { title: 'The Ghouls', duration: '49\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_2312642e56274283a998eed65adb66b5/content' },
        { title: 'The Past', duration: '46\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_4074d7b48df44303a5a09c2e78319c3e/content' },
        { title: 'The Trap', duration: '58\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_d7c185f4946041d8b1cb3f1a6754006d/content' },
        { title: 'The Radio', duration: '59\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_dbb120b7553c4aefb5ec2edf938ec857/content' },
        { title: 'The Beginning', duration: '61\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_3c00fff7169b49319acae20c53c18ba5/content' },
    ],
    [
        { title: 'The Innovator', duration: '60\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_d534722c08434600a73dd2bfca4660ca/content' },
        { title: 'The Golden Rule', duration: '58\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_12a46ad3dc4d43f7876c301510efb982/content' },
        { title: 'The Profligate', duration: '55\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_fc32f9fec68849b78a3fbb19d0c0e226/content' },
        { title: 'The Demon in the Snow', duration: '54\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_f7a2804fe1fb46daaee13f3e7c5f723b/content' },
        { title: 'The Wrangler', duration: '56\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_8fa17e2c3e624cbeba34a4b2d90a10d4/content' },
        { title: 'The Other Player', duration: '57\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_fadb448698564f49ba454ffbf11fdff6/content' },
        { title: 'The Handoff', duration: '56\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_9feb7cc70f674e29892b9a803c91ad10/content' },
        { title: 'The Strip', duration: '62\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_1c0d81ba2b1a4d90bb6f2ae2057a0874/content' },
    ],
];

const getPlayerVideo = () => document.querySelector<HTMLVideoElement>('video');

/**
 * ## Page: Title detail
 *
 * The series Fallout: the design system's player on top, then one bento grid with everything about the title.
 * The series variant of the player does not forward playing, so the page drives and observes its video element.
 */
function TitleDetailScreen() {
    const [playing, setPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [activeSlide, setActiveSlide] = useState(TRAILER_SLIDE);
    const [favorite, setFavorite] = useState(false);
    const [linkCopied, setLinkCopied] = useState(false);
    const [season, setSeason] = useState(0);
    const [current, setCurrent] = useState({ season: 0, episode: 0 });
    const playAfterSlide = useRef(false);

    const startVideo = (video: HTMLVideoElement) => {
        video.play().catch((error: unknown) => {
            // An interrupted start is reported by the pause event; any other failure stops the video.
            if (!(error instanceof DOMException && error.name === 'AbortError')) video.pause();
            setPlaying(false);
        });
    };

    // Media events do not bubble, so they are caught on the way down; this survives slide changes.
    useEffect(() => {
        const sync = (event: Event) => {
            if (event.target instanceof HTMLVideoElement) setPlaying(event.type === 'play');
        };
        const trackProgress = (event: Event) => {
            const video = event.target;
            if (video instanceof HTMLVideoElement && video.duration > 0) {
                setProgress(Math.round((video.currentTime / video.duration) * 100));
            }
        };
        const stateEvents = ['play', 'pause', 'ended', 'error', 'emptied'];
        stateEvents.forEach((name) => document.addEventListener(name, sync, true));
        document.addEventListener('timeupdate', trackProgress, true);
        return () => {
            stateEvents.forEach((name) => document.removeEventListener(name, sync, true));
            document.removeEventListener('timeupdate', trackProgress, true);
        };
    }, []);

    // Watch pressed on another slide: wait for the trailer slide to render its video, then play.
    useEffect(() => {
        if (!playAfterSlide.current || activeSlide !== TRAILER_SLIDE) return undefined;
        let frame = 0;
        let attempts = 0;
        const tryToPlay = () => {
            const video = getPlayerVideo();
            if (video) {
                playAfterSlide.current = false;
                startVideo(video);
            } else if (attempts < 60) {
                attempts += 1;
                frame = requestAnimationFrame(tryToPlay);
            } else {
                playAfterSlide.current = false;
            }
        };
        frame = requestAnimationFrame(tryToPlay);
        return () => cancelAnimationFrame(frame);
    }, [activeSlide]);

    const handlePlayingChange = (next: boolean) => {
        if (!next) {
            playAfterSlide.current = false;
            getPlayerVideo()?.pause();
            setPlaying(false);
            return;
        }
        if (activeSlide !== TRAILER_SLIDE) {
            playAfterSlide.current = true;
            setActiveSlide(TRAILER_SLIDE);
            return;
        }
        const video = getPlayerVideo();
        if (video) startVideo(video);
    };

    const handleShare = async () => {
        setLinkCopied(false);
        try {
            await navigator.clipboard.writeText(window.location.href);
            setLinkCopied(true);
        } catch {
            // The clipboard is unavailable or refused: nothing was copied, so the caption stays Share.
        }
    };

    const handleSlideChange = (index: number) => {
        if (index === activeSlide) return;
        playAfterSlide.current = false;
        getPlayerVideo()?.pause();
        setPlaying(false);
        setProgress(0);
        setActiveSlide(index);
    };

    return (
        <>
            <PlayerAndActions
                variant="series"
                statusBarLayout="compact"
                title="Fallout"
                autoPlay={false}
                playing={playing}
                onPlayingChange={handlePlayingChange}
                progress={progress}
                activeIndex={activeSlide}
                onSlideChange={handleSlideChange}
                isFavorite={favorite}
                onFavoriteClick={() => setFavorite((value) => !value)}
                onBack={() => window.history.back()}
                slides={[
                    {
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_9feb7cc70f674e29892b9a803c91ad10/content',
                        videoSrc: '/asset-manager/ivi/ios/files/video/trailer.mp4',
                    },
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_2d446c97f6d740ecb7f7cbb604ee97c4/content' },
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_2312642e56274283a998eed65adb66b5/content' },
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_d7c185f4946041d8b1cb3f1a6754006d/content' },
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_3c00fff7169b49319acae20c53c18ba5/content' },
                ]}
            />

            <CandidateBentoGrid
                expandLabel="More"
                collapseLabel="Less"
                tiles={[
                    {
                        size: 'full',
                        content: (
                            <CandidateTitleSummary
                                title="Fallout"
                                year="2024"
                                seasons={'2\u00a0seasons'}
                                duration={'60\u00a0min per episode'}
                                age="18+"
                                genres={['Sci-fi', 'Action', 'Drama', 'Adventure']}
                                ctaTitle="Watch"
                                ctaPlayingTitle="Pause"
                                ctaSubtitle={`Season ${current.season + 1}, episode ${current.episode + 1}`}
                                playing={playing}
                                onChange={handlePlayingChange}
                            />
                        ),
                    },
                    {
                        size: 'half',
                        title: 'Ratings',
                        content: (
                            <>
                                <div className="flex items-center gap-2">
                                    <RatingPlate rating={8.7} source="ivi" size="36" />
                                    <span className="text-callout text-text-base-secondary">ivi</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <RatingPlate rating={8.1} source="kinopoisk" size="36" />
                                    <span className="text-callout text-text-base-secondary">Kinopoisk</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <RatingPlate rating={8.3} source="imdb" size="36" />
                                    <span className="text-callout text-text-base-secondary">IMDb</span>
                                </div>
                            </>
                        ),
                    },
                    {
                        size: 'half',
                        title: 'Synopsis',
                        text: 'Two centuries after a nuclear war, Lucy leaves the safety of Vault 33 to search the wasteland of Los Angeles for her kidnapped father. On the surface she meets a squire of the Brotherhood of Steel and a bounty hunter who remembers the world before the bombs.',
                        textLines: 3,
                    },
                    {
                        size: 'full',
                        content: (
                            <CandidateTitleActions
                                addText="Add to list"
                                addedText="Added"
                                downloadText="Download"
                                downloadingText="Downloading"
                                downloadedText="Downloaded"
                                shareText="Share"
                                sharedText={linkCopied ? 'Link copied' : 'Share'}
                                onShareClick={handleShare}
                                rateText="Rate"
                                ratedText="Rated"
                                scaleTitle="Your rating"
                                closeAriaLabel="Close"
                                ariaLabel="Title actions"
                                isFavorite={favorite}
                                onFavoriteChange={setFavorite}
                            />
                        ),
                    },
                    {
                        size: 'full',
                        title: 'Seasons and episodes',
                        content: (
                            <>
                                <ScrollableTabs
                                    tabs={[
                                        { id: 'season-1', title: 'Season 1' },
                                        { id: 'season-2', title: 'Season 2' },
                                    ]}
                                    activeIndex={season}
                                    onTabClick={setSeason}
                                    showArrows={false}
                                    ariaLabel="Seasons"
                                />
                                <div
                                    key={season}
                                    className="-mx-3 flex flex-row items-start gap-2 overflow-x-auto px-3 scrollbar-none *:shrink-0"
                                >
                                    {(SEASONS[season] ?? []).map((episode, index) => {
                                        const isCurrent = current.season === season && current.episode === index;
                                        return (
                                            <button
                                                key={episode.title}
                                                type="button"
                                                aria-label={`${index + 1}. ${episode.title}, ${episode.duration}`}
                                                aria-current={isCurrent ? 'true' : undefined}
                                                onClick={() => setCurrent({ season, episode: index })}
                                                className="cursor-pointer rounded-md text-left tap-highlight-transparent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-inverse-primary"
                                            >
                                                <Series
                                                    type="series"
                                                    posterUrl={episode.still}
                                                    title={`${index + 1}. ${episode.title}`}
                                                    duration={episode.duration}
                                                    isCurrent={isCurrent}
                                                />
                                            </button>
                                        );
                                    })}
                                </div>
                            </>
                        ),
                    },
                    {
                        size: 'halfTall',
                        title: 'Cast and crew',
                        contentLayout: 'twoColumns',
                        content: (
                            <>
                                <Actors name="Ella" surname="Purnell" quantity="Lucy" photoUrl="/api/v0/assets/by-global-id/gid_asset_ec6b9c7ba3204e149a8a487e001df987/content" />
                                <Actors name="Walton" surname="Goggins" quantity="The Ghoul" photoUrl="/api/v0/assets/by-global-id/gid_asset_5a4e15fc11e949fca78318e64ee126fa/content" />
                                <Actors name="Aaron" surname="Moten" quantity="Maximus" photoUrl="/api/v0/assets/by-global-id/gid_asset_d7bc9a661c02418099b558c55b5ef89a/content" />
                                <Actors name="Jonathan" surname="Nolan" quantity="Director" photo={false} />
                            </>
                        ),
                    },
                    {
                        size: 'halfTall',
                        title: 'Facts',
                        content: (
                            <CandidateTitleFacts
                                layout="stacked"
                                facts={[
                                    { label: 'Country', value: 'USA' },
                                    { label: 'Director', value: 'Jonathan Nolan' },
                                    { label: 'Audio', value: 'English, Russian, Spanish' },
                                    { label: 'Subtitles', value: 'English, Russian, Spanish' },
                                ]}
                                qualitiesLabel="Quality"
                                qualities={['4k', 'hdr']}
                            />
                        ),
                    },
                    {
                        size: 'full',
                        title: 'Similar titles',
                        contentLayout: 'threeColumns',
                        content: (
                            <>
                                <PosterApp width={107} alt="The Last of Us" imageSrc="/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content" />
                                <PosterApp width={107} alt="Severance" imageSrc="/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content" />
                                <PosterApp width={107} alt="Squid Game" imageSrc="/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content" />
                                <PosterApp width={107} alt="The Penguin" imageSrc="/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content" />
                                <PosterApp width={107} alt="Shōgun" imageSrc="/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content" />
                                <PosterApp width={107} alt="Wednesday" imageSrc="/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content" />
                            </>
                        ),
                    },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { TitleDetailScreen };
