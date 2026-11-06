import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { ProfileHeader } from '@ds/components/ProfileHeader';
import { ProfilePromos } from '@ds/components/ProfilePromos';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Profile — Gift a subscription
 *
 * Entry point of the gift flow. The first promo tile is the festive
 * "Gift a subscription" banner; tapping it opens gift_choose_plan (host-handled).
 */
function GiftEntryProfileScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation={false} />
            </Sticky>

            <ProfileHeader
                name="Andrew"
                balance="420 ₽ balance"
                avatarSrc="/asset-manager/ivi/ios/files/profile_images/avatar"
                switchLabel="Switch account"
            />

            <ProfilePromos
                items={[
                    {
                        header: 'Gift a subscription',
                        subheader: 'Surprise someone this holiday',
                        backgroundImage: '/api/v0/assets/by-global-id/gid_asset_2559f2cdabc943379d7dae71fccdac57/content',
                        textBadge: 'new',
                    },
                    {
                        header: 'All plans',
                        subheader: 'Active',
                        hasIcon: true,
                        iconSrc: '/asset-manager/ivi/ios/files/profile_images/quality_32.svg',
                    },
                    {
                        header: 'Promo code',
                        subheader: 'Redeem',
                        hasIcon: true,
                        iconSrc: '/asset-manager/ivi/ios/files/profile_images/certificate_32.svg',
                    },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp
                    items={[
                        { icon: 'home', label: 'Home' },
                        { icon: 'search', label: 'Search' },
                        { icon: 'audio', label: 'Audio' },
                        { icon: 'favorite', label: 'My Stuff' },
                        { icon: 'signin', label: 'Profile' },
                    ]}
                    activeIndex={4}
                    showGradient
                />
            </Sticky>
        </>
    );
}

export { GiftEntryProfileScreen };
