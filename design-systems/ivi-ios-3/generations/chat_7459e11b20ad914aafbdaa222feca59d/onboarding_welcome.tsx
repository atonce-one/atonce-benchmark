import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Onboarding welcome
 *
 * First impression flow, step 2 of 8: the ivi value proposition over a five-poster fan
 * and one primary action to start. No back control and no tab bar — the viewer is not signed in yet.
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
        <SubscriptionHero badgeStyle="linus"
          layout="fan"
          posters={heroPosters}
          artworkMode="figmaFan"
          brand="ivi"
          showLogo
          title="Иви"
          glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
        />
        <Section spacingTop={5} spacingBottom={0}>
          <BlockHeader
            size="section"
            header="Тысячи фильмов и сериалов"
            subheader={'Премьеры и\u00A0эксклюзивы, которые можно посмотреть только на\u00A0Иви'}
          />
        </Section>
      </Section>
      <Sticky side="bottom">
        <Section spacingTop={3} spacingBottom={8}>
          <Button style="primary" size={56} fullWidth label="Начать" />
          <Button style="tertiary" size={56} fullWidth label="Уже есть аккаунт" />
        </Section>
      </Sticky>
    </>
  );
}

export { OnboardingWelcomeScreen };
