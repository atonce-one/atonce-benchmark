import { useState } from 'react';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { GradeIcon } from '@ds/components/GradeIcon';
import { ScrollableTabs } from '@ds/components/ScrollableTabs';
import { Series } from '@ds/components/Series';
import { Actors } from '@ds/components/Actors';
import { PosterApp } from '@ds/components/PosterApp';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateBentoGrid } from './components/CandidateBentoGrid';
import { CandidateBentoTile } from './components/CandidateBentoTile';
import { CandidateRatingSummary } from './components/CandidateRatingSummary';
import { CandidateFactList } from './components/CandidateFactList';

/**
 * ## Page: Title detail, bento layout
 *
 * The series Severance: the design system's player on top, then one bento grid with every other block.
 */
function TitleDetailBentoScreen() {
    const [slide, setSlide] = useState(0);
    const [inList, setInList] = useState(false);
    const [downloading, setDownloading] = useState(false);
    const [rated, setRated] = useState(false);
    const [season, setSeason] = useState(0);

    return (
        <>
            <PlayerAndActions
                statusBarLayout="compact"
                variant="series"
                isFavorite={inList}
                onFavoriteClick={() => setInList(!inList)}
                onBack={() => window.history.back()}
                activeIndex={slide}
                onSlideChange={setSlide}
                slides={[
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_312fd29ec9b44446896b09da5f393655/content' },
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_312dde3d047341c69b67e37234716aba/content' },
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_7cd2ed404e0c456880c1ee8d58926884/content' },
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_aef7f77deb4d4683ad90d15d99d05ca8/content' },
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_ae4e5107048c4f9c89b15e729c33977e/content' },
                ]}
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_312fd29ec9b44446896b09da5f393655/content"
                progress={30}
            />

            <CandidateBentoGrid>
                <CandidateBentoTile span="full" padding="flush" ariaLabel="About the series">
                    <SeriesMetadataAndCta
                        layout="detail"
                        overline="Series"
                        title="Severance"
                        meta={['2022', '18+', '2\u00a0seasons', '50\u00a0min']}
                        genres={['Drama', 'Sci-Fi', 'Thriller']}
                        rating=""
                        description=""
                        ctaTitle="Watch"
                        ctaSubtitle="Season 1, episode 1"
                        onPlay={() => setSlide(1)}
                    />
                </CandidateBentoTile>

                <CandidateBentoTile span="half" title="Ratings">
                    <CandidateRatingSummary
                        source="ivi"
                        rating={8.9}
                        title="ivi"
                        votesText="124K&nbsp;votes"
                        sources={[
                            { source: 'kinopoisk', rating: 8.0, title: 'Kinopoisk', votesText: '96K\u00a0votes' },
                            { source: 'imdb', rating: 8.7, title: 'IMDb', votesText: '410K\u00a0votes' },
                        ]}
                    />
                </CandidateBentoTile>

                <CandidateBentoTile span="half" layout="stack" ariaLabel="Actions">
                    <Button
                        style={inList ? 'selected' : 'secondaryOverlay'}
                        size={40}
                        fullWidth
                        paddingX="narrow"
                        label={inList ? 'In list' : 'Add to list'}
                        ariaPressed={inList}
                        hasLeftSide
                        leftSide={<DefaultIcon name="favorite" size={16} color="currentColor" />}
                        onClick={() => setInList(!inList)}
                    />
                    <Button
                        style={downloading ? 'selected' : 'secondaryOverlay'}
                        size={40}
                        fullWidth
                        paddingX="narrow"
                        label={downloading ? 'Downloading' : 'Download'}
                        ariaPressed={downloading}
                        hasLeftSide
                        leftSide={<DefaultIcon name="download" size={16} color="currentColor" />}
                        onClick={() => setDownloading(!downloading)}
                    />
                    <Button
                        style="secondaryOverlay"
                        size={40}
                        fullWidth
                        paddingX="narrow"
                        label="Share"
                        hasLeftSide
                        leftSide={<DefaultIcon name="share" size={16} color="currentColor" />}
                    />
                    <Button
                        style={rated ? 'selected' : 'secondaryOverlay'}
                        size={40}
                        fullWidth
                        paddingX="narrow"
                        label={rated ? 'Rated' : 'Rate'}
                        ariaPressed={rated}
                        hasLeftSide
                        leftSide={<GradeIcon name={rated ? 'rating_solid' : 'rating'} size={16} />}
                        onClick={() => setRated(!rated)}
                    />
                </CandidateBentoTile>

                <CandidateBentoTile
                    span="full"
                    title="Synopsis"
                    text="Mark Scout leads a team at Lumon Industries, where employees have undergone a procedure that surgically divides their memories between work and personal life. At the office they know nothing about who they are outside, and at home they remember nothing of the working day. When a former colleague finds Mark outside the office, he begins to question what the company is hiding. The search for an answer threatens both of his lives and everyone on his floor."
                    maxLines={3}
                    moreLabel="More"
                    lessLabel="Less"
                />

                <CandidateBentoTile
                    span="full"
                    layout="rail"
                    title="Seasons and episodes"
                    contentKey={season === 0 ? 'season-1' : 'season-2'}
                    controls={
                        <ScrollableTabs
                            ariaLabel="Seasons"
                            showArrows={false}
                            tabs={[
                                { id: 'season-1', title: 'Season 1' },
                                { id: 'season-2', title: 'Season 2' },
                            ]}
                            activeIndex={season}
                            onTabClick={setSeason}
                        />
                    }
                >
                    {season === 0 ? (
                        <>
                            <Series
                                type="series"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_312dde3d047341c69b67e37234716aba/content"
                                title="1. Good News About Hell"
                                duration="57&nbsp;min"
                                isCurrent
                            />
                            <Series
                                type="series"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_7cd2ed404e0c456880c1ee8d58926884/content"
                                title="2. Half Loop"
                                duration="53&nbsp;min"
                            />
                            <Series
                                type="series"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_aef7f77deb4d4683ad90d15d99d05ca8/content"
                                title="3. In Perpetuity"
                                duration="56&nbsp;min"
                            />
                            <Series
                                type="series"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_ae4e5107048c4f9c89b15e729c33977e/content"
                                title="4. The You You Are"
                                duration="46&nbsp;min"
                            />
                            <Series
                                type="series"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_c8f626a73f9e4f91a220563e7de783fa/content"
                                title="5. The Grim Barbarity of Optics and Design"
                                duration="42&nbsp;min"
                            />
                            <Series
                                type="series"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_c7ef3b77110d4839b6d4d0808abdae7e/content"
                                title="6. Hide and Seek"
                                duration="42&nbsp;min"
                            />
                            <Series
                                type="series"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_9061655cf26e475793be0b7f21526b85/content"
                                title="7. Defiant Jazz"
                                duration="46&nbsp;min"
                            />
                            <Series
                                type="series"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_c1f44c0130244d4081c82dc9363007e6/content"
                                title="8. What's for Dinner?"
                                duration="46&nbsp;min"
                            />
                            <Series
                                type="series"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content"
                                title="9. The We We Are"
                                duration="40&nbsp;min"
                            />
                        </>
                    ) : (
                        <>
                            <Series
                                type="series"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_af039aa6dc30416e8f708bcd990fc5a0/content"
                                title="1. Hello, Ms. Cobel"
                                duration="49&nbsp;min"
                            />
                            <Series
                                type="series"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_937aec45561243b8b44effed6785c160/content"
                                title="2. Goodbye, Mrs. Selvig"
                                duration="47&nbsp;min"
                            />
                            <Series
                                type="series"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_1c1b6df64f3d4d509092aae80f1ffee0/content"
                                title="3. Who Is Alive?"
                                duration="49&nbsp;min"
                            />
                            <Series
                                type="series"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_830938206e044c2c8e466b47b908cdfa/content"
                                title="4. Woe's Hollow"
                                duration="51&nbsp;min"
                            />
                            <Series
                                type="series"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_3842dfc098dc4e49b6d7b39d6f3b3c5e/content"
                                title="5. Trojan's Horse"
                                duration="48&nbsp;min"
                            />
                            <Series
                                type="series"
                                posterUrl="/api/v0/assets/by-global-id/gid_asset_9df12993c00e447b836fa8d52ba257a2/content"
                                title="6. Attila"
                                duration="47&nbsp;min"
                            />
                        </>
                    )}
                </CandidateBentoTile>

                <CandidateBentoTile span="half" layout="two-columns" title="Cast and crew">
                    <Actors name="Ben" surname="Stiller" quantity="Director" photo={false} />
                    <Actors
                        name="Adam"
                        surname="Scott"
                        quantity="Actor"
                        photoUrl="/api/v0/assets/by-global-id/gid_asset_f04b9642ba0c4adf9c502b86d4179dc8/content"
                    />
                    <Actors
                        name="Britt"
                        surname="Lower"
                        quantity="Actress"
                        photoUrl="/api/v0/assets/by-global-id/gid_asset_1759604780e64b0083ac9766c7daaab4/content"
                    />
                    <Actors
                        name="Zach"
                        surname="Cherry"
                        quantity="Actor"
                        photoUrl="/api/v0/assets/by-global-id/gid_asset_9626c3c0ffd5462f8ac86c0ffbc6cbab/content"
                    />
                </CandidateBentoTile>

                <CandidateBentoTile span="half" title="Facts">
                    <CandidateFactList
                        layout="stacked"
                        facts={[
                            { label: 'Country', value: 'USA' },
                            { label: 'Director', value: 'Ben Stiller' },
                            { label: 'Audio', value: 'English, Russian' },
                            { label: 'Subtitles', value: 'English, Russian' },
                            { label: 'Quality', badges: ['4K', 'HDR'] },
                        ]}
                    />
                </CandidateBentoTile>

                <CandidateBentoTile span="full" layout="three-columns" title="Similar titles">
                    <PosterApp
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content"
                        alt="Succession"
                    />
                    <PosterApp
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_d163372905984186a09bf555242fe192/content"
                        alt="The Matrix"
                    />
                    <PosterApp
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_4c3201dc26054f52b99e55721299a9cc/content"
                        alt="Fight Club"
                    />
                    <PosterApp
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content"
                        alt="Parasite"
                    />
                    <PosterApp
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_055faf979378422d9239aa0f9d4ce343/content"
                        alt="Se7en"
                    />
                    <PosterApp
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_41a48446df7f43e2a68b00d75d570a72/content"
                        alt="Oldboy"
                    />
                </CandidateBentoTile>
            </CandidateBentoGrid>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { TitleDetailBentoScreen };
