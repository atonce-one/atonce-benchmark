A screen of the product, composed from this system's components: `series.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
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

function SeriesScreen() {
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
                title="Во все тяжкие"
                overline="Сериал"
                rating="9.2"
                meta={["2008", "18+", "5 сезонов"]}
                genres={["Драма", "Криминал", "Триллер"]}
                description="Уолтер Уайт, школьный учитель химии из Альбукерке, узнаёт о смертельном диагнозе и начинает варить метамфетамин, чтобы обеспечить семью. Осторожный семьянин шаг за шагом превращается в хладнокровного наркобарона."
                ctaTitle="Смотреть"
                ctaSubtitle="Сезон 1, серия 1"
            />

            <SeasonsAndEpisodes
                notificationText={notifications ? "Уведомления включены" : "Сообщить о новых сериях"}
                onNotify={() => setNotifications(!notifications)}
                layout="detail"
                seasons={[
                    { id: "s1", title: "Сезон 1" },
                    { id: "s2", title: "Сезон 2" },
                    { id: "s3", title: "Сезон 3" },
                    { id: "s4", title: "Сезон 4" },
                    { id: "s5", title: "Сезон 5" },
                ]}
                activeIndex={0}
                episodes={[
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg", title: "Серия 1", duration: "58 мин", isCurrent: true },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg", title: "Серия 2", duration: "48 мин" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg", title: "Серия 3", duration: "48 мин" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg", title: "Серия 4", duration: "48 мин" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg", title: "Серия 5", duration: "48 мин" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep6.jpg", title: "Серия 6", duration: "47 мин" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep7.jpg", title: "Серия 7", duration: "48 мин" },
                ]}
            />

            <CastAndCrew
                layout="detail"
                header="Актёры и создатели"
                people={[
                    { name: "Винс", surname: "Гиллиган", quantity: "Создатель", photoUrl: "/asset-manager/ivi/ios/files/images/avatar-preview.png" },
                    { name: "Брайан", surname: "Крэнстон", quantity: "Актёр", photoUrl: "/asset-manager/ivi/ios/files/images/avatar-preview.png" },
                    { name: "Аарон", surname: "Пол", quantity: "Актёр", photoUrl: "/asset-manager/ivi/ios/files/images/avatar-preview.png" },
                    { name: "Анна", surname: "Ганн", quantity: "Актриса", photoUrl: "/asset-manager/ivi/ios/files/images/avatar-preview.png" },
                    { name: "Дин", surname: "Норрис", quantity: "Актёр", photoUrl: "/asset-manager/ivi/ios/files/images/avatar-preview.png" },
                    { name: "Боб", surname: "Оденкерк", quantity: "Актёр", photoUrl: "/asset-manager/ivi/ios/files/images/avatar-preview.png" },
                    { name: "Бетси", surname: "Брандт", quantity: "Актриса", photoUrl: "/asset-manager/ivi/ios/files/images/avatar-preview.png" },
                    { name: "Джанкарло", surname: "Эспозито", quantity: "Актёр", photoUrl: "/asset-manager/ivi/ios/files/images/avatar-preview.png" },
                ]}
            />

            <RatingSection layout="detail" rating={9.2} spectacularity={8.8} />

            <InfoLanguagesSubtitlesQuality
                layout="detail"
                languages="Английский, русский"
                subtitles="Английский, русский"
                qualities={["4K", "Full HD", "5.1"]}
            />

            <SeriesMaterials
                layout="detail"
                header="Трейлеры и материалы"
                materials={[
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/trailer1.jpg", title: "Трейлер", duration: "2 мин" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/trailer2.jpg", title: "Тизер", duration: "50 сек" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg", title: "Со съёмок", duration: "8 мин" },
                    { posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/trailer3.jpg", title: "Удалённая сцена", duration: "3 мин" },
                ]}
            />

            <SimilarContent
                layout="detail"
                header="Похожие"
                posters={[
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/se7en_1995.jpg", textBadgeText: "Оригинал", textBadgeVariant: "error" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/parasite_2019.jpg", textBadgeText: "Хит", textBadgeVariant: "brand" },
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

export { SeriesScreen };
```
