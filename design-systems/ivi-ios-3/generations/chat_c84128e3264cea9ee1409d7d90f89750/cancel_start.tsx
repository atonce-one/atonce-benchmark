import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { SubscriptionBadge } from '@ds/components/SubscriptionBadge';
import { ListIcon } from '@ds/components/ListIcon';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';

/**
 * Шаг 1 из 10. Управление подпиской Иви — вход во флоу удержания.
 * «Отменить подписку» — второстепенная последняя строка, ведёт на шаг 2.
 */
function CancelStartScreen() {
  const goToStep2 = () => {
    window.location.href = './cancel_reason';
  };

  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar
          showStatusBar
          surface="transparent"
          showBackButton
          showTitle
          title="Подписка Иви"
          onBackClick={() => window.history.back()}
        />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero
          brand="ivi"
          showLogo
          layout="fan"
          artworkMode="figmaFan"
          posters={[
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: '' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: '' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Первый отдел' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: '' },
            { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: '' },
          ]}
          glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
        />
        <Section sidePadding="None" spacingTop={5} spacingBottom={12} gap="None">
          <CellGroup density="subscription" spacingTop={2} spacingBottom={0}>
            <Cell
              title={'Активна до\u00A030\u00A0ноября'}
              subtitle="Подписка Иви"
              iconSize={20}
              leftSide={<SubscriptionBadge brand="ivi" style="azom" size="okita" />}
              hasDivider
            />
            <Cell
              title={'399\u00A0₽ в\u00A0месяц'}
              subtitle={'Следующее списание 30\u00A0ноября'}
              iconSize={20}
              leftSide={<ListIcon name="invoice" size={20} />}
              hasDivider
            />
            <Cell
              title="Сбер ··· 4790"
              subtitle="Способ оплаты"
              iconSize={20}
              leftSide={<PaymentIcon name="card" size={20} />}
              hasDivider
            />
            <Cell
              title="Отменить подписку"
              iconSize={20}
              leftSide={<DefaultIcon name="exit" size={20} />}
              actionType="shevron"
              onAction={goToStep2}
            />
          </CellGroup>
        </Section>
      </Section>
    </>
  );
}

export { CancelStartScreen };
