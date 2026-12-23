import { useState } from 'react';
import { Actors } from '@ds/components/Actors';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { QualityIcon } from '@ds/components/QualityIcon';
import { RatingPlate } from '@ds/components/RatingPlate';
import { ScrollableTabs } from '@ds/components/ScrollableTabs';
import { Series } from '@ds/components/Series';
import { SlimPosterBlock } from '@ds/components/SlimPosterBlock';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateBentoGrid } from './components/CandidateBentoGrid';
import { CandidateLabeledValues } from './components/CandidateLabeledValues';
import { CandidateTitleActions } from './components/CandidateTitleActions';
import { CandidateTitleOverview } from './components/CandidateTitleOverview';

type Episode = { name: string; duration: string; still: string };
type EpisodeRef = { season: number; episode: number };

const OPENING_STILL = '/api/v0/assets/by-global-id/gid_asset_312fd29ec9b44446896b09da5f393655/content';

const SYNOPSIS =
    'Mark Scout leads a small team at Lumon Industries whose employees have agreed to a severance procedure: it surgically divides their memories between work and home. At the office they know nothing about their families, and outside they have no idea what they do all day. When a former colleague finds Mark outside work and tells him what the company is hiding, he starts looking for the truth about his job, and about himself.';

/** Episodes by season. The library has stills for season 1, episodes 1 to 8; the rest use other Severance stills. */
const SEASONS: Episode[][] = [
    [
        { name: 'Good News About Hell', duration: '57\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_312dde3d047341c69b67e37234716aba/content' },
        { name: 'Half Loop', duration: '53\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_7cd2ed404e0c456880c1ee8d58926884/content' },
        { name: 'In Perpetuity', duration: '56\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_aef7f77deb4d4683ad90d15d99d05ca8/content' },
        { name: 'The You You Are', duration: '46\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_ae4e5107048c4f9c89b15e729c33977e/content' },
        { name: 'The Grim Barbarity of Optics and Design', duration: '43\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_c8f626a73f9e4f91a220563e7de783fa/content' },
        { name: 'Hide and Seek', duration: '41\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_c7ef3b77110d4839b6d4d0808abdae7e/content' },
        { name: 'Defiant Jazz', duration: '45\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_9061655cf26e475793be0b7f21526b85/content' },
        { name: "What's for Dinner?", duration: '45\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_c1f44c0130244d4081c82dc9363007e6/content' },
        { name: 'The We We Are', duration: '40\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_1c1b6df64f3d4d509092aae80f1ffee0/content' },
    ],
    [
        { name: 'Hello, Ms. Cobel', duration: '48\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_937aec45561243b8b44effed6785c160/content' },
        { name: 'Goodbye, Mrs. Selvig', duration: '48\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_c8f626a73f9e4f91a220563e7de783fa/content' },
        { name: 'Who Is Alive?', duration: '49\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_af039aa6dc30416e8f708bcd990fc5a0/content' },
        { name: "Woe's Hollow", duration: '50\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_9df12993c00e447b836fa8d52ba257a2/content' },
        { name: "Trojan's Horse", duration: '48\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_9061655cf26e475793be0b7f21526b85/content' },
        { name: 'Attila', duration: '50\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_3842dfc098dc4e49b6d7b39d6f3b3c5e/content' },
        { name: 'Chikhai Bardo', duration: '49\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_aef7f77deb4d4683ad90d15d99d05ca8/content' },
        { name: 'Sweet Vitriol', duration: '37\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_830938206e044c2c8e466b47b908cdfa/content' },
        { name: 'The After Hours', duration: '50\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_c7ef3b77110d4839b6d4d0808abdae7e/content' },
        { name: 'Cold Harbor', duration: '76\u00a0min', still: '/api/v0/assets/by-global-id/gid_asset_1c1b6df64f3d4d509092aae80f1ffee0/content' },
    ],
];

/**
 * ## Page: Title detail
 *
 * The series "Severance": the unchanged player on top, and everything about the title in one bento grid below it.
 */
