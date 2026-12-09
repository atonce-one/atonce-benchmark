import { Section } from './Section';
import { Tile } from './Tile';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type ProfileMenuItem = {
    title: Text;
    iconSrc: ImagePath;
};

type ProfileMenuProps = {
    items?: ProfileMenuItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

const profileMenuDefaultItems: ProfileMenuItem[] = [
    { title: "My Accounts", iconSrc: "/asset-manager/ivi/ios/files/profile_images/avatar_32.svg" },
    { title: "Purchases", iconSrc: "/asset-manager/ivi/ios/files/profile_images/payment_32.svg" },
    { title: "Watchlist", iconSrc: "/asset-manager/ivi/ios/files/profile_images/favorite_32.svg" },
    { title: "History", iconSrc: "/asset-manager/ivi/ios/files/profile_images/history_32.svg" },
    { title: "My Devices", iconSrc: "/asset-manager/ivi/ios/files/profile_images/anyDev_32.svg" },
    { title: "Payment Methods", iconSrc: "/asset-manager/ivi/ios/files/profile_images/card_32.svg" },
    { title: "Sign In With Code", iconSrc: "/asset-manager/ivi/ios/files/profile_images/smartTv_32.svg" },
    { title: "Receipts", iconSrc: "/asset-manager/ivi/ios/files/profile_images/invoice_32.svg" },
    { title: "Help", iconSrc: "/asset-manager/ivi/ios/files/profile_images/support_32.svg" },
];

/**
 * Section. A two-column grid of profile tiles (accounts, purchases, watchlist, history); not one settings row.
 * Do not replace it with one Cell, and do not use the promo column ProfilePromos.
 * Copy one of these:
 * - Full menu — <ProfileMenu />.
 * - Short menu — <ProfileMenu items={[ {title: "Вход по коду", iconSrc: "/asset-manager/ivi/ios/files/profile_images/smartTv_32.svg"}, {title: "Помощь", iconSrc: "/asset-manager/ivi/ios/files/profile_images/support_32.svg"}, ]} />.
 * @labels ivi, section
 */
const ProfileMenu = ({ items = profileMenuDefaultItems, spacingTop = 0, spacingBottom = 6 }: ProfileMenuProps) => (
    <Section spacingTop={spacingTop} spacingBottom={spacingBottom} gap="Medium">
        <div className="grid grid-cols-2 gap-2 *:h-profile-menu-tile *:w-full *:min-w-0">
            {items.map((item, index) => (
                <Tile key={index} type="tornor" contentType="icon" iconSrc={item.iconSrc} title={item.title} />
            ))}
        </div>
    </Section>
);

export const profileMenuMeta = {
    items: { label: 'Tiles' },
} satisfies PropMeta<ProfileMenuProps>;

export const profileMenuVariants = [
    { name: 'Full menu', element: <ProfileMenu /> },
    {
        name: 'Russian copy',
        element: (
            <ProfileMenu
                items={[
                    { title: "Мои аккаунты", iconSrc: "/asset-manager/ivi/ios/files/profile_images/avatar_32.svg" },
                    { title: "Покупки", iconSrc: "/asset-manager/ivi/ios/files/profile_images/payment_32.svg" },
                    { title: "Смотреть позже", iconSrc: "/asset-manager/ivi/ios/files/profile_images/favorite_32.svg" },
                    { title: "История просмотров", iconSrc: "/asset-manager/ivi/ios/files/profile_images/history_32.svg" },
                    { title: "Мои устройства", iconSrc: "/asset-manager/ivi/ios/files/profile_images/anyDev_32.svg" },
                    { title: "Способы оплаты", iconSrc: "/asset-manager/ivi/ios/files/profile_images/card_32.svg" },
                ]}
            />
        ),
    },
    {
        name: 'Short menu',
        element: (
            <ProfileMenu
                items={[
                    { title: "Вход по коду", iconSrc: "/asset-manager/ivi/ios/files/profile_images/smartTv_32.svg" },
                    { title: "Помощь", iconSrc: "/asset-manager/ivi/ios/files/profile_images/support_32.svg" },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <ProfileMenu />
    </div>
);

export { ProfileMenu };
export { Preview as ProfileMenuPreview };
