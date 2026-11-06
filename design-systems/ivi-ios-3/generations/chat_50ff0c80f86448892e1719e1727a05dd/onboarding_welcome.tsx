import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Onboarding welcome
 *
 * First impression, step 2: a five-poster fan, a short ivi value line, slide points
 * and one primary «Начать» button leading to onboarding_phone.
 */
function OnboardingWelcomeScreen() {
    const heroPosters = [
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: '' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: '' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Первый отдел' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: '' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: '' },
    ];

    return (
        <>
            <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
                <Navbar showStatusBar surface="transparent" showBackButton={false} />
            </Sticky>
            <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
                <SubscriptionHero
                    layout="fan"
                    artworkMode="figmaFan"
                    posters={heroPosters}
                    title="Тысячи фильмов и сериалов"
                    glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
                />
                <Section spacingTop={2} spacingBottom={0} gap="Medium">
                    <p className="text-body text-text-base-secondary text-center">
                        Новинки, эксклюзивы Иви и&nbsp;классика кино
                    </p>
                    <SlidePoints count={3} activeIndex={0} label="Слайд 1 из 3" />
                </Section>
                <Section spacingTop={8} spacingBottom={8} gap="Small">
                    <Button style="primary" size={56} fullWidth label="Начать" href="onboarding_phone" />
                    <Button style="tertiary" size={56} fullWidth label="У меня уже есть аккаунт" />
                </Section>
            </Section>
        </>
    );
}

export { OnboardingWelcomeScreen };
