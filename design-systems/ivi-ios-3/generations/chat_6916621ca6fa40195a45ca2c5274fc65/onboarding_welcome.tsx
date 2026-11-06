import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Button } from '@ds/components/Button';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Onboarding · Welcome
 *
 * First onboarding step: a full-bleed poster fan fading to the page, the ivi value headline,
 * step dots 1 of 4, one primary «Начать» button and one secondary text action.
 * Transparent Navbar with the status bar floats over the hero; no back button, no tab bar.
 */
function OnboardingWelcomeScreen() {
  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar showStatusBar surface="transparent" showBackButton={false} />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero
          layout="fan"
          artworkMode="figmaFan"
          showLogo={false}
          title="Кино, сериалы и мультфильмы в&nbsp;одном месте"
          posters={[
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_c9b1c0f6167e42fea51c37e119ea2d94/content', alt: 'Фоллаут' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_28c55a0204454775aa484a7ed30d4d08/content', alt: 'Игра в кальмара' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Первый отдел' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_9747d14809e24a9da456488a3aadd172/content', alt: 'Медведь' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content', alt: 'Всё везде и сразу' },
          ]}
          glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
        />
      </Section>
      <Section background="Primary" spacingTop={2} spacingBottom={6} gap="Wide">
        <p className="text-center text-body text-text-base-secondary">
          Тысячи фильмов и&nbsp;сериалов без рекламы — смотрите дома, в&nbsp;дороге и&nbsp;на&nbsp;большом экране
        </p>
        <div className="flex justify-center">
          <SlidePoints count={4} activeIndex={0} label="Шаг 1 из 4" />
        </div>
      </Section>
      <Section background="Primary" spacingTop={0} spacingBottom={8} gap="Small">
        <Button style="primary" size={56} fullWidth label="Начать" />
        <Button style="tertiary" size={40} fullWidth label="У меня уже есть аккаунт" />
      </Section>
      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export { OnboardingWelcomeScreen };
