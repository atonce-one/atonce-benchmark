import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Churn · Step 7 — Cancel confirmation
 *
 * Final step of the churn flow: honest end-of-access date, one retention primary button,
 * cancellation as a secondary action. No tab bar.
 */
function ChurnConfirmScreen() {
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
        <Navbar showStatusBar surface="transparent" onBackClick={() => window.history.back()} />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero
          layout="fan"
          artworkMode="figmaFan"
          showLogo={false}
          posters={heroPosters}
          glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
        />
        <Section spacingTop={6} spacingBottom={4} gap="Small">
          <span className="text-caption font-medium text-text-base-secondary">Шаг 7 из 7</span>
          <h1 className="text-title-m font-bold text-text-base-primary">Отменить подписку?</h1>
          <p className="text-body-relaxed text-text-base-secondary">
            Доступ сохранится до 30 ноября. Вернуться можно в&nbsp;любой момент&nbsp;— история и&nbsp;рекомендации никуда не&nbsp;денутся
          </p>
        </Section>
        <Section spacingTop={4} spacingBottom={12} gap="Small">
          <Button style="primary" size={56} fullWidth label="Остаться с Иви" onClick={() => window.history.back()} />
          <Button style="tertiarySubtle" size={56} fullWidth label="Отменить подписку" />
        </Section>
      </Section>
    </>
  );
}

export { ChurnConfirmScreen };
