import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Onboarding — Catalog
 *
 * Step 1 of 3: poster fan with the title, description, step dots and one primary button.
 */
function OnboardingCatalogScreen() {
    const posters = [
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_76084a5936cd436aaf43db96c2210a65/content', alt: 'Властелин колец: Братство кольца' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_49e74f5056534c37a4b507632c2cbb27/content', alt: 'Ирония судьбы' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_2b2844bc8a8342748bcee32767afedd4/content', alt: 'Звёздные войны: Империя наносит ответный удар' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content', alt: 'Супербратья Марио в галактике' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_6615f8d817344691b4eb1be6a4a6604e/content', alt: 'Золотое дно' },
    ];
    return (
        <>
            <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
                <Navbar
                    showStatusBar
                    surface="transparent"
                    showBackButton={false}
                    showTitle={false}
                    showExtraButton
                    extraButtonText="Пропустить"
                />
            </Sticky>
            <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
                <SubscriptionHero
                    layout="fan"
                    artworkMode="figmaFan"
                    showLogo={false}
                    title={'Тысячи фильмов и\u00A0сериалов'}
                    posters={posters}
                    glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
                />
                <Section sidePadding="Default" spacingTop={3} spacingBottom={8} gap="Wide">
                    <p className="text-center text-body-l text-text-base-secondary">
                        {'Новинки кино, российские и\u00A0зарубежные сериалы, мультфильмы и\u00A0шоу\u00A0— всё в\u00A0одном приложении'}
                    </p>
                    <div className="flex justify-center">
                        <SlidePoints count={3} activeIndex={0} label="Шаг 1 из 3" />
                    </div>
                    <Button label="Далее" style="primary" size={56} fullWidth />
                </Section>
            </Section>
        </>
    );
}

export { OnboardingCatalogScreen };
export default OnboardingCatalogScreen;
