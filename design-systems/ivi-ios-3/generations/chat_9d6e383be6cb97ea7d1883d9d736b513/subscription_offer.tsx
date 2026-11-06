import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { Button } from '@ds/components/Button';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Subscription offer
 *
 * Step 1 of the subscription flow: paywall. Hero fan, three advantages, one CTA to subscription_checkout.
 */
function SubscriptionOfferScreen() {
  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar
          showStatusBar
          showNavigation
          surface="transparent"
          showBackButton={false}
          showExtraButton
          extraButtonIcon="close"
          onExtraClick={() => window.history.back()}
          showCloseButton
          closeButtonPosition="right"
          onCloseClick={() => window.history.back()}
          onBackClick={() => window.history.back()}
        />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero
          layout="fan"
          artworkMode="figmaFan"
          title="Подписка Иви: смотрите без ограничений"
          glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
          posters={[
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: 'Постер сериала Иви' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: 'Постер сериала Иви' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Первый отдел' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: 'Постер сериала Иви' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: 'Постер сериала Иви' },
          ]}
        />
        <Section sidePadding="None" spacingTop={5} spacingBottom={0} gap="None">
          <CellGroup density="subscription" spacingBottom={0}>
            <Cell
              title="Без рекламы"
              subtitle="Фильмы и сериалы без пауз на рекламу"
              iconSize={20}
              actionType="empty"
              leftSide={<AdvantageIcon name="no_ads" size={20} />}
              hasDivider
            />
            <Cell
              title="Эксклюзивный контент"
              subtitle="Можно посмотреть только на Иви"
              iconSize={20}
              actionType="empty"
              leftSide={<AdvantageIcon name="exclusive" size={20} />}
              hasDivider
            />
            <Cell
              title="Высокое качество"
              subtitle="Full HD, 4K и звук 5.1"
              iconSize={20}
              actionType="empty"
              leftSide={<AdvantageIcon name="quality" size={20} />}
            />
          </CellGroup>
        </Section>
        <Section spacingTop={8} spacingBottom={12} gap="None">
          <Button
            style="primary"
            size={56}
            fullWidth
            label="Попробовать 30 дней за 1 ₽"
            secondaryText="Потом 399 ₽ в месяц, отмена в любой момент"
            href="./subscription_checkout"
          />
        </Section>
      </Section>
      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export { SubscriptionOfferScreen };