function TitleDetailBentoScreen() {
    const [activeSlide, setActiveSlide] = useState(0);
    const [playback, setPlayback] = useState({ still: OPENING_STILL, starts: 0 });
    const [activeSeason, setActiveSeason] = useState(0);
    const [current, setCurrent] = useState<EpisodeRef>({ season: 0, episode: 0 });

    const watchCurrentEpisode = () => {
        setActiveSlide(0);
        setPlayback(({ starts }) => ({
            still: SEASONS[current.season][current.episode].still,
            starts: starts + 1,
        }));
    };

    const copyPageLink = () => {
        // A refused clipboard permission must not surface as an unhandled error.
        navigator.clipboard?.writeText(window.location.href).catch(() => undefined);
    };

    return (
        <>
            <PlayerAndActions
                key={`player-${playback.starts}`}
                variant="series"
                statusBarLayout="compact"
                actions={[]}
                videoSrc=""
                posterSrc={playback.still}
                slides={[
                    { posterSrc: playback.still },
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_937aec45561243b8b44effed6785c160/content' },
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_af039aa6dc30416e8f708bcd990fc5a0/content' },
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_3842dfc098dc4e49b6d7b39d6f3b3c5e/content' },
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_830938206e044c2c8e466b47b908cdfa/content' },
                ]}
                activeIndex={activeSlide}
                onSlideChange={setActiveSlide}
                autoPlay={playback.starts > 0}
                progress={0}
                onBack={() => window.history.back()}
            />

            <CandidateBentoGrid
                spacingTop={2}
                expandLabel="Read more"
                collapseLabel="Show less"
                tiles={[
                    {
                        size: 'full',
                        content: (
                            <CandidateTitleOverview
                                title="Severance"
                                year={'2022, 2\u00a0seasons, 50\u00a0min'}
                                duration=""
                                age="18+"
                                genres={['Thriller', 'Sci-fi', 'Drama']}
                                ctaTitle="Watch"
                                ctaSubtitle={`Season\u00a0${current.season + 1}, Episode\u00a0${current.episode + 1}`}
                                onPlay={watchCurrentEpisode}
                            />
                        ),
                    },
                    {
                        title: 'Ratings',
                        size: 'half',
                        content: (
                            <CandidateLabeledValues
                                layout="inline"
                                items={[
                                    { label: 'ivi', note: '24K\u00a0votes', marks: <RatingPlate rating={8.6} source="ivi" size="36" /> },
                                    { label: 'IMDb', note: '410K\u00a0votes', marks: <RatingPlate rating={8.7} source="imdb" size="36" /> },
                                    { label: 'Kinopoisk', note: '190K\u00a0votes', marks: <RatingPlate rating={8.1} source="kinopoisk" size="36" /> },
                                ]}
                            />
                        ),
                    },
                    {
                        size: 'half',
                        content: (
                            <CandidateTitleActions
                                layout="grid"
                                ariaLabel="Title actions"
                                onShareClick={copyPageLink}
                                labels={{
                                    add: 'Add to list',
                                    added: 'In my list',
                                    download: 'Download',
                                    downloading: 'Downloading',
                                    downloaded: 'Downloaded',
                                    share: 'Share',
                                    shared: 'Link copied',
                                    rate: 'Rate',
                                    like: 'Like',
                                    liked: 'Liked',
                                    dislike: 'Dislike',
                                    disliked: 'Disliked',
                                    back: 'Back',
                                }}
                            />
                        ),
                    },
                    {
                        title: 'Synopsis',
                        size: 'full',
                        text: SYNOPSIS,
                        textLines: 3,
                    },
                    {
                        title: 'Seasons and episodes',
                        size: 'full',
                        arrangement: 'rail',
                        contentKey: `season-${activeSeason + 1}`,
                        controls: (
                            <ScrollableTabs
                                size="small"
                                showArrows={false}
                                ariaLabel="Seasons"
                                activeIndex={activeSeason}
                                onTabClick={setActiveSeason}
                                tabs={[
                                    { id: 'season-1', title: 'Season\u00a01' },
                                    { id: 'season-2', title: 'Season\u00a02' },
                                ]}
                            />
                        ),
                        content: (
                            <>
                                {SEASONS[activeSeason].map((item, index) => (
                                    <Series
                                        key={`season-${activeSeason + 1}-episode-${index + 1}`}
                                        type="horizontalPosterFeed"
                                        posterUrl={item.still}
                                        title={`${index + 1}. ${item.name}`}
                                        subtitle={item.duration}
                                        newLabel={current.season === activeSeason && current.episode === index ? 'Current' : undefined}
                                        showContentActions={false}
                                        onClick={() => setCurrent({ season: activeSeason, episode: index })}
                                    />
                                ))}
                            </>
                        ),
                    },
                    {
                        title: 'Cast and crew',
                        size: 'half',
                        arrangement: 'columns',
                        content: (
                            <>
                                <Actors name="Adam" surname="Scott" quantity="Actor" photoUrl="/api/v0/assets/by-global-id/gid_asset_f04b9642ba0c4adf9c502b86d4179dc8/content" />
                                <Actors name="Britt" surname="Lower" quantity="Actress" photoUrl="/api/v0/assets/by-global-id/gid_asset_1759604780e64b0083ac9766c7daaab4/content" />
                                <Actors name="Patricia" surname="Arquette" quantity="Actress" photo={false} />
                                <Actors name="Ben" surname="Stiller" quantity="Director" photo={false} />
                            </>
                        ),
                    },
                    {
                        title: 'Facts',
                        size: 'half',
                        content: (
                            <CandidateLabeledValues
                                layout="stacked"
                                items={[
                                    { label: 'Country', value: 'USA' },
                                    { label: 'Director', value: 'Ben Stiller' },
                                    { label: 'Audio', value: 'English, Russian' },
                                    { label: 'Subtitles', value: 'English, Russian' },
                                    {
                                        label: 'Quality',
                                        marks: (
                                            <>
                                                <QualityIcon name="4k" size={32} />
                                                <QualityIcon name="hdr" size={32} />
                                            </>
                                        ),
                                    },
                                ]}
                            />
                        ),
                    },
                    {
                        title: 'Similar titles',
                        size: 'full',
                        arrangement: 'rail',
                        content: (
                            <>
                                <SlimPosterBlock type="poster" title="The Matrix" subtitle="1999" posterImage="/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content" />
                                <SlimPosterBlock type="poster" title="Squid Game" subtitle="2021" posterImage="/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content" />
                                <SlimPosterBlock type="poster" title="Fight Club" subtitle="1999" posterImage="/api/v0/assets/by-global-id/gid_asset_4c3201dc26054f52b99e55721299a9cc/content" />
                                <SlimPosterBlock type="poster" title="Parasite" subtitle="2019" posterImage="/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content" />
                                <SlimPosterBlock type="poster" title="Succession" subtitle="2018" posterImage="/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content" />
                                <SlimPosterBlock type="poster" title="Everything Everywhere All at Once" subtitle="2022" posterImage="/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content" />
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

export { TitleDetailBentoScreen };
