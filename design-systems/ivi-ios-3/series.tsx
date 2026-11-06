import { useState } from 'react';
import { TabBarApp } from './components/TabBarApp';
import { PlayerAndActions } from './components/PlayerAndActions';
import { SeriesMetadataAndCta } from './components/SeriesMetadataAndCta';
import { SeasonsAndEpisodes } from './components/SeasonsAndEpisodes';
import { SeriesMaterials } from './components/SeriesMaterials';
import { CastAndCrew } from './components/CastAndCrew';
import { RatingSection } from './components/RatingSection';
import { InfoLanguagesSubtitlesQuality } from './components/InfoLanguagesSubtitlesQuality';
import { SimilarContent } from './components/SimilarContent';
import { Sticky } from './components/Sticky';

/**
 * ## Page: Series
 *
 * Series detail layout from Figma 1:16158, preserving the existing series content and assets.
 * UI uses only DS components. Match percentage is preview data; service actions accept host callbacks.
 */

export function SeriesScreen() {
    const [favorite, setFavorite] = useState(false);
    const [notifications, setNotifications] = useState(false);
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

            <SeriesMetadataAndCta
                layout="detail"
                matchPercent={84}
                title="Breaking Bad"
                overline="Series"
                rating="9.2"
                meta={["2008", "18+", "5 seasons"]}
                genres={["Drama", "Crime", "Thriller"]}
                description="Walter White, a high-school chemistry teacher in Albuquerque, gets a terminal diagnosis and starts cooking methamphetamine to provide for his family. A careful family man turns, step by step, into a cold-blooded drug lord."
                ctaTitle="Play"
                ctaSubtitle="S1 E1"
            />

            <SeasonsAndEpisodes
                notificationText={notifications ? "Notifications on" : "Notify me about new episodes"}
                onNotify={() => setNotifications(!notifications)}
                layout="detail"
                seasons={[
                    { id: "s1", title: "Season 1" },
                    { id: "s2", title: "Season 2" },
                    { id: "s3", title: "Season 3" },
                    { id: "s4", title: "Season 4" },
                    { id: "s5", title: "Season 5" },
                ]}
                activeIndex={0}
                episodes={[
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg", title: "Episode 1", duration: "58 min", isCurrent: true },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg", title: "Episode 2", duration: "48 min" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg", title: "Episode 3", duration: "48 min" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg", title: "Episode 4", duration: "48 min" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg", title: "Episode 5", duration: "48 min" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep6.jpg", title: "Episode 6", duration: "47 min" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep7.jpg", title: "Episode 7", duration: "48 min" },
                ]}
            />

            <CastAndCrew
                layout="detail"
                header="Cast & Crew"
                people={[
                    { name: "Vince", surname: "Gilligan", quantity: "Creator", photoUrl: "/asset-manager/ivi/ios/files/images/avatar-preview.png" },
                    { name: "Bryan", surname: "Cranston", quantity: "Actor", photoUrl: "/asset-manager/ivi/ios/files/images/avatar-preview.png" },
                    { name: "Aaron", surname: "Paul", quantity: "Actor", photoUrl: "/asset-manager/ivi/ios/files/images/avatar-preview.png" },
                    { name: "Anna", surname: "Gunn", quantity: "Actress", photoUrl: "/asset-manager/ivi/ios/files/images/avatar-preview.png" },
                    { name: "Dean", surname: "Norris", quantity: "Actor", photoUrl: "/asset-manager/ivi/ios/files/images/avatar-preview.png" },
                    { name: "Bob", surname: "Odenkirk", quantity: "Actor", photoUrl: "/asset-manager/ivi/ios/files/images/avatar-preview.png" },
                    { name: "Betsy", surname: "Brandt", quantity: "Actress", photoUrl: "/asset-manager/ivi/ios/files/images/avatar-preview.png" },
                    { name: "Giancarlo", surname: "Esposito", quantity: "Actor", photoUrl: "/asset-manager/ivi/ios/files/images/avatar-preview.png" },
                ]}
            />

            <RatingSection layout="detail" rating={9.2} spectacularity={8.8} />

            <InfoLanguagesSubtitlesQuality
                layout="detail"
                languages="English, Russian"
                subtitles="English, Russian"
                qualities={["4K", "Full HD", "5.1"]}
            />

            <SeriesMaterials
                layout="detail"
                header="Trailers & More"
                materials={[
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/trailer1.jpg", title: "Trailer", duration: "2 min" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/trailer2.jpg", title: "Teaser", duration: "50 sec" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg", title: "Behind the Scenes", duration: "8 min" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/trailer3.jpg", title: "Deleted Scene", duration: "3 min" },
                ]}
            />

            <SimilarContent
                layout="detail"
                header="More Like This"
                posters={[
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/se7en_1995.jpg", textBadgeText: "Original", textBadgeVariant: "hanoi" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/parasite_2019.jpg", textBadgeText: "Hit", textBadgeVariant: "madrid" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/city_of_god_2002.jpg" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/oldboy_2003.jpg" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/fight_club_1999.jpg" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/the_silence_of_the_lambs_1991.jpg" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/goodfellas_1990.jpg" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/american_history_x_1998.jpg" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/pulp_fiction_1994.jpg" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/once_upon_a_time_in_america_1984.jpg" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/the_godfather_part_ii_1974.jpg" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/the_matrix_1999.jpg" },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp

                    activeIndex={0}
                    showGradient
                />
            </Sticky>
        </>
    );
}
