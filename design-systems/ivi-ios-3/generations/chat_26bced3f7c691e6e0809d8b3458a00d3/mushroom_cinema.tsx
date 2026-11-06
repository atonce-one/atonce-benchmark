import { Navbar } from '@ds/components/Navbar';
import { PosterShelf } from '@ds/components/PosterShelf';
import { PromoSlider } from '@ds/components/PromoSlider';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Грибное кино
 *
 * Подборка каталога: заголовок, промо-карусель, две полки постеров.
 */
function MushroomCinemaScreen() {
    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar layout="compact" surface="transparent" />
            </Sticky>

            <Navbar showBackButton spacingBottom={0} />

            <Navbar
                size="large"
                style="trugu"
                titleSize="pageLarge"
                showTitle
                title="Грибное кино"
                spacingBottom={2}
            />

            <PromoSlider
                slides={[
                    {
                        id: 'the_last_of_us',
                        image: '/api/v0/assets/by-global-id/gid_asset_7eaa8c547736402692ceedae3b951f8a/content',
                        logo: '',
                        title: 'Одни из нас',
                        synopsis: 'Мир захватил грибок-кордицепс. Джоэл и Элли пробираются через заросшую Америку',
                        link: '#',
                        buttonText: 'Смотреть',
                        badge: '18+',
                    },
                    {
                        id: 'mononoke',
                        image: '/api/v0/assets/by-global-id/gid_asset_cb09d7e080964986a0825549a3a27828/content',
                        logo: '',
                        title: 'Принцесса Мононоке',
                        synopsis: 'Древний лес, духи и битва за природу',
                        link: '#',
                        buttonText: 'Смотреть',
                        badge: '12+',
                    },
                ]}
            />

            <PosterShelf
                spacingTop={6}
                header="Грибной лес на экране"
                showSeeAll
                spacingBottom={6}
                posters={[
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_cb09d7e080964986a0825549a3a27828/content', alt: 'Принцесса Мононоке', ageValue: '12+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_0bb664fa7b8f4c56899bcbfb84ee9314/content', alt: 'Унесённые призраками', ageValue: '6+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_fe49c960dd7c413f9e493266dc3a5690/content', alt: 'В лесу мерцающих светлячков', ageValue: '12+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_9f4a5b0a9ddb447083f25769b682b057/content', alt: 'Алиса', ageValue: '12+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_d6395cbc7e9c4bd79ee612d85a4b06b7/content', alt: 'Дикий робот', ageValue: '6+' },
                ]}
            />

            <PosterShelf
                header="Споры и заражение"
                showSeeAll
                spacingBottom={8}
                posters={[
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content', alt: 'Одни из нас', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ccefef3906b94daa93439105f78e0c1c/content', alt: 'Одни из нас', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_e38ad211502f49a8b664fd3e95bcc92a/content', alt: 'Одни из нас', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_c8d07accb8b34a478ad190d0e2c27bb6/content', alt: 'Одни из нас', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_44d91c207e9847b498d92086d8362a48/content', alt: 'Паразиты', ageValue: '18+' },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={1} animateOnScroll={false} parentBottomPadding={0} />
            </Sticky>
        </>
    );
}

export { MushroomCinemaScreen };
