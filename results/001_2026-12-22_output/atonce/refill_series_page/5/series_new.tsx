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
 * ## Page: Series «Разделение»
 *
 * Series detail page for «Разделение» (Severance), season 1 selected, on the layout of the root `series` page.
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
                    { posterSrc: "/api/v0/assets/by-global-id/gid_asset_312fd29ec9b44446896b09da5f393655/content", videoSrc: "" },
                    { posterSrc: "/api/v0/assets/by-global-id/gid_asset_312dde3d047341c69b67e37234716aba/content" },
                    { posterSrc: "/api/v0/assets/by-global-id/gid_asset_7cd2ed404e0c456880c1ee8d58926884/content" },
                    { posterSrc: "/api/v0/assets/by-global-id/gid_asset_aef7f77deb4d4683ad90d15d99d05ca8/content" },
                    { posterSrc: "/api/v0/assets/by-global-id/gid_asset_ae4e5107048c4f9c89b15e729c33977e/content" },
                ]}
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_312fd29ec9b44446896b09da5f393655/content"
                progress={30}
            />

            <SeriesMetadataAndCta
                layout="detail"
                matchPercent={91}
                title="Разделение"
                overline="Сериал"
                rating="8,7"
                meta={["2022", "18+", "2\u00a0сезона"]}
                genres={["Триллер", "Фантастика", "Драма"]}
                description={"Марк Скаут руководит отделом в\u00a0корпорации «Люмон», где сотрудникам хирургически разделяют рабочие и\u00a0личные воспоминания. Когда за\u00a0стенами офиса его находит бывший коллега, Марк начинает выяснять, чем на\u00a0самом деле занята компания."}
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
                ]}
                activeIndex={0}
                episodes={[
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_312dde3d047341c69b67e37234716aba/content", title: "1. Хорошие новости об\u00a0аде", duration: "57\u00a0мин", isCurrent: true },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_7cd2ed404e0c456880c1ee8d58926884/content", title: "2. Полупетля", duration: "53\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_aef7f77deb4d4683ad90d15d99d05ca8/content", title: "3. На\u00a0веки вечные", duration: "56\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_ae4e5107048c4f9c89b15e729c33977e/content", title: "4. Ты, какой ты есть", duration: "46\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_c8f626a73f9e4f91a220563e7de783fa/content", title: "5. Мрачное варварство оптики и\u00a0дизайна", duration: "43\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_c7ef3b77110d4839b6d4d0808abdae7e/content", title: "6. Прятки", duration: "43\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_9061655cf26e475793be0b7f21526b85/content", title: "7. Дерзкий джаз", duration: "46\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_c1f44c0130244d4081c82dc9363007e6/content", title: "8. Что на\u00a0ужин?", duration: "48\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_3842dfc098dc4e49b6d7b39d6f3b3c5e/content", title: "9. Мы, какие мы есть", duration: "40\u00a0мин" },
                ]}
            />

            <CastAndCrew
                layout="detail"
                header="Актёры и создатели"
                people={[
                    { name: "Дэн", surname: "Эриксон", quantity: "Создатель", photoUrl: "/api/v0/assets/by-global-id/gid_asset_c7d1da713b5344bf9f76afcea3b4c2e3/content" },
                    { name: "Адам", surname: "Скотт", quantity: "Актёр", photoUrl: "/api/v0/assets/by-global-id/gid_asset_f04b9642ba0c4adf9c502b86d4179dc8/content" },
                    { name: "Бритт", surname: "Лауэр", quantity: "Актриса", photoUrl: "/api/v0/assets/by-global-id/gid_asset_1759604780e64b0083ac9766c7daaab4/content" },
                    { name: "Трамелл", surname: "Тиллман", quantity: "Актёр", photoUrl: "/api/v0/assets/by-global-id/gid_asset_b3df8f843fc241e8b89640726dd9e4dd/content" },
                    { name: "Зак", surname: "Черри", quantity: "Актёр", photoUrl: "/api/v0/assets/by-global-id/gid_asset_9626c3c0ffd5462f8ac86c0ffbc6cbab/content" },
                    { name: "Джен", surname: "Таллок", quantity: "Актриса", photoUrl: "/api/v0/assets/by-global-id/gid_asset_d3535c2efc7d42b0a65b076d2edcde1c/content" },
                    { name: "Майкл", surname: "Чернус", quantity: "Актёр", photoUrl: "/api/v0/assets/by-global-id/gid_asset_9707661f1bd848418e79413db543bf21/content" },
                    { name: "Дичен", surname: "Лакман", quantity: "Актриса", photoUrl: "/api/v0/assets/by-global-id/gid_asset_7fd2e09fd3b54d3f8c3d1ebdbbeff956/content" },
                ]}
            />

            <RatingSection layout="detail" rating={8.7} spectacularity={8.4} />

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
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_af039aa6dc30416e8f708bcd990fc5a0/content", title: "Трейлер", duration: "2\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_937aec45561243b8b44effed6785c160/content", title: "Тизер", duration: "1\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_9df12993c00e447b836fa8d52ba257a2/content", title: "Со\u00a0съёмок", duration: "6\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_830938206e044c2c8e466b47b908cdfa/content", title: "Удалённая сцена", duration: "2\u00a0мин" },
                ]}
            />

            <SimilarContent
                layout="detail"
                header="Похожие"
                posters={[
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content", textBadgeText: "Оригинал", textBadgeVariant: "error" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_b3eea434635a427d8e3de922424016ae/content", textBadgeText: "Хит", textBadgeVariant: "brand" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_d163372905984186a09bf555242fe192/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_5eb9a322931d4fccaf4ef060eaa00c7b/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_d10c175f73114dc6a8a843d2a7728761/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_5bf2553c56e24cc4bbda541d405524b8/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_41a48446df7f43e2a68b00d75d570a72/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_73193e03d52a463b8d0d1e3aa5d26bd7/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_abc88562e27c4125bb30623c384722dd/content" },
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
