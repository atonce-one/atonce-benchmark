import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { SubscriptionPack } from '@ds/components/SubscriptionPack';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Cancel subscription · step 4 of 7 — discount
 *
 * Retention step for viewers who chose «Дорого»: one transparent offer,
 * the regular price and what happens after the discount are stated plainly.
 */
function CancelDiscountScreen() {
  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar showStatusBar surface="transparent" onBackClick={() => window.history.back()} />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero
          artworkMode="figmaFan"
          title="Останьтесь со скидкой 50%"
          posters={[
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: '' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: '' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Первый отдел' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: '' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: '' },
          ]}
          glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
        />
        <Section spacingTop={5} spacingBottom={12} gap="Medium">
          <p className="text-callout text-text-base-secondary text-center">{'Шаг 4 из\u00A07'}</p>
          <div className="flex justify-center">
            <SubscriptionPack
              style="sale"
              price={'199\u00A0₽'}
              meta="в месяц"
              subtitle={'3\u00A0месяца, потом 399\u00A0₽'}
              statusText="скидка 50%"
              status="selected"
              hasInfoBadge={false}
            />
          </div>
          <Button style="primary" size={56} fullWidth label={'Остаться за 199\u00A0₽'} />
          <p className="text-caption text-text-base-secondary text-center">
            {'Потом 399\u00A0₽ в\u00A0месяц. Отключить можно в\u00A0любой момент'}
          </p>
          <Button style="secondaryOverlay" size={48} fullWidth label="Нет, спасибо, отменить" />
        </Section>
      </Section>
    </>
  );
}

export { CancelDiscountScreen };
