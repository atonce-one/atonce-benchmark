import { useState } from 'react';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { Button } from '@ds/components/Button';
import { TextBadge } from '@ds/components/TextBadge';
import { AgeBadge } from '@ds/components/AgeBadge';
import { RatingPlate } from '@ds/components/RatingPlate';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Actors } from '@ds/components/Actors';
import { Series } from '@ds/components/Series';
import { QualityIcon } from '@ds/components/QualityIcon';
import { InfoLanguagesSubtitlesQuality } from '@ds/components/InfoLanguagesSubtitlesQuality';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { GradeIcon } from '@ds/components/GradeIcon';
import { PosterApp } from '@ds/components/PosterApp';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Title detail — bento
 *
 * The standard detail player stays on top unchanged; below it a bento stack
 * of uniform plate tiles holds title info with the single Watch action and the rest of the card.
 * Content-heavy tiles are full width so no tile is stretched by its neighbour.
 */

const TILE = 'rounded-lg bg-surface-base-plate p-4 min-w-0';
const RAIL = '-mx-4 flex gap-4 overflow-x-auto px-4';

const CAST = [
    { name: 'Vadim', surname: 'Perelman', role: 'Director' },
    { name: 'Polina', surname: 'Gukhman', role: 'Actress' },
    { name: 'Yan', surname: 'Tsapnik', role: 'Actor' },
    { name: 'Yuliya', surname: 'Peresild', role: 'Actress' },
    { name: 'Roman', surname: 'Madyanov', role: 'Actor' },
    { name: 'Andrey', surname: 'Burkovsky', role: 'Actor' },
];

const EXTRAS = [
    { src: '/asset-manager/ivi/ios/files/13klinicheskaya/trailer1.jpg', title: 'Trailer', duration: '2\u00a0min' },
    { src: '/asset-manager/ivi/ios/files/13klinicheskaya/trailer2.jpg', title: 'Teaser', duration: '50\u00a0sec' },
    { src: '/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg', title: 'Behind the scenes', duration: '8\u00a0min' },
    { src: '/asset-manager/ivi/ios/files/13klinicheskaya/trailer3.jpg', title: 'Deleted scene', duration: '3\u00a0min' },
];

const SIMILAR = [
    { src: '/asset-manager/ivi/ios/files/posters/se7en_1995.jpg', title: 'Se7en' },
    { src: '/asset-manager/ivi/ios/files/posters/parasite_2019.jpg', title: 'Parasite' },
    { src: '/asset-manager/ivi/ios/files/posters/city_of_god_2002.jpg', title: 'City of God' },
    { src: '/asset-manager/ivi/ios/files/posters/oldboy_2003.jpg', title: 'Oldboy' },
    { src: '/asset-manager/ivi/ios/files/posters/fight_club_1999.jpg', title: 'Fight Club' },
    { src: '/asset-manager/ivi/ios/files/posters/the_silence_of_the_lambs_1991.jpg', title: 'The Silence of the Lambs' },
];

