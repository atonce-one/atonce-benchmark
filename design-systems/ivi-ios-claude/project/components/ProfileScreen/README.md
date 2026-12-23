A screen of the product, composed from this system's components: `profile_old.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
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

function ProfileScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation={false} />
            </Sticky>

            <ProfileHeader
                name="Андрей"
                balance="420 ₽ на балансе"
                avatarSrc="/asset-manager/ivi/ios/files/profile_images/avatar"
            />

            <ProfilePromos
                items={[
                    {
                        header: "Поделиться подпиской",
                        subheader: "Осталось 2 места",
                        backgroundImage: "/asset-manager/ivi/ios/files/profile_images/640x320",
                        textBadge: "бесплатно",
                    },
                    {
                        header: "Все подписки",
                        subheader: "Активна",
                        hasIcon: true,
                        iconSrc: "/asset-manager/ivi/ios/files/profile_images/quality_32.svg",
                    },
                    {
                        header: "Промокод",
                        subheader: "Активировать",
                        hasIcon: true,
                        iconSrc: "/asset-manager/ivi/ios/files/profile_images/certificate_32.svg",
                    },
                ]}
            />

            <ProfileMenu
                items={[{ title: "Покупки", iconSrc: "/asset-manager/ivi/ios/files/profile_images/payment_32.svg" }, { title: "Мои аккаунты", iconSrc: "/asset-manager/ivi/ios/files/profile_images/avatar_32.svg" }, { title: "Смотреть позже", iconSrc: "/asset-manager/ivi/ios/files/profile_images/favorite_32.svg" }, { title: "История", iconSrc: "/asset-manager/ivi/ios/files/profile_images/history_32.svg" }, { title: "Мои устройства", iconSrc: "/asset-manager/ivi/ios/files/profile_images/anyDev_32.svg" }, { title: "Способы оплаты", iconSrc: "/asset-manager/ivi/ios/files/profile_images/card_32.svg" }, { title: "Вход по коду", iconSrc: "/asset-manager/ivi/ios/files/profile_images/smartTv_32.svg" }, { title: "Чеки", iconSrc: "/asset-manager/ivi/ios/files/profile_images/invoice_32.svg" }, { title: "Помощь", iconSrc: "/asset-manager/ivi/ios/files/profile_images/support_32.svg" }]}
            />

            <ProfileFooter label="Выйти" />

            <Sticky side="bottom">
                <TabBarApp
                    activeIndex={0}
                    showGradient
                />
            </Sticky>
        </>
    );
}

export { ProfileScreen };
```
