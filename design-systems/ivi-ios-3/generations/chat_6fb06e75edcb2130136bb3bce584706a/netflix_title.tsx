import { useState } from 'react';
import { TabBarApp } from '@ds/components/TabBarApp';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { SeasonsAndEpisodes } from '@ds/components/SeasonsAndEpisodes';
import { CastAndCrew } from '@ds/components/CastAndCrew';
import { SimilarContent } from '@ds/components/SimilarContent';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Netflix title
 *
 * Series detail laid out like a Netflix title page: trailer, facts and the watch button,
 * seasons and episodes, cast and a «More like this» grid. Uses only DS components.
 */
function NetflixTitleScreen() {
    const [favorite, setFavorite] = useState(false);
    const [notifications, setNotifications] = useState(false);
    return (
        <>
            <PlayerAndActions
                statusBarLayout="compact"
                variant="series"
                isFavorite={favorite}
                onFavoriteClick={() => setFavorite(!favorite)}
                onBack={() => window.history.back()}
                slides={[
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg', videoSrc: '/asset-manager/ivi/ios/files/video/trailer.mp4' },
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg' },
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg' },
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg' },
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg' },
                ]}
                videoSrc="/asset-manager/ivi/ios/files/video/trailer.mp4"
                posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                progress={30}
            />

            <SeriesMetadataAndCta
                layout="detail"
                matchPercent={97}
                title="Во все тяжкие"
                overline="Сериал"
                rating="9,2"
                meta={['2008', '18+', '5\u00A0сезонов']}
                genres={['Драма', 'Криминал', 'Триллер']}
                description={'Школьный учитель химии из Альбукерке узнаёт о\u00A0смертельном диагнозе и\u00A0начинает варить метамфетамин, чтобы обеспечить семью. Тихий семьянин шаг за\u00A0шагом превращается в\u00A0хладнокровного наркобарона.'}
                ctaTitle="Смотреть"
                ctaSubtitle={'1\u00A0сезон, 1\u00A0серия'}
            />

            <SeasonsAndEpisodes
                notificationText={notifications ? 'Уведомления включены' : 'Сообщить о\u00A0новых сериях'}
                onNotify={() => setNotifications(!notifications)}
                layout="detail"
                seasons={[
                    { id: 's1', title: 'Сезон 1' },
                    { id: 's2', title: 'Сезон 2' },
                    { id: 's3', title: 'Сезон 3' },
                    { id: 's4', title: 'Сезон 4' },
                    { id: 's5', title: 'Сезон 5' },
                ]}
                activeIndex={0}
                episodes={[
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg', title: '1\u00A0серия. Пилот', duration: '58\u00A0мин', isCurrent: true },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg', title: '2\u00A0серия. Кот в\u00A0мешке', duration: '48\u00A0мин' },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: '3\u00A0серия. Мешок с\u00A0проблемами', duration: '48\u00A0мин' },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg', title: '4\u00A0серия. Рак', duration: '48\u00A0мин' },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg', title: '5\u00A0серия. Серое вещество', duration: '48\u00A0мин' },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep6.jpg', title: '6\u00A0серия. Безумный', duration: '47\u00A0мин' },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep7.jpg', title: '7\u00A0серия. Сделка', duration: '48\u00A0мин' },
                ]}
            />

            <CastAndCrew
                layout="detail"
                header="Актёры и создатели"
                people={[
                    { name: 'Винс', surname: 'Гиллиган', quantity: 'Создатель', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Брайан', surname: 'Крэнстон', quantity: 'Актёр', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Аарон', surname: 'Пол', quantity: 'Актёр', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Анна', surname: 'Ганн', quantity: 'Актриса', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Дин', surname: 'Норрис', quantity: 'Актёр', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Боб', surname: 'Оденкерк', quantity: 'Актёр', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Бетси', surname: 'Брандт', quantity: 'Актриса', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Джанкарло', surname: 'Эспозито', quantity: 'Актёр', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                ]}
            />

            <SimilarContent
                layout="detail"
                header="Похожее"
                posters={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/se7en_1995.jpg', textBadgeText: 'Эксклюзив', textBadgeVariant: 'hanoi' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/parasite_2019.jpg', textBadgeText: 'Хит', textBadgeVariant: 'madrid' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/city_of_god_2002.jpg' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/oldboy_2003.jpg' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/fight_club_1999.jpg' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/the_silence_of_the_lambs_1991.jpg' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/goodfellas_1990.jpg' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/american_history_x_1998.jpg' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/pulp_fiction_1994.jpg' },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { NetflixTitleScreen };
