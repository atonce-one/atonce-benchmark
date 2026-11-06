import { Sticky } from '@ds/components/Sticky';
import { StatusBar } from '@ds/components/StatusBar';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Onboarding · Welcome
 *
 * Step 1 of the taste onboarding: the ivi poster fan, a short value proposition
 * and one primary action pinned at the bottom.
 */
function OnboardingWelcomeScreen() {
  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding>
        <StatusBar surface="transparent" />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingTop={0} spacingBottom={0} gap="None">
        <SubscriptionHero
          layout="fan"
          artworkMode="figmaFan"
          brand="ivi"
          title="ivi"
          showLogo
          posters={[
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: '' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: '' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'First Department poster' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: '' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: '' },
          ]}
          glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
        />
      </Section>
      <Section spacingTop={6} spacingBottom={6} gap="Small">
        <h1 className="text-title-m font-bold text-text-base-primary text-center">Movies and series picked for you</h1>
        <p className="text-body-relaxed font-regular text-text-base-secondary text-center">
          Tell us what you like. It takes about a minute, and your feed will fit your taste from the start
        </p>
      </Section>
      <Sticky side="bottom">
        <Section spacingTop={4} spacingBottom={8} gap="Tight">
          <Button style="primary" size={56} fullWidth label="Get started" href="./onboarding_genres" />
          <Button style="tertiary" size={48} fullWidth label="Skip" href="./onboarding_feed" />
        </Section>
      </Sticky>
    </>
  );
}

export { OnboardingWelcomeScreen };
