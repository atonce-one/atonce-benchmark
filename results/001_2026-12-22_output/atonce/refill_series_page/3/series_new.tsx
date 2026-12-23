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
 * ## Page: Series, «Уэнсдэй»
 *
 * The series detail layout with the content and artwork of «Уэнсдэй» (2022), season 1.
 * UI uses only DS components. Match percentage is preview data; service actions accept host callbacks.
 * The library has no trailer video for this series, so the player shows its stills.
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
                    { posterSrc: "/api/v0/assets/by-global-id/gid_asset_751afbf562424d4fb7df37673623e090/content", videoSrc: "" },
                    { posterSrc: "/api/v0/assets/by-global-id/gid_asset_f22c4d5e50234959a48ba13f694b0e3f/content" },
                    { posterSrc: "/api/v0/assets/by-global-id/gid_asset_90b7b849e39b43bbb09fef8e01f29c1d/content" },
                    { posterSrc: "/api/v0/assets/by-global-id/gid_asset_fc81b6f9492e4c16b415ee503da28758/content" },
                    { posterSrc: "/api/v0/assets/by-global-id/gid_asset_6b23b682a9b742fd9a667a5424d7eb5c/content" },
                ]}
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_751afbf562424d4fb7df37673623e090/content"
                progress={30}
            />

            <SeriesMetadataAndCta
                layout="detail"
                matchPercent={91}
                title="Уэнсдэй"
                overline="Сериал"
                rating="8,1"
                meta={["2022", "16+", "2 сезона"]}
                genres={["Фэнтези", "Комедия", "Детектив"]}
                description="Уэнсдэй Аддамс, язвительная девушка с даром видений, попадает в академию «Невермор» для необычных подростков. Там она расследует серию жутких убийств и тайну, в которую 25 лет назад оказались втянуты её родители."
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
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_f22c4d5e50234959a48ba13f694b0e3f/content", title: "1. Дитя среды", duration: "59 мин", isCurrent: true },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_90b7b849e39b43bbb09fef8e01f29c1d/content", title: "2. Горе одиноко", duration: "48 мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_fc81b6f9492e4c16b415ee503da28758/content", title: "3. Друг или горе", duration: "48 мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_6b23b682a9b742fd9a667a5424d7eb5c/content", title: "4. Горестная ночь", duration: "49 мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_2a731c20fbfb4887ae63426869c3565e/content", title: "5. Горькие плоды", duration: "52 мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_bc42d2da6acb4e6abc9503875ae9e218/content", title: "6. Горе за горе", duration: "50 мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_afa5b3efebe941c6b794bba4a94b65b9/content", title: "7. Не горюй обо мне", duration: "47 мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_e099965d250d4768a039fa3a14a564b9/content", title: "8. Стая горестей", duration: "52 мин" },
                ]}
            />

            <CastAndCrew
                layout="detail"
                header="Актёры и создатели"
                people={[
                    { name: "Майлз", surname: "Миллар", quantity: "Создатель", photoUrl: "/api/v0/assets/by-global-id/gid_asset_28d52b59b8bc458ca44d6a6647f91e0d/content" },
                    { name: "Дженна", surname: "Ортега", quantity: "Актриса", photoUrl: "/api/v0/assets/by-global-id/gid_asset_6f67e9adc7c84750931a872442ce1254/content" },
                    { name: "Стив", surname: "Бушеми", quantity: "Актёр", photoUrl: "/api/v0/assets/by-global-id/gid_asset_7cabd2c6add545f7a398d744811327f8/content" },
                    { name: "Эмма", surname: "Майерс", quantity: "Актриса", photoUrl: "/api/v0/assets/by-global-id/gid_asset_4ae90ad2f4b642ed9172039615e89dc6/content" },
                    { name: "Хантер", surname: "Духан", quantity: "Актёр", photoUrl: "/api/v0/assets/by-global-id/gid_asset_80ced25fcdce4d97af1be4feca30a339/content" },
                    { name: "Рики", surname: "Линдхоум", quantity: "Актриса", photoUrl: "/api/v0/assets/by-global-id/gid_asset_77e2c523fc444b4495b6815884dde636/content" },
                    { name: "Джой", surname: "Сандей", quantity: "Актриса", photoUrl: "/api/v0/assets/by-global-id/gid_asset_cedbc5836d93483fbdec7536ca93babe/content" },
                    { name: "Муса", surname: "Мостафа", quantity: "Актёр", photoUrl: "/api/v0/assets/by-global-id/gid_asset_66178d008d3743f5b96bd5d91b679367/content" },
                ]}
            />

            <RatingSection layout="detail" rating={8.1} spectacularity={8.6} />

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
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_ce86404941a14d88b0cde0e40d072409/content", title: "Трейлер", duration: "2 мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_1fc61b2c65584d32b1277bd341cbf9a3/content", title: "Тизер", duration: "1 мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_16bb6269ac1d415fae31ec17f54ae7c8/content", title: "Со съёмок", duration: "6 мин" },
                    { posterUrl: "/api/v0/assets/by-global-id/gid_asset_08ab33dec8c84141bc5eb1c4bc94f76b/content", title: "Удалённая сцена", duration: "3 мин" },
                ]}
            />

            <SimilarContent
                layout="detail"
                header="Похожие"
                posters={[
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_5bf2553c56e24cc4bbda541d405524b8/content", textBadgeText: "Топ-10", textBadgeVariant: "error" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content", textBadgeText: "Хит", textBadgeVariant: "brand" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_401fce67b0404cdfad69e98bd9c32736/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_0bb664fa7b8f4c56899bcbfb84ee9314/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_d10c175f73114dc6a8a843d2a7728761/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_656c50a3a8974c7290824febe0802ae1/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_5eb9a322931d4fccaf4ef060eaa00c7b/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_cb09d7e080964986a0825549a3a27828/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_b3eea434635a427d8e3de922424016ae/content" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_463b552d87e548c982c484c870022faa/content" },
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
