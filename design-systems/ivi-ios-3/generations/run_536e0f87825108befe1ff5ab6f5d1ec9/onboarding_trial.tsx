import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Button } from '@ds/components/Button';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Onboarding trial
 *
 * Final onboarding step 4 of 4: a fan of posters with the ivi logo, the trial headline,
 * one line of terms, step dots, one primary button and one dismiss button. Nothing else.
 */
function OnboardingTrialScreen() {
  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar
          showStatusBar
          surface="transparent"
          showBackButton={false}
          showCloseButton
          closeButtonPosition="right"
          onCloseClick={() => window.history.back()}
        />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero
          title={'30\u00a0дней Иви бесплатно'}
          brand="ivi"
          showLogo
          layout="fan"
          artworkMode="figmaFan"
          glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
          posters={[
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: '' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: '' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Первый отдел' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: '' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: '' },
          ]}
        />
        <Section spacingTop={2} spacingBottom={0} gap="Medium">
          <p className="text-body text-text-base-secondary text-center">
            {'потом 399\u00a0₽ в\u00a0месяц, отменить можно в\u00a0любой момент'}
          </p>
          <SlidePoints count={4} activeIndex={3} label="Шаг 4 из 4" />
        </Section>
        <Section spacingTop={8} spacingBottom={12} gap="Small">
          <Button style="primary" size={56} fullWidth label="Попробовать бесплатно" />
          <Button style="tertiarySubtle" size={48} fullWidth label="Не сейчас" />
        </Section>
      </Section>
      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export { OnboardingTrialScreen };
