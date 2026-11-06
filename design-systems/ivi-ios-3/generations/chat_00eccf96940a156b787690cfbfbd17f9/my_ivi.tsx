import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { ContinueWatching } from '@ds/components/ContinueWatching';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Sticky } from '@ds/components/Sticky';

function MyIviScreen() {
    const [activeTab, setActiveTab] = useState(3);

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation={false} />
            </Sticky>

            <Navbar size="large" style="trugu" showTitle showBackButton={false} spacingTop={4} spacingBottom={6} title="Моё ivi" />

            <ContinueWatching
                header="Продолжить просмотр"
                items={[
                    {
                        posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg',
                        title: '13 клиническая',
                        subtitle: '1 сезон, 2 серия',
                        remainingTime: 'Осталось 12 мин',
                        progress: 65,
                    },
                    {
                        posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg',
                        title: '13 клиническая',
                        subtitle: '1 сезон, 5 серия',
                        remainingTime: 'Осталось 28 мин',
                        progress: 35,
                    },
                    {
                        posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg',
                        title: '13 клиническая. Тизер',
                        subtitle: '2022',
                        remainingTime: 'Осталось 1 мин',
                        progress: 42,
                    },
                ]}
            />

            <PosterShelf
                header="Загрузки"
                posters={[
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_8f8f01c890dc4af88792f8ea991c6909/content', ageValue: '0+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_3037f3d59f104062a13f6d5c83b3f71a/content', ageValue: '0+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_5de7d62679394bb29c3775835a214eda/content', ageValue: '6+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_82a543477852488ba693e591dc657ca3/content', ageValue: '6+' },
                ]}
            />

            <PosterShelf
                header="История"
                posters={[
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_262b72fd435c44c19e373b9702bbf046/content', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_7a3a5c6a72c64a46a946831b1165b1d7/content', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ccefef3906b94daa93439105f78e0c1c/content', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content', ageValue: '12+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content', ageValue: '18+' },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={activeTab} showGradient onItemClick={setActiveTab} />
            </Sticky>
        </>
    );
}

export default MyIviScreen;
export { MyIviScreen };
