import { useState } from 'react';
import type { ComponentProps } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { SubscriptionPlanPicker } from '@ds/components/SubscriptionPlanPicker';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Crypto checkout
 *
 * Step 1 of the ivi crypto payment flow: plan choice and payment method, crypto selected by default.
 */
function CryptoCheckoutScreen() {
  const [plan, setPlan] = useState('year');
  const [method, setMethod] = useState('crypto');
  const heroPosters = [
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: '' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: '' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Первый отдел' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: '' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: '' }
  ];
  const plans: ComponentProps<typeof SubscriptionPlanPicker>['plans'] = [
    { id: 'month', price: '399\u00A0₽', meta: 'в месяц', subtitle: 'списание каждый месяц', actionText: 'Продолжить — 399\u00A0₽' },
    { id: 'year', price: '249\u00A0₽', meta: 'в месяц', subtitle: 'при оплате\n2\u00A0990\u00A0₽ за год', style: 'sale', statusText: 'скидка 25%', hasInfoBadge: false, actionText: 'Продолжить — 2\u00A0990\u00A0₽' }
  ];
  const total = plan === 'year' ? '2\u00A0990\u00A0₽' : '399\u00A0₽';
  const check = <SymbolIcon name="check" size={20} />;
  return <>
    <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
      <Navbar showStatusBar surface="transparent" showTitle title="Оформление подписки" onBackClick={() => window.history.back()} />
    </Sticky>
    <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
      <SubscriptionHero posters={heroPosters} artworkMode="figmaFan" glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content" />
      <Section sidePadding="None" spacingTop={5} spacingBottom={8} gap="None">
        <SubscriptionPlanPicker plans={plans} value={plan} onChange={setPlan} showAction={false} />
      </Section>
      <Section sidePadding="None" spacingTop={2} spacingBottom={12} gap="Joined">
        <CellGroup density="subscription" title="Способ оплаты" spacingBottom={0}>
          <Cell title="Банковская карта" subtitle="Visa, Mastercard, Мир" iconSize={20}
            leftSide={<PaymentIcon name="card" size={20} />}
            trailingView={method === 'card' ? check : undefined}
            onAction={() => setMethod('card')} hasDivider />
          <Cell title="СБП" subtitle="Оплата через приложение банка" iconSize={20}
            leftSide={<PaymentIcon name="qr_code" size={20} />}
            trailingView={method === 'sbp' ? check : undefined}
            onAction={() => setMethod('sbp')} hasDivider />
          <Cell title="Криптовалюта" subtitle="USDT, TON, BTC" iconSize={20}
            leftSide={<PaymentIcon name="payment" size={20} />}
            promoText="новое" promoIcon={null} promoLinePosition="inline"
            trailingView={method === 'crypto' ? check : undefined}
            onAction={() => setMethod('crypto')} />
        </CellGroup>
      </Section>
    </Section>
    <Sticky side="bottom">
      <Section background="Primary" spacingTop={3} spacingBottom={8} gap="None">
        <Button style="primary" size={56} fullWidth label={`Продолжить — ${total}`} />
      </Section>
    </Sticky>
  </>;
}

export { CryptoCheckoutScreen };
