import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { ContinueWatching } from '@ds/components/ContinueWatching';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Cancel — step 3 of 10
 *
 * Retention flow: reminds the viewer of started episodes and the watchlist
 * that become unavailable without the subscription.
 */
function CancelWatchingScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    size="small"
                    title="Шаг 3 из 10"
                />
            </Sticky>

            <Navbar
                size="large"
                style="trugu"
                showTitle
                showBackButton={false}
                spacingTop={4}
                spacingBottom={6}
                title="Без подписки это станет недоступно"
            />

            <ContinueWatching
                header="Вы не досмотрели"
                items={[
                    {
                        posterUrl: "/api/v0/assets/by-global-id/gid_asset_faa441e4f6cd447b8ec200334ee0f4d9/content",
                        title: "13 клиническая",
                        subtitle: "Сезон 1, серия 4",
                        remainingTime: "Осталось 18 мин",
                        progress: 62,
                    },
                    {
                        posterUrl: "/api/v0/assets/by-global-id/gid_asset_d4cbdb0317b546c58013bf38ce5e02e4/content",
                        title: "13 клиническая",
                        subtitle: "Сезон 1, серия 6",
                        remainingTime: "Осталось 34 мин",
                        progress: 28,
                    },
                    {
                        posterUrl: "/api/v0/assets/by-global-id/gid_asset_ae5c40e89e9e42c39049273a3ec0e372/content",
                        title: "13 клиническая",
                        subtitle: "Сезон 1, серия 8",
                        remainingTime: "Осталось 7 мин",
                        progress: 85,
                    },
                ]}
            />

            <PosterShelf
                header="В избранном"
                posters={[
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_49e74f5056534c37a4b507632c2cbb27/content", ageValue: "12+" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_6615f8d817344691b4eb1be6a4a6604e/content", ageValue: "18+" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_cd412f3d6c6c4c39beaa46bc7d0adc5a/content", ageValue: "16+" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_76084a5936cd436aaf43db96c2210a65/content", ageValue: "12+" },
                    { imageSrc: "/api/v0/assets/by-global-id/gid_asset_192a4ad4ad004ab28cf06d9f0fed6580/content", ageValue: "16+" },
                ]}
            />

            <Section spacingTop={6} spacingBottom={8} gap="Small">
                <Button
                    style="primary"
                    size={56}
                    fullWidth
                    label="Досмотреть с подпиской"
                />
                <Button
                    style="secondaryOverlay"
                    size={56}
                    fullWidth
                    label="Продолжить отмену"
                    href="cancel_step_4"
                />
            </Section>
        </>
    );
}

export { CancelWatchingScreen };
export default CancelWatchingScreen;
