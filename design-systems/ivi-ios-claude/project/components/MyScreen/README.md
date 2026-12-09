A screen of the product, composed from this system's components: `my.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { BlockHeader } from './components/BlockHeader';
import { Section } from './components/Section';
import { Navbar } from './components/Navbar';
import { TabBarApp } from './components/TabBarApp';
import { ContinueWatching } from './components/ContinueWatching';
import { PosterShelf } from './components/PosterShelf';
import { Sticky } from './components/Sticky';

/**
 * ## Page: My
 *
 * Personal library surface ("My Stuff"). The top chrome is the iOS `StatusBar`
 * only (`Navbar showStatusBar showNavigation={false}`) pinned via `Sticky side="top"`; the bottom
 * `TabBarApp` via `Sticky side="bottom"`, with the "My Stuff" tab active.
 *
 * The body is the page title followed by five shelves: `ContinueWatching`
 * (wide cards with a progress bar) and four `PosterShelf` rows of vertical
 * posters — watchlist, purchases, downloads and history. Every shelf scrolls
 * horizontally to the screen edges while its header keeps the page gutter.
 */

function MyScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation={false} />
            </Sticky>

            <Section spacingTop={4} spacingBottom={6} gap="None">
                <BlockHeader header="Моё" size="page" />
            </Section>

            <ContinueWatching
                header="Продолжить просмотр"
                items={[
                    {
                        posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg",
                        title: "Во все тяжкие",
                        subtitle: "Сезон 1, серия 8",
                        remainingTime: "Осталось 12 мин",
                        progress: 65,
                    },
                    {
                        posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg",
                        title: "Интерстеллар",
                        subtitle: "2014",
                        remainingTime: "Осталось 28 мин",
                        progress: 35,
                    },
                    {
                        posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg",
                        title: "Тёмный рыцарь",
                        subtitle: "2008",
                        remainingTime: "Осталось 18 мин",
                        progress: 42,
                    },
                ]}
            />

            <PosterShelf
                header="Смотреть позже"
                posters={[
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/inception_2010.jpg", ageValue: "16+" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/parasite_2019.jpg", ageValue: "18+" },
                    {
                        imageSrc: "/asset-manager/ivi/ios/files/posters/the_shawshank_redemption_1994.jpg",
                        textBadgeText: "Выбор редакции",
                        textBadgeVariant: "error",
                        ageValue: "16+",
                    },
                    {
                        imageSrc: "/asset-manager/ivi/ios/files/posters/whiplash_2014.jpg",
                        subscriptionBadgeBrand: "ivi",
                        subscriptionBadgeStyle: "brand",
                        ageValue: "16+",
                    },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/spirited_away_2001.jpg", ageValue: "6+" },
                ]}
            />

            <PosterShelf
                header="Покупки"
                posters={[
                    {
                        imageSrc: "/asset-manager/ivi/ios/files/posters/the_godfather_1972.jpg",
                        subscriptionBadgeBrand: "ivi",
                        subscriptionBadgeStyle: "brand",
                        ageValue: "18+",
                    },
                    {
                        imageSrc: "/asset-manager/ivi/ios/files/posters/pulp_fiction_1994.jpg",
                        textBadgeText: "Моё",
                        textBadgeVariant: "info",
                        ageValue: "18+",
                    },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/forrest_gump_1994.jpg", ageValue: "12+" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/back_to_the_future_1985.jpg", ageValue: "6+" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/the_lion_king_1994.jpg", ageValue: "0+" },
                ]}
            />

            <PosterShelf
                header="Загрузки"
                posters={[
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/the_wild_robot_2024.jpg", ageValue: "6+" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/howl_s_moving_castle_2004.jpg", ageValue: "0+" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/your_name_2016.jpg", ageValue: "12+" },
                ]}
            />

            <PosterShelf
                header="История"
                posters={[
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/fight_club_1999.jpg", ageValue: "18+" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/se7en_1995.jpg", ageValue: "18+" },
                    {
                        imageSrc: "/asset-manager/ivi/ios/files/posters/the_matrix_1999.jpg",
                        textBadgeText: "Эксклюзив",
                        textBadgeVariant: "error",
                        ageValue: "16+",
                    },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/the_green_mile_1999.jpg", ageValue: "16+" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/oldboy_2003.jpg", ageValue: "18+" },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp
                    activeIndex={3}
                    showGradient
                />
            </Sticky>
        </>
    );
}

export { MyScreen };
```
