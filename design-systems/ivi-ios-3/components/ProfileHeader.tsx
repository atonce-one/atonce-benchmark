import { useState } from 'react';
import { Avatar } from './Avatar';
import { Button } from './Button';
import { Section } from './Section';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type ProfileHeaderProps = {
    name?: Text;
    balance?: Text;
    avatarSrc?: ImagePath;
    settingsIconSrc?: ImagePath;
    pullIconSrc?: ImagePath;
    editIconSrc?: ImagePath;
    switchIconSrc?: ImagePath;
    switchLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    onSettingsClick?: () => void;
    onNotificationsClick?: () => void;
    onEditClick?: () => void;
    onSwitchAccount?: () => void;
};

/**
 * Section. The profile hero: icon buttons around the avatar, the name with balance, and a switch-account button; not the top app bar.
 * The profile identity block. Do not confuse it with Navbar.
 * Copy one of these:
 * - Default — <ProfileHeader />.
 * @labels ivi, section
 */
const ProfileHeader = ({
    name = "Andrew",
    balance = "$308 balance",
    avatarSrc = "/asset-manager/ivi/ios/files/profile_images/avatar",
    settingsIconSrc = "/asset-manager/ivi/ios/files/profile_images/settings_16.svg",
    pullIconSrc = "/asset-manager/ivi/ios/files/profile_images/pull_16.svg",
    editIconSrc = "/asset-manager/ivi/ios/files/profile_images/edit_16.svg",
    switchIconSrc = "/asset-manager/ivi/ios/files/profile_images/change_16.svg",
    switchLabel = "Switch Account",
    spacingTop = 0,
    spacingBottom = 0,
    onSettingsClick,
    onNotificationsClick,
    onEditClick,
    onSwitchAccount,
}: ProfileHeaderProps) => (
    <Section spacingTop={spacingTop} spacingBottom={spacingBottom} sidePadding="None" gap="None">
        <div className="flex flex-col items-center gap-4 pt-4 pb-6">
            <div className="flex w-full items-center justify-between px-4">
                <Button
                    style="secondaryOverlay"
                    size={40}
                    iconMode="onlyIcon"
                    ariaLabel="Settings"
                    onClick={onSettingsClick}
                    icon={<img src={settingsIconSrc} alt="" className="size-4" />}
                />
                <Avatar size="rona" imageSrc={avatarSrc} fallbackImageSrc="" />
                <Button
                    style="secondaryOverlay"
                    size={40}
                    iconMode="onlyIcon"
                    ariaLabel="Notifications"
                    onClick={onNotificationsClick}
                    icon={<img src={pullIconSrc} alt="" className="size-4" />}
                />
            </div>

            <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-1.5">
                    <span className="m-0 text-title-s font-bold text-text-base-primary">{name}</span>
                    <Button
                        style="tertiarySubtle"
                        size={24}
                        iconMode="onlyIcon"
                        assetSize="medium"
                        ariaLabel="Edit profile"
                        onClick={onEditClick}
                        icon={<img src={editIconSrc} alt="" className="size-5 opacity-56" />}
                    />
                </div>
                <span className="m-0 text-body font-regular text-text-base-tertiary">{balance}</span>
            </div>

            <div className="w-full px-4">
                <Button
                    style="makoto"
                    size="sybre"
                    iconMode="withIcon"
                    fullWidth
                    onClick={onSwitchAccount}
                    icon={<img src={switchIconSrc} alt="" className="size-4" />}
                    label={switchLabel}
                />
            </div>
        </div>
    </Section>
);

export const profileHeaderMeta = {
    balance: { hideable: true },
    avatarSrc: { hideable: true, label: 'Avatar' },
    settingsIconSrc: { label: 'Settings icon' },
    pullIconSrc: { label: 'Notifications icon' },
    editIconSrc: { label: 'Edit icon' },
    switchIconSrc: { label: 'Switch icon' },
    switchLabel: { label: 'Switch button' },
    onSettingsClick: { hidden: true },
    onNotificationsClick: { hidden: true },
    onEditClick: { hidden: true },
    onSwitchAccount: { hidden: true },
} satisfies PropMeta<ProfileHeaderProps>;

export const profileHeaderVariants = [
    { name: 'Default', element: <ProfileHeader /> },
    {
        name: 'Russian copy',
        element: <ProfileHeader name="Андрей" balance="Баланс 308 ₽" switchLabel="Сменить аккаунт" />,
    },
    {
        name: 'Long name',
        element: <ProfileHeader name="Константин Константинопольский" balance="Баланс 1 250 ₽" switchLabel="Сменить аккаунт" />,
    },
] satisfies ComponentVariants;

const Preview = () => {
    const [action, setAction] = useState("Выберите действие в шапке");
    return (
        <div className="bg-surface-base-page">
            <ProfileHeader
                onSettingsClick={() => setAction("Выбраны настройки")}
                onNotificationsClick={() => setAction("Выбраны уведомления")}
                onEditClick={() => setAction("Выбрано редактирование профиля")}
                onSwitchAccount={() => setAction("Выбрана смена аккаунта")}
            />
            <div role="status" className="p-4 font-sans text-text-base-secondary">
                {action}
            </div>
        </div>
    );
};

export { ProfileHeader };
export { Preview as ProfileHeaderPreview };