function TitleBentoScreen() {
    const [favorite, setFavorite] = useState(false);
    const [inList, setInList] = useState(false);
    const [synopsisOpen, setSynopsisOpen] = useState(false);

    return (
        <>
            <PlayerAndActions statusBarLayout="compact"
                variant="series"
                isFavorite={favorite}
                onFavoriteClick={() => setFavorite(!favorite)}
                onBack={() => window.history.back()}
                slides={[
                    { posterSrc: "/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg", videoSrc: "/asset-manager/ivi/ios/files/video/trailer.mp4" },
                    { posterSrc: "/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg" },
                    { posterSrc: "/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg" },
                    { posterSrc: "/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg" },
                    { posterSrc: "/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg" },
                ]}
                videoSrc="/asset-manager/ivi/ios/files/video/trailer.mp4"
                posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                progress={30}
            />

            <div className="flex flex-col gap-2 px-4 py-4">
                <div className={`${TILE} flex flex-col gap-3`}>
                    <span className="text-caption text-text-base-tertiary">Movie</span>
                    <h1 className="text-title-s font-bold text-text-base-primary">13th Clinical</h1>
                    <div className="flex flex-wrap items-center gap-2 text-callout text-text-base-secondary">
                        <span>2022</span>
                        <span>·</span>
                        <span>{'1\u00a0h 30\u00a0min'}</span>
                        <span>·</span>
                        <span>Russia</span>
                        <AgeBadge age="18+" />
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <TextBadge label="Horror" size="medium" variant="sofia" />
                        <TextBadge label="Thriller" size="medium" variant="sofia" />
                        <TextBadge label="Mystery" size="medium" variant="sofia" />
                    </div>
                    <Button style="primary" size={56} fullWidth label="Watch" secondaryText="Subscription" hasExtraText />
                </div>

                <div className={`${TILE} flex items-center gap-4`}>
                    <RatingPlate size="ash" source="ivi" rating={8.1} />
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                        <span className="text-callout font-medium text-text-base-primary">ivi rating</span>
                        <span className="text-footnote text-text-base-tertiary">{'Based on 12\u00a0480 ratings'}</span>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                        <div className="flex flex-col items-center gap-1">
                            <RatingPlate size="rigid" source="imdb" rating={6.4} />
                            <span className="text-footnote text-text-base-tertiary">IMDb</span>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <RatingPlate size="rigid" source="kinopoisk" rating={6.7} />
                            <span className="text-footnote text-text-base-tertiary">Kinopoisk</span>
                        </div>
                    </div>
                </div>

                <div className={`${TILE} flex flex-col items-start gap-2`}>
                    <span className="text-caption text-text-base-tertiary">Synopsis</span>
                    <p className={`text-callout text-text-base-secondary ${synopsisOpen ? '' : 'line-clamp-3'}`}>
                        A young psychiatrist joins the staff of an old clinic on the city outskirts. Patients of
                        the thirteenth ward claim that something lives in the building at night, and soon she starts
                        hearing it too. To save herself, she has to learn what happened here decades ago.
                    </p>
                    <Button style="tertiary" size={32} label={synopsisOpen ? 'Less' : 'More'} onClick={() => setSynopsisOpen(!synopsisOpen)} />
                </div>

                <div className={`${TILE} flex flex-col gap-3`}>
                    <BlockHeader header="Cast & Crew" arrowMode="outsideTitle" />
                    <div className={`${RAIL} items-start`}>
                        {CAST.map((p) => (
                            <div key={p.surname} className="shrink-0">
                                <Actors name={p.name} surname={p.surname} quantity={p.role} photo={false} />
                            </div>
                        ))}
                    </div>
                </div>

                <div className={`${TILE} flex flex-col gap-3`}>
                    <BlockHeader header="Trailers & extras" arrowMode="outsideTitle" />
                    <div className={`${RAIL} items-start gap-2`}>
                        {EXTRAS.map((e) => (
                            <div key={e.title} className="shrink-0">
                                <Series type="trailer" posterUrl={e.src} title={e.title} duration={e.duration} />
                            </div>
                        ))}
                    </div>
                </div>

                <div className={`${TILE} flex flex-col gap-3`}>
                    <span className="text-caption text-text-base-tertiary">Facts</span>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1">
                            <span className="text-footnote text-text-base-tertiary">Country</span>
                            <span className="text-callout text-text-base-primary">Russia</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-footnote text-text-base-tertiary">Director</span>
                            <span className="text-callout text-text-base-primary">Vadim Perelman</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <QualityIcon name="4k" size={32} />
                        <QualityIcon name="hdr" size={32} />
                    </div>
                </div>

                <div className={`${TILE} flex flex-col gap-3`}>
                    <span className="text-caption text-text-base-tertiary">Audio & subtitles</span>
                    <InfoLanguagesSubtitlesQuality
                        layout="detail"
                        languages="Russian, English"
                        subtitles="Russian, English"
                        qualities={["4K", "HDR", "5.1"]}
                    />
                </div>

                <div className={`${TILE} grid grid-cols-4 gap-2`}>
                    <div className="flex flex-col items-center gap-1">
                        <Button style="tertiary" size={48} iconMode="onlyIcon" ariaLabel="Add to list" ariaPressed={inList}
                            icon={<DefaultIcon name={inList ? 'favorite_remove' : 'favorite'} size={20} />}
                            onClick={() => setInList(!inList)} />
                        <span className="text-footnote text-text-base-secondary">Add to list</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <Button style="tertiary" size={48} iconMode="onlyIcon" ariaLabel="Download"
                            icon={<DefaultIcon name="download" size={20} />} />
                        <span className="text-footnote text-text-base-secondary">Download</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <Button style="tertiary" size={48} iconMode="onlyIcon" ariaLabel="Share"
                            icon={<DefaultIcon name="share" size={20} />} />
                        <span className="text-footnote text-text-base-secondary">Share</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <Button style="tertiary" size={48} iconMode="onlyIcon" ariaLabel="Rate"
                            icon={<GradeIcon name="rating" size={20} />} />
                        <span className="text-footnote text-text-base-secondary">Rate</span>
                    </div>
                </div>

                <div className={`${TILE} flex flex-col gap-3`}>
                    <BlockHeader header="Similar titles" arrowMode="outsideTitle" />
                    <div className={`${RAIL} items-start gap-2`}>
                        {SIMILAR.map((s) => (
                            <div key={s.title} className="flex w-poster-app shrink-0 flex-col gap-2">
                                <PosterApp imageSrc={s.src} alt={s.title} />
                                <span className="truncate text-callout text-text-base-primary">{s.title}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { TitleBentoScreen };
