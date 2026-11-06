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
 * The standard detail player on top, unchanged, and below it a two-column bento grid of tiles.
 */

const PHOTO = '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content';
const TILE = 'rounded-lg bg-surface-base-plate p-4 flex flex-col gap-3';

function TitleBentoScreen() {
    const [favorite, setFavorite] = useState(false);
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

            <div className="grid grid-cols-2 gap-2 px-4 py-4">
                <div className={`${TILE} col-span-2`}>
                    <span className="text-caption text-text-base-secondary">Movie</span>
                    <h1 className="text-title-s font-bold text-text-base-primary">The Thirteenth Ward</h1>
                    <div className="flex items-center gap-2 text-callout text-text-base-secondary">
                        <span>2023</span>
                        <span>·</span>
                        <span>{'2\u00a0h 28\u00a0min'}</span>
                        <span>·</span>
                        <span>Russia</span>
                        <AgeBadge age="16+" />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <TextBadge label="Drama" variant="sofia" />
                        <TextBadge label="Thriller" variant="sofia" />
                        <TextBadge label="Mystery" variant="sofia" />
                    </div>
                    <Button style="primary" size={56} label="Watch" secondaryText="Subscription" fullWidth />
                </div>

                <div className={`${TILE} row-span-2`}>
                    <span className="text-caption text-text-base-secondary">ivi rating</span>
                    <RatingPlate size="rigid" source="ivi" rating={8.7} />
                    <div className="flex items-center gap-2">
                        <RatingPlate size="ash" source="imdb" rating={7.9} />
                        <span className="text-caption text-text-base-secondary">IMDb</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <RatingPlate size="ash" source="kinopoisk" rating={8.1} />
                        <span className="text-caption text-text-base-secondary">Kinopoisk</span>
                    </div>
                    <span className="text-caption text-text-base-secondary">{'Based on 12\u00a0480 ratings'}</span>
                </div>

                <div className={`${TILE} row-span-2`}>
                    <span className="text-caption text-text-base-secondary">Synopsis</span>
                    <p className="text-callout text-text-base-primary line-clamp-6">
                        A young doctor joins the night shift at an old city hospital, where patients of the closed thirteenth ward keep coming back. To save them, she has to find out what happened there years ago.
                    </p>
                    <Button style="tertiary" size={32} label="More" />
                </div>

                <div className={`${TILE} col-span-2`}>
                    <BlockHeader header="Cast & Crew" arrowMode="outsideTitle" />
                    <div className="flex gap-2 overflow-x-auto">
                        <Actors name="Anna" surname="Mikhalkova" quantity="Director" photoUrl={PHOTO} />
                        <Actors name="Pavel" surname="Priluchny" quantity="Actor" photoUrl={PHOTO} />
                        <Actors name="Yulia" surname="Snigir" quantity="Actress" photoUrl={PHOTO} />
                        <Actors name="Ivan" surname="Yankovsky" quantity="Actor" photoUrl={PHOTO} />
                        <Actors name="Viktoria" surname="Isakova" quantity="Actress" photoUrl={PHOTO} />
                        <Actors name="Fyodor" surname="Bondarchuk" quantity="Producer" photoUrl={PHOTO} />
                    </div>
                </div>

                <div className={`${TILE} col-span-2`}>
                    <BlockHeader header="Trailers & extras" arrowMode="outsideTitle" />
                    <div className="flex gap-2 overflow-x-auto">
                        <Series type="trailer" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/trailer1.jpg" title="Trailer" duration={'2\u00a0min'} />
                        <Series type="trailer" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/trailer2.jpg" title="Teaser" duration={'50\u00a0sec'} />
                        <Series type="trailer" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg" title="Behind the scenes" duration={'8\u00a0min'} />
                        <Series type="trailer" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/trailer3.jpg" title="Deleted scene" duration={'3\u00a0min'} />
                    </div>
                </div>

                <div className={TILE}>
                    <span className="text-caption text-text-base-secondary">Facts</span>
                    <div className="flex flex-col gap-1">
                        <span className="text-footnote text-text-base-secondary">Country</span>
                        <span className="text-callout text-text-base-primary">Russia</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="text-footnote text-text-base-secondary">Director</span>
                        <span className="text-callout text-text-base-primary">Anna Mikhalkova</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <QualityIcon name="4k" size={32} />
                        <QualityIcon name="hdr" size={32} />
                    </div>
                </div>

                <div className={TILE}>
                    <span className="text-caption text-text-base-secondary">Languages</span>
                    <InfoLanguagesSubtitlesQuality
                        layout="default"
                        languages="Russian, English"
                        subtitles="Russian, English"
                        qualities={["4K", "HDR", "5.1"]}
                    />
                </div>

                <div className={`${TILE} col-span-2`}>
                    <div className="grid grid-cols-4 gap-2">
                        <div className="flex flex-col items-center gap-1">
                            <Button style="tertiary" size={48} iconMode="onlyIcon" ariaLabel="Add to list" ariaPressed={favorite} onClick={() => setFavorite(!favorite)} icon={<DefaultIcon name="favorite" size={20} />} />
                            <span className="text-footnote text-text-base-secondary">Add to list</span>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <Button style="tertiary" size={48} iconMode="onlyIcon" ariaLabel="Download" icon={<DefaultIcon name="download" size={20} />} />
                            <span className="text-footnote text-text-base-secondary">Download</span>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <Button style="tertiary" size={48} iconMode="onlyIcon" ariaLabel="Share" icon={<DefaultIcon name="share" size={20} />} />
                            <span className="text-footnote text-text-base-secondary">Share</span>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <Button style="tertiary" size={48} iconMode="onlyIcon" ariaLabel="Rate" icon={<GradeIcon name="rating" size={20} />} />
                            <span className="text-footnote text-text-base-secondary">Rate</span>
                        </div>
                    </div>
                </div>

                <div className={`${TILE} col-span-2`}>
                    <BlockHeader header="Similar titles" arrowMode="outsideTitle" />
                    <div className="grid grid-cols-3 gap-2">
                        <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/se7en_1995.jpg" alt="Se7en" />
                        <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/parasite_2019.jpg" alt="Parasite" />
                        <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/city_of_god_2002.jpg" alt="City of God" />
                        <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/oldboy_2003.jpg" alt="Oldboy" />
                        <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/fight_club_1999.jpg" alt="Fight Club" />
                        <PosterApp imageSrc="/asset-manager/ivi/ios/files/posters/the_silence_of_the_lambs_1991.jpg" alt="The Silence of the Lambs" />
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
