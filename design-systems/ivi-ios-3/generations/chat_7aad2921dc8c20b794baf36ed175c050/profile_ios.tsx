import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { ProfileHeader } from '@ds/components/ProfileHeader';
import { ProfilePromos } from '@ds/components/ProfilePromos';
import { ProfileMenu } from '@ds/components/ProfileMenu';
import { ProfileFooter } from '@ds/components/ProfileFooter';
import { Sticky } from '@ds/components/Sticky';

function ProfileIosScreen() {
    const [activeTab, setActiveTab] = useState(3);

    const handleSwitchAccount = () => {
        // Заглушка: смена профиля без навигации
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation={false} />
            </Sticky>

            <ProfileHeader
                name="Андрей"
                balance="420 ₽ на счёте"
                avatarSrc="/api/v0/assets/by-global-id/gid_asset_fc1aa6278f3c4159b997b45f93750908/content"
                switchLabel="Сменить профиль"
                onSwitchAccount={handleSwitchAccount}
                onSettingsClick={() => {}}
                onNotificationsClick={() => {}}
                onEditClick={() => {}}
            />

            <ProfilePromos
                items={[
                    {
                        header: 'Поделиться подпиской',
                        subheader: 'Осталось 2 места',
                        backgroundImage: '/api/v0/assets/by-global-id/gid_asset_284832ee95cb41e990e36a672beb239e/content',
                        textBadge: 'бесплатно',
                    },
                    {
                        header: 'Все подписки',
                        subheader: 'Активна',
                        hasIcon: true,
                        iconSrc: '/api/v0/assets/by-global-id/gid_asset_b147658a1a1343438f27e8289c9906a5/content',
                    },
                    {
                        header: 'Промокод',
                        subheader: 'Активировать',
                        hasIcon: true,
                        iconSrc: '/api/v0/assets/by-global-id/gid_asset_ab463d5ece574bf6aabebc7775998afa/content',
                    },
                ]}
            />

            <ProfileMenu
                items={[
                    { title: 'Покупки', iconSrc: '/api/v0/assets/by-global-id/gid_asset_80bef3150abc4ecb9d9f413a8de50f4a/content' },
                    { title: 'Мои профили', iconSrc: '/api/v0/assets/by-global-id/gid_asset_cf4b372904b6450c818288b7cc4757e8/content' },
                    { title: 'Смотреть позже', iconSrc: '/api/v0/assets/by-global-id/gid_asset_c0db5c45754c4ef4bb2af8e907721de5/content' },
                    { title: 'История просмотров', iconSrc: '/api/v0/assets/by-global-id/gid_asset_0420ee3f54054dc99ddfd71bc9087e87/content' },
                    { title: 'Мои устройства', iconSrc: '/api/v0/assets/by-global-id/gid_asset_88d55d691e1644abac146153ce488663/content' },
                    { title: 'Способы оплаты', iconSrc: '/api/v0/assets/by-global-id/gid_asset_6bc9f35d7b1640cb9dd7e62b7cadebf4/content' },
                    { title: 'Вход по коду', iconSrc: '/api/v0/assets/by-global-id/gid_asset_b7a8859d715d40b48ff2816359b84b4f/content' },
                    { title: 'Чеки', iconSrc: '/api/v0/assets/by-global-id/gid_asset_2b40f023392940318b8a549763be7414/content' },
                    { title: 'Помощь', iconSrc: '/api/v0/assets/by-global-id/gid_asset_d62c20c8785c44ce9eeb8a47b9593560/content' },
                ]}
            />

            <ProfileFooter label="Выйти" />

            <Sticky side="bottom">
                <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
            </Sticky>
        </>
    );
}

export { ProfileIosScreen };
