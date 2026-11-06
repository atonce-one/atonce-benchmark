import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { TextBadge } from '@ds/components/TextBadge';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Churn offer — downgrade
 *
 * Шаг 6 из 7 флоу оттока: последний оффер — годовой тариф дешевле вместо отмены.
 */
function ChurnOfferDowngradeScreen() {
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
          surface="transparent"
          showTitle
          title={'6\u00A0из\u00A07'}
          onBackClick={() => window.history.back()}
        />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero
          posters={heroPosters}
          artworkMode="figmaFan"
          glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
        />
        <Section spacingTop={5} spacingBottom={12} gap="None">
          <div className="flex flex-col items-center gap-3 text-center">
            <TextBadge label={'Выгода 38\u00A0%'} appearance="promo" />
            <h1 className="font-sans font-bold text-title-m text-text-base-primary">
              {'Иви на\u00A0год за\u00A02\u00A0990\u00A0₽'}
            </h1>
            <p className="font-sans font-regular text-body text-text-base-secondary">
              {'Это 249\u00A0₽ в\u00A0месяц вместо 399\u00A0₽. Все фильмы, сериалы и\u00A0эксклюзивы без рекламы'}
            </p>
          </div>
          <div className="flex flex-col gap-3 pt-8">
            <Button label="Перейти на годовой" style="primary" size={56} fullWidth />
            <Button label="Продолжить отмену" style="tertiarySubtle" size={56} fullWidth />
          </div>
        </Section>
      </Section>
    </>
  );
}

export { ChurnOfferDowngradeScreen };
