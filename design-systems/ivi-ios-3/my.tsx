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

export function MyScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation={false} />
            </Sticky>

            <Navbar size="large" style="trugu" showTitle showBackButton={false} spacingTop={4} spacingBottom={6} title="My Stuff" />

            <ContinueWatching
                header="Continue Watching"
                items={[
                    {
                        posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg",
                        title: "Breaking Bad",
                        subtitle: "Season 1, Episode 8",
                        remainingTime: "12 min left",
                        progress: 65,
                    },
                    {
                        posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg",
                        title: "Interstellar",
                        subtitle: "2014",
                        remainingTime: "28 min left",
                        progress: 35,
                    },
                    {
                        posterUrl: "/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg",
                        title: "The Dark Knight",
                        subtitle: "2008",
                        remainingTime: "18 min left",
                        progress: 42,
                    },
                ]}
            />

            <PosterShelf headerImageSrc="/api/v0/base/ivi-ios/asset-content-by-id/gid_asset_58055c19fc6044c19745290da590c66d/content"
                header="Watchlist"
                posters={[
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/inception_2010.jpg", ageValue: "16+" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/parasite_2019.jpg", ageValue: "18+" },
                    {
                        imageSrc: "/asset-manager/ivi/ios/files/posters/the_shawshank_redemption_1994.jpg",
                        textBadgeText: "Editors' Pick",
                        textBadgeVariant: "hanoi",
                        ageValue: "16+",
                    },
                    {
                        imageSrc: "/asset-manager/ivi/ios/files/posters/whiplash_2014.jpg",
                        subscriptionBadgeBrand: "ivi",
                        subscriptionBadgeStyle: "linus",
                        ageValue: "16+",
                    },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/spirited_away_2001.jpg", ageValue: "6+" },
                ]}
            />

            <PosterShelf
                header="Purchases"
                posters={[
                    {
                        imageSrc: "/asset-manager/ivi/ios/files/posters/the_godfather_1972.jpg",
                        subscriptionBadgeBrand: "ivi",
                        subscriptionBadgeStyle: "linus",
                        ageValue: "18+",
                    },
                    {
                        imageSrc: "/asset-manager/ivi/ios/files/posters/pulp_fiction_1994.jpg",
                        textBadgeText: "Mine",
                        textBadgeVariant: "alexandria",
                        ageValue: "18+",
                    },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/forrest_gump_1994.jpg", ageValue: "12+" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/back_to_the_future_1985.jpg", ageValue: "6+" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/the_lion_king_1994.jpg", ageValue: "0+" },
                ]}
            />

            <PosterShelf
                header="Downloads"
                posters={[
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/the_wild_robot_2024.jpg", ageValue: "6+" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/howl_s_moving_castle_2004.jpg", ageValue: "0+" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/your_name_2016.jpg", ageValue: "12+" },
                ]}
            />

            <PosterShelf
                header="History"
                posters={[
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/fight_club_1999.jpg", ageValue: "18+" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/se7en_1995.jpg", ageValue: "18+" },
                    {
                        imageSrc: "/asset-manager/ivi/ios/files/posters/the_matrix_1999.jpg",
                        textBadgeText: "Exclusive",
                        textBadgeVariant: "hanoi",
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
