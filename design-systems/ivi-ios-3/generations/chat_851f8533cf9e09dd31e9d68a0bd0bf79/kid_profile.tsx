import { Navbar } from '@ds/components/Navbar';
import { PosterShelf } from '@ds/components/PosterShelf';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Kid profile
 *
 * Результат онбординга детского профиля: закреплённый Navbar с аккаунтом Алисы,
 * две полки детского контента и закреплённый TabBarApp.
 */
function KidProfileScreen() {
    const handleAccountClick = () => {
        // Переход на переключение профиля обрабатывает хост-приложение.
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    account={{
                        title: 'Алиса',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_490071a1a95b45d997dff7be94864fdb/content',
                        onAccountClick: handleAccountClick,
                    }}
                />
            </Sticky>

            <PosterShelf
                header="Мультфильмы для Алисы"
                spacingTop={4}
                posters={[
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_8f8f01c890dc4af88792f8ea991c6909/content', ageValue: '0+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_1df2387d7f744950aa9f27be6d7786a1/content', ageValue: '0+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_39aa2be2f961410ebc57aeb31d28c26f/content', ageValue: '0+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_5f0f228b814f461cb38a3b636711c46f/content', ageValue: '0+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_224fe22bf63e4ca89b12cb6acbd8cc7d/content', ageValue: '6+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_5630ef5f7db74e0390f3aa61e3e47c99/content', ageValue: '6+' },
                ]}
            />

            <PosterShelf
                header="Сказки и мультсериалы"
                posters={[
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_82a543477852488ba693e591dc657ca3/content', ageValue: '6+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_991e609d302a42a9afccfd6c9ddec869/content', ageValue: '0+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_24ad7f90006041668a23e9cdbe39257e/content', ageValue: '0+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_7fa2627ea93c49739107139afe1fbb5b/content', ageValue: '0+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_4a1e6f565f8c45d3bbdcd92605feeacc/content', ageValue: '6+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_0749a908c1b04cd2b15ff868bc8aff87/content', ageValue: '0+' },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { KidProfileScreen };
