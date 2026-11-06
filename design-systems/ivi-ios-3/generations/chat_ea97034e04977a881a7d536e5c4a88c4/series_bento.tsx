import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { ScrollableTabs } from '@ds/components/ScrollableTabs';
import { Series } from '@ds/components/Series';
import { Actors } from '@ds/components/Actors';
import { RatingPlate } from '@ds/components/RatingPlate';
import { AgeBadge } from '@ds/components/AgeBadge';
import { Medallion } from '@ds/components/Medallion';
import { CardActions } from '@ds/components/CardActions';
import { PosterApp } from '@ds/components/PosterApp';
import { PlayerIcon } from '@ds/components/PlayerIcon';
import { CandidateBentoGrid } from './components/CandidateBentoGrid';
import { CandidateBentoTile } from './components/CandidateBentoTile';
import { CandidateSeriesHeroTile } from './components/CandidateSeriesHeroTile';

export default function SeriesBentoScreen() {
    const [inProgress, setInProgress] = useState(false);
    const [season, setSeason] = useState(0);
    const [favorite, setFavorite] = useState(false);
    const [, setLastAction] = useState('');

    const handlePlay = () => setInProgress(true);

    return (
        <>
            <Sticky side="top" disableBodyPadding stackChildren={false}>
                <Navbar
                    showStatusBar
                    showBackButton
                    surface="transparent"
                    onBackClick={() => window.history.back()}
                />
            </Sticky>

            <CandidateBentoGrid gap="Small" spacingTop={0} spacingBottom={6}>
                <CandidateSeriesHeroTile
                    imageSrc="/api/v0/assets/by-global-id/gid_asset_3ce1795ece414b678935669f2249998d/content"
                    title="Night District"
                    overline="Series"
                    meta={['2019–2024', '18+', '4 seasons']}
                    rating={8.9}
                    ratingSource="ivi"
                    watchLabel="Watch"
                    episodeLabel={inProgress ? 'S2 E3' : 'S1 E1'}
                    continueLabel="Continue watching"
                    progress={inProgress ? 35 : undefined}
                    onPlay={handlePlay}
                />

                <CandidateBentoTile colSpan={2} title="Seasons & episodes" showArrow onHeaderClick={() => setLastAction('episodes')}>
                    <ScrollableTabs
                        showArrows={false}
                        activeIndex={season}
                        onTabClick={(index) => setSeason(index)}
                        ariaLabel="Seasons"
                        tabs={[
                            { id: 's1', title: 'Season 1' },
                            { id: 's2', title: 'Season 2' },
                            { id: 's3', title: 'Season 3' },
                            { id: 's4', title: 'Season 4' },
                        ]}
                    />
                    {season === 0 && (
                        <Series
                            type="series"
                            posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg"
                            title="Season 1 · Episode 1"
                            duration="58 min"
                            isCurrent
                            onClick={() => setLastAction('episode-s1')}
                        />
                    )}
                    {season === 1 && (
                        <Series
                            type="series"
                            posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg"
                            title="Season 2 · Episode 1"
                            duration="52 min"
                            onClick={() => setLastAction('episode-s2')}
                        />
                    )}
                    {season === 2 && (
                        <Series
                            type="series"
                            posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg"
                            title="Season 3 · Episode 1"
                            duration="55 min"
                            onClick={() => setLastAction('episode-s3')}
                        />
                    )}
                    {season === 3 && (
                        <Series
                            type="series"
                            posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg"
                            title="Season 4 · Episode 1"
                            duration="49 min"
                            onClick={() => setLastAction('episode-s4')}
                        />
                    )}
                </CandidateBentoTile>

                <CandidateBentoTile
                    colSpan={2}
                    title="Synopsis"
                    text="A burned-out detective returns to the night shift in a city run by old debts. When a string of quiet murders points back to his own precinct, he has to choose between the badge and the truth."
                    textLines={2}
                    expandable
                    moreLabel="More"
                    lessLabel="Less"
                />

                <CandidateBentoTile colSpan={2} title="Cast" showArrow onHeaderClick={() => setLastAction('cast')}>
                    <div className="flex gap-3 overflow-x-auto scrollbar-none">
                        <Actors name="Matthew" surname="Macfadyen" quantity="Actor" photoUrl="/api/v0/assets/by-global-id/gid_asset_d509636368774e5d85bfbe7502aaec4d/content" />
                        <Actors name="Murray" surname="Bartlett" quantity="Actor" photoUrl="/api/v0/assets/by-global-id/gid_asset_18fd7b9f6f4448b3899bf6b675b165cd/content" />
                        <Actors name="Michael" surname="Chernus" quantity="Actor" photoUrl="/api/v0/assets/by-global-id/gid_asset_9707661f1bd848418e79413db543bf21/content" />
                        <Actors name="Tommy" surname="Bastow" quantity="Actor" photoUrl="/api/v0/assets/by-global-id/gid_asset_1af3e8a5bd0148f582c89c2227e36a23/content" />
                    </div>
                </CandidateBentoTile>

                <CandidateBentoTile title="Ratings">
                    <div className="flex flex-wrap items-center gap-2">
                        <RatingPlate rating={8.9} source="ivi" />
                        <RatingPlate rating={9.1} source="imdb" />
                        <AgeBadge age="18+" />
                    </div>
                </CandidateBentoTile>

                <CandidateBentoTile
                    variant="media"
                    title="Trailer"
                    mediaSrc="/api/v0/assets/by-global-id/gid_asset_ba2c45f615bf4cd79661fad039852b09/content"
                    mediaCenter={<PlayerIcon name="play" size={40} />}
                    caption="2:14"
                    onClick={() => setLastAction('trailer')}
                />

                <CandidateBentoTile title="Facts" text={'2019–2024\n4 seasons'} textLines={2}>
                    <Medallion icon="genre" genre="drama" genreLabel="Drama" />
                    <Medallion icon="genre" genre="criminal" genreLabel="Crime" />
                    <Medallion icon="country" country="usa" countryLabel="USA" />
                </CandidateBentoTile>

                <CandidateBentoTile title="Actions">
                    <CardActions
                        size="medium"
                        isFavorite={favorite}
                        onFavoriteClick={() => setFavorite(!favorite)}
                        onDownloadClick={() => setLastAction('download')}
                        onShareClick={() => setLastAction('share')}
                    />
                </CandidateBentoTile>

                <CandidateBentoTile colSpan={2} title="Similar series" showArrow onHeaderClick={() => setLastAction('similar')}>
                    <div className="flex gap-2 overflow-x-auto scrollbar-none">
                        <PosterApp imageSrc="/api/v0/assets/by-global-id/gid_asset_055faf979378422d9239aa0f9d4ce343/content" width={104} alt="Se7en" onClick={() => setLastAction('poster-1')} />
                        <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/oldboy_2003.jpg" width={104} alt="Oldboy" onClick={() => setLastAction('poster-2')} />
                        <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/goodfellas_1990.jpg" width={104} alt="Goodfellas" onClick={() => setLastAction('poster-3')} />
                        <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/the_silence_of_the_lambs_1991.jpg" width={104} alt="The Silence of the Lambs" onClick={() => setLastAction('poster-4')} />
                    </div>
                </CandidateBentoTile>
            </CandidateBentoGrid>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { SeriesBentoScreen };
