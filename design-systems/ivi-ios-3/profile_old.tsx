import { Navbar } from './components/Navbar';
import { TabBarApp } from './components/TabBarApp';
import { ProfileHeader } from './components/ProfileHeader';
import { ProfilePromos } from './components/ProfilePromos';
import { ProfileMenu } from './components/ProfileMenu';
import { ProfileFooter } from './components/ProfileFooter';
import { Sticky } from './components/Sticky';

/**
 * ## Page: Profile
 *
 * Account surface. The top chrome is just the iOS `StatusBar` (`Navbar showStatusBar showNavigation={false}`), pinned via `Sticky side="top"`; the bottom `TabBarApp` via
 * `Sticky side="bottom"`. The body is a flat stack of content sections:
 * `ProfileHeader` (avatar + name + balance + switch account) followed by
 * `ProfilePromos` (subscription bricks), `ProfileMenu` (menu tile grid) and
 * `ProfileFooter` (logout button).
 */

export function ProfileScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation={false} />
            </Sticky>

            <ProfileHeader
                name="Andrew"
                balance="420 ₽ balance"
                avatarSrc="/asset-manager/ivi/ios/files/profile_images/avatar"
            />

            <ProfilePromos
                items={[
                    {
                        header: "Share your plan",
                        subheader: "2 open spots left",
                        backgroundImage: "/asset-manager/ivi/ios/files/profile_images/640x320",
                        textBadge: "free",
                    },
                    {
                        header: "All plans",
                        subheader: "Active",
                        hasIcon: true,
                        iconSrc: "/asset-manager/ivi/ios/files/profile_images/quality_32.svg",
                    },
                    {
                        header: "Promo code",
                        subheader: "Redeem",
                        hasIcon: true,
                        iconSrc: "/asset-manager/ivi/ios/files/profile_images/certificate_32.svg",
                    },
                ]}
            />

            <ProfileMenu
                items={[{ title: "Purchases", iconSrc: "/api/v0/base/ivi-ios/asset-content/ivi/ios/files/profile_images/payment_32.svg" }, { title: "My Accounts", iconSrc: "/api/v0/base/ivi-ios/asset-content/ivi/ios/files/profile_images/avatar_32.svg" }, { title: "Watchlist", iconSrc: "/api/v0/base/ivi-ios/asset-content/ivi/ios/files/profile_images/favorite_32.svg" }, { title: "History", iconSrc: "/api/v0/base/ivi-ios/asset-content/ivi/ios/files/profile_images/history_32.svg" }, { title: "My Devices", iconSrc: "/api/v0/base/ivi-ios/asset-content/ivi/ios/files/profile_images/anyDev_32.svg" }, { title: "Payment Methods", iconSrc: "/api/v0/base/ivi-ios/asset-content/ivi/ios/files/profile_images/card_32.svg" }, { title: "Sign in with Code", iconSrc: "/api/v0/base/ivi-ios/asset-content/ivi/ios/files/profile_images/smartTv_32.svg" }, { title: "Receipts", iconSrc: "/api/v0/base/ivi-ios/asset-content/ivi/ios/files/profile_images/invoice_32.svg" }, { title: "Help", iconSrc: "/api/v0/base/ivi-ios/asset-content/ivi/ios/files/profile_images/support_32.svg" }]}
            />

            <ProfileFooter label="Sign Out" />

            <Sticky side="bottom">
                <TabBarApp
                    activeIndex={0}
                    showGradient
                />
            </Sticky>
        </>
    );
}
