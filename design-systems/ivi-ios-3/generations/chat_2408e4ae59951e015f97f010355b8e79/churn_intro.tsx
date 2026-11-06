import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Churn · Step 1
 *
 * Entry to the subscription cancellation flow: step indicator, a large poster fan,
 * a short title and subtitle about what will be lost, one primary «Остаться с Иви»
 * and a secondary «Продолжить отмену» that leads to step 2 (reason).
 */
function ChurnIntroScreen() {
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
        <Navbar
          showStatusBar
          showNavigation
          surface="transparent"
          showBackButton={false}
          showCloseButton
          closeButtonPosition="right"
          onCloseClick={() => window.history.back()}
        />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero
          posters={heroPosters}
          artworkMode="figmaFan"
          glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
        />
        <Section spacingTop={4} spacingBottom={0} gap="Medium">
          <SlidePoints count={7} activeIndex={0} label="Шаг 1 из 7" />
          <h1 className="font-sans font-bold text-title-s text-text-base-primary">Жаль, что вы уходите</h1>
          <p className="font-sans font-regular text-body text-text-base-secondary">
            Подписка Иви действует до 30{'\u00A0'}ноября. После отмены станут недоступны тысячи фильмов и сериалов, эксклюзивы и просмотр без рекламы
          </p>
        </Section>
        <Section spacingTop={6} spacingBottom={8} gap="Small">
          <Button style="primary" size={56} fullWidth label="Остаться с Иви" onClick={() => window.history.back()} />
          <Button style="tertiarySubtle" size={56} fullWidth label="Продолжить отмену" href="#churn_reason" />
        </Section>
      </Section>
    </>
  );
}

export { ChurnIntroScreen };
