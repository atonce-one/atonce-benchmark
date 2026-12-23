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
 * ## Page: Series «Белый этаж»
 *
 * Series detail page of an invented sci-fi thriller, on the layout of the `series` root page.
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
                    { posterSrc: "/api/v0/assets/by-global-id/gid_asset_312fd29ec9b44446896b09da5f393655/content" },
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
                title="Белый этаж"
                overline="Сериал"
                rating="8,7"
                meta={["2023", "16+", "3\u00a0сезона"]}
                genres={["Фантастика", "Триллер", "Детектив"]}
                description="Нолан Грей устраивается в&nbsp;закрытый архив, где на&nbsp;хранение сдают чужие воспоминания. Однажды он&nbsp;находит в&nbsp;картотеке собственное&nbsp;— о&nbsp;дне, которого не&nbsp;помнит. Ответ спрятан на&nbsp;этаже, которого нет на&nbsp;плане здания."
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
                ]}
                activeIndex={0}
                episodes={[
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_312dde3d047341c69b67e37234716aba/content", title: "1. Первый день", duration: "54\u00a0мин", isCurrent: true },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_7cd2ed404e0c456880c1ee8d58926884/content", title: "2. Картотека", duration: "47\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_aef7f77deb4d4683ad90d15d99d05ca8/content", title: "3. Чужая память", duration: "49\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_ae4e5107048c4f9c89b15e729c33977e/content", title: "4. Лишний ключ", duration: "46\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_c8f626a73f9e4f91a220563e7de783fa/content", title: "5. Минус третий", duration: "51\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_c7ef3b77110d4839b6d4d0808abdae7e/content", title: "6. Тихий час", duration: "48\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_9061655cf26e475793be0b7f21526b85/content", title: "7. Имя на\u00a0папке", duration: "56\u00a0мин" },
                ]}
            />

            <CastAndCrew
                layout="detail"
                header="Актёры и создатели"
                people={[
                    { name: "Оуэн", surname: "Хартли", quantity: "Создатель", photoUrl: "/api/v0/assets/by-global-id/gid_asset_c7d1da713b5344bf9f76afcea3b4c2e3/content" },
                    { name: "Дэниел", surname: "Мёрсер", quantity: "Актёр", photoUrl: "/api/v0/assets/by-global-id/gid_asset_f04b9642ba0c4adf9c502b86d4179dc8/content" },
                    { name: "Клэр", surname: "Уитмор", quantity: "Актриса", photoUrl: "/api/v0/assets/by-global-id/gid_asset_1759604780e64b0083ac9766c7daaab4/content" },
                    { name: "Маркус", surname: "Эллери", quantity: "Актёр", photoUrl: "/api/v0/assets/by-global-id/gid_asset_b3df8f843fc241e8b89640726dd9e4dd/content" },
                    { name: "Тео", surname: "Брайант", quantity: "Актёр", photoUrl: "/api/v0/assets/by-global-id/gid_asset_9626c3c0ffd5462f8ac86c0ffbc6cbab/content" },
                    { name: "Нора", surname: "Келлер", quantity: "Актриса", photoUrl: "/api/v0/assets/by-global-id/gid_asset_d3535c2efc7d42b0a65b076d2edcde1c/content" },
                    { name: "Грегори", surname: "Пайк", quantity: "Актёр", photoUrl: "/api/v0/assets/by-global-id/gid_asset_9707661f1bd848418e79413db543bf21/content" },
                    { name: "Майя", surname: "Линден", quantity: "Актриса", photoUrl: "/api/v0/assets/by-global-id/gid_asset_7fd2e09fd3b54d3f8c3d1ebdbbeff956/content" },
                ]}
            />

            <RatingSection layout="detail" rating={8.7} spectacularity={8.1} />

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
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_937aec45561243b8b44effed6785c160/content", title: "Тизер", duration: "45\u00a0сек" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_9df12993c00e447b836fa8d52ba257a2/content", title: "Со съёмок", duration: "6\u00a0мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_830938206e044c2c8e466b47b908cdfa/content", title: "Удалённая сцена", duration: "3\u00a0мин" },
                ]}
            />

            <SimilarContent
                layout="detail"
                header="Похожие"
                posters={[
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_4ee88d9bfb2a4e9cbe9105045302e392/content", textBadgeText: "Оригинал", textBadgeVariant: "error" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_b3eea434635a427d8e3de922424016ae/content", textBadgeText: "Хит", textBadgeVariant: "brand" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_d163372905984186a09bf555242fe192/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_d10c175f73114dc6a8a843d2a7728761/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_b19fae55b217403c8e8903bb589b10a3/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_cbf6208cc653403fb57a6528b98805d5/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_2b2844bc8a8342748bcee32767afedd4/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_7f2b3f919a80408d8718a098da14edec/content" },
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
