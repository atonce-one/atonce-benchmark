import { useState } from 'react';
import { TabBarApp } from '@ds/components/TabBarApp';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { SeasonsAndEpisodes } from '@ds/components/SeasonsAndEpisodes';
import { SeriesMaterials } from '@ds/components/SeriesMaterials';
import { CastAndCrew } from '@ds/components/CastAndCrew';
import { RatingSection } from '@ds/components/RatingSection';
import { InfoLanguagesSubtitlesQuality } from '@ds/components/InfoLanguagesSubtitlesQuality';
import { SimilarContent } from '@ds/components/SimilarContent';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Series «Наследники»
 *
 * The series detail layout of the root `series` page with the content of «Наследники» (Succession).
 * UI uses only DS components. Match percentage and ratings are preview data; service actions accept host callbacks.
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
                    { posterSrc: "/api/v0/assets/by-global-id/gid_asset_4e28644fcf2f4ab4b4fde38302c8639d/content" },
                    { posterSrc: "/api/v0/assets/by-global-id/gid_asset_a596323bab004a929992520c0fde0523/content" },
                    { posterSrc: "/api/v0/assets/by-global-id/gid_asset_d96cc7b96f4143998d7db2af385c7218/content" },
                    { posterSrc: "/api/v0/assets/by-global-id/gid_asset_883a61caeb4249489b81a85a70302991/content" },
                    { posterSrc: "/api/v0/assets/by-global-id/gid_asset_aa4e2601e9ef44c69d744334c206fcb8/content" },
                ]}
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_4e28644fcf2f4ab4b4fde38302c8639d/content"
                progress={30}
            />

            <SeriesMetadataAndCta
                layout="detail"
                matchPercent={91}
                title="Наследники"
                overline="Сериал"
                rating="8,8"
                meta={["2018", "18+", "4\u00a0сезона"]}
                genres={["Драма", "Комедия", "Сатира"]}
                description="Логан Рой, основатель медиаимперии Waystar Royco, стареет, но&nbsp;не&nbsp;спешит отдавать власть. Четверо его детей плетут интриги, заключают союзы и&nbsp;предают друг друга, чтобы возглавить семейный бизнес и&nbsp;заслужить уважение отца."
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
                ]}
                activeIndex={0}
                episodes={[
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_a596323bab004a929992520c0fde0523/content", title: "1. Торжество", duration: "1\u00a0ч 4\u00a0мин", isCurrent: true },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_d96cc7b96f4143998d7db2af385c7218/content", title: "2. Бардак в\u00a0семье", duration: "59\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_883a61caeb4249489b81a85a70302991/content", title: "3. Шлюпки", duration: "58\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_aa4e2601e9ef44c69d744334c206fcb8/content", title: "4. Ловушка", duration: "1\u00a0ч 1\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_203c7cf99a884ebf970c7519c49b4dd8/content", title: "5. Я\u00a0был на\u00a0рынке", duration: "57\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_70a2a75ed0154f7797e1e5952e5e5c18/content", title: "6. За\u00a0кого ты?", duration: "56\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_b7176040e22340b09e96358e18a40d55/content", title: "7. Аустерлиц", duration: "59\u00a0мин" },
                ]}
            />

            <CastAndCrew
                layout="detail"
                header="Актёры и создатели"
                people={[
                    { name: "Джесси", surname: "Армстронг", quantity: "Создатель", photoUrl: "/api/v0/assets/by-global-id/gid_asset_61b8add8cbf645778ab949fc41b63751/content" },
                    { name: "Брайан", surname: "Кокс", quantity: "Логан", photoUrl: "/api/v0/assets/by-global-id/gid_asset_d0d3dda1f8174419a7ec83667c0d0e6c/content" },
                    { name: "Джереми", surname: "Стронг", quantity: "Кендалл", photoUrl: "/api/v0/assets/by-global-id/gid_asset_1294f28da62c4a82b3d0f652cf99744e/content" },
                    { name: "Сара", surname: "Снук", quantity: "Шив", photoUrl: "/api/v0/assets/by-global-id/gid_asset_8583595720b54cb1889439a5e8d6bd1b/content" },
                    { name: "Киран", surname: "Калкин", quantity: "Роман", photoUrl: "/api/v0/assets/by-global-id/gid_asset_a78b4aa603e747e5a3ec34f99ff2232a/content" },
                    { name: "Мэттью", surname: "Макфэдьен", quantity: "Том", photoUrl: "/api/v0/assets/by-global-id/gid_asset_d509636368774e5d85bfbe7502aaec4d/content" },
                    { name: "Алан", surname: "Рак", quantity: "Коннор", photoUrl: "/api/v0/assets/by-global-id/gid_asset_d10374ace12b4fa4ad7213c2a2d900e8/content" },
                    { name: "Хиам", surname: "Аббасс", quantity: "Марша", photoUrl: "/api/v0/assets/by-global-id/gid_asset_82ff535dd763444ebe628073a38a9e62/content" },
                ]}
            />

            <RatingSection layout="detail" rating={8.8} spectacularity={8.4} />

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
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_2309d8c9cab948379a81a6585676dc5a/content", title: "Трейлер", duration: "2\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_49b8f40e546347ea8fcad7d32925abeb/content", title: "Тизер", duration: "45\u00a0сек" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_c4bf98d03a294e47aa635842dc707d6d/content", title: "Со съёмок", duration: "6\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_bd12bb04f65c4264b9cf9d1d77869055/content", title: "Удалённая сцена", duration: "3\u00a0мин" },
                ]}
            />

            <SimilarContent
                layout="detail"
                header="Похожие"
                posters={[
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_af82ae4a5abd47f4a81d010182a6d66b/content", textBadgeText: "Оригинал", textBadgeVariant: "error" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content", textBadgeText: "Хит", textBadgeVariant: "brand" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_a69130016f3440afba6bff7797ea8f37/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_c93a83a506fa4ea69b8efacc0bf5dffb/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_fa7dd4d961e5436284097cf3c15dd776/content" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/the_godfather_part_ii_1974.jpg" },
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
