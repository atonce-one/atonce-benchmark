import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { BlockHeader } from '@ds/components/BlockHeader';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Onboarding — Welcome (step 1 of 3)
 *
 * Greets a new user, explains the catalogue value and offers to continue.
 */
function OnboardingWelcomeScreen() {
  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar
          showStatusBar
          surface="transparent"
          showBackButton={false}
          showTitle={false}
          showExtraButton
          extraButtonIcon="close"
          extraButtonText="Пропустить"
          onExtraClick={() => {}}
        />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero
          layout="fan"
          artworkMode="figmaFan"
          showNavigation={false}
          posters={[
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: 'Постер фильма' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: 'Постер сериала' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Первый отдел' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: 'Постер мультфильма' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: 'Постер фильма' },
          ]}
          glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
        />
        <Section spacingTop={5} spacingBottom={6} gap="Wide">
          <BlockHeader
            size="pageLarge"
            composition="chepWhite"
            header="Добро пожаловать в Иви"
            subheader="Тысячи фильмов, сериалов и мультфильмов для всей семьи — смотрите где угодно и когда удобно"
          />
          <SlidePoints count={3} activeIndex={0} label="Шаг 1 из 3" />
        </Section>
      </Section>
      <Sticky side="bottom">
        <Section spacingTop={2} spacingBottom={6} gap="None">
          <Button style="primary" size={48} fullWidth label="Продолжить" onClick={() => {}} />
        </Section>
      </Sticky>
    </>
  );
}

export { OnboardingWelcomeScreen };
