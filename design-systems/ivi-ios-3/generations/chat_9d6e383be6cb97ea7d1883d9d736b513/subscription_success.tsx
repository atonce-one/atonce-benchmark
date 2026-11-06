import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Subscription success
 *
 * Step 3 of the chain subscription_offer → subscription_checkout → subscription_success → subscription_manage.
 * Close and "Начать смотреть" return via window.history.back(); "Управлять подпиской" links to subscription_manage.
 */
function SubscriptionSuccessScreen() {
  const goBack = () => window.history.back();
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
          onExtraClick={goBack}
          showCloseButton
          closeButtonPosition="right"
          onCloseClick={goBack}
        />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero
          layout="single"
          showLogo={false}
          title="Подписка Иви подключена"
          posters={[{ imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Первый отдел' }]}
        />
        <Section sidePadding="None" spacingTop={5} spacingBottom={0} gap="None">
          <CellGroup density="subscription" spacingBottom={0}>
            <Cell title="Тариф" meta="399 ₽ в месяц" actionType="empty" hasDivider />
            <Cell title="Следующее списание" meta="7 ноября" actionType="empty" />
          </CellGroup>
        </Section>
        <Section spacingTop={8} spacingBottom={8} gap="Small">
          <Button style="primary" size={48} fullWidth label="Начать смотреть" onClick={goBack} />
          <Button style="secondaryOverlay" size={48} fullWidth label="Управлять подпиской" href="./subscription_manage" />
        </Section>
      </Section>
      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export { SubscriptionSuccessScreen };
