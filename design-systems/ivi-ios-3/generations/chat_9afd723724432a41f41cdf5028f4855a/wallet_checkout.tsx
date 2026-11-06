import { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { BlockHeader } from '@ds/components/BlockHeader';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { ListIcon } from '@ds/components/ListIcon';
import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { SliderButton } from '@ds/components/SliderButton';

/**
 * ## Page: Wallet checkout
 *
 * Оплата подписки Иви из Иви Кошелька с выбором валюты списания.
 * По умолчанию выбраны лиры: скидка 10%, итог 135 ₺. Переключение на рубли убирает скидку.
 */
function WalletCheckoutScreen() {
  const [currency, setCurrency] = useState<'try' | 'rub'>('try');
  const isLira = currency === 'try';

  const total = isLira ? '135 ₺' : '399 ₽';
  const price = isLira ? '150 ₺' : '399 ₽';
  const remaining = isLira ? '285 ₺' : '851 ₽';

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton
          showTitle
          title="Оплата"
          onBackClick={() => window.history.back()}
        />
      </Sticky>

      <Section sidePadding="None" spacingTop={4} spacingBottom={0} gap="Small">
        <CellGroup density="subscription" title="Что оплачиваем" spacingBottom={0}>
          <Cell
            title="Подписка Иви · 1 месяц"
            subtitle="Продлится автоматически 30 ноября"
            iconSize={20}
            leftSide={<AdvantageIcon name="movies" size={20} />}
            meta="399 ₽ / 150 ₺"
            actionType="empty"
          />
        </CellGroup>

        <CellGroup density="subscription" title="Иви Кошелёк" spacingBottom={0}>
          <Cell
            title="Рубли"
            subtitle="Доступно"
            subtitlePosition="above"
            iconSize={20}
            leftSide={<PaymentIcon name="payment" size={20} />}
            meta="1 250 ₽"
            actionType="empty"
            hasDivider
          />
          <Cell
            title="Турецкие лиры"
            subtitle="Доступно"
            subtitlePosition="above"
            iconSize={20}
            leftSide={<ListIcon name="invoice_lira" size={20} />}
            meta="420 ₺"
            actionType="empty"
          />
        </CellGroup>
      </Section>

      <Section spacingTop={8} spacingBottom={0} gap="Tight">
        <BlockHeader header="Валюта списания" subheader="При оплате лирами — скидка 10%" />
      </Section>

      <Section sidePadding="None" spacingTop={2} spacingBottom={0} gap="None">
        <CellGroup density="subscription" spacingBottom={0}>
          <div role="radio" aria-checked={isLira} tabIndex={0} onClick={() => setCurrency('try')}>
            <Cell
              title="Турецкие лиры"
              iconSize={20}
              leftSide={<ListIcon name="invoice_lira" size={20} />}
              promoText="−10%"
              promoVariant="madrid"
              promoNote="вместо 150 ₺"
              promoLinePosition="below"
              meta="135 ₺"
              actionType="empty"
              trailingView={isLira ? <SymbolIcon name="selected" size={20} /> : undefined}
              hasDivider
            />
          </div>
          <div role="radio" aria-checked={!isLira} tabIndex={0} onClick={() => setCurrency('rub')}>
            <Cell
              title="Рубли"
              iconSize={20}
              leftSide={<PaymentIcon name="payment" size={20} />}
              meta="399 ₽"
              actionType="empty"
              trailingView={!isLira ? <SymbolIcon name="selected" size={20} /> : undefined}
            />
          </div>
        </CellGroup>
      </Section>

      <Section sidePadding="None" spacingTop={8} spacingBottom={12} gap="Small">
        <CellGroup density="subscription" title="Итого" spacingBottom={0}>
          <Cell title="Стоимость" meta={price} actionType="empty" hasDivider />
          {isLira ? (
            <Cell
              title="Скидка 10% за оплату в лирах"
              iconSize={20}
              leftSide={<PaymentIcon name="discount" size={20} />}
              meta="−15 ₺"
              actionType="empty"
              hasDivider
            />
          ) : null}
          <Cell title="К оплате" meta={total} actionType="empty" hasDivider />
          <Cell title="Останется на балансе" subtitle="После оплаты" meta={remaining} actionType="empty" />
        </CellGroup>

        <CellGroup density="subscription" spacingBottom={0}>
          <Cell
            title="Пополнить кошелёк"
            subtitle="Apple Pay, Google Pay или банковская карта"
            iconSize={20}
            leftSide={<PaymentIcon name="card_add" size={20} />}
            actionType="shevron"
            onAction={() => { window.location.hash = 'wallet_topup'; }}
          />
        </CellGroup>
      </Section>

      <Sticky side="bottom">
        <Section spacingTop={3} spacingBottom={6} background="Primary">
          <SliderButton
            title={`Оплатить ${total}`}
            subtitle="Проведите, чтобы подтвердить"
            ariaLabel={`Оплатить ${total} из Иви Кошелька`}
            onComplete={() => { window.location.hash = 'wallet_payment_success'; }}
          />
        </Section>
      </Sticky>
    </>
  );
}

export { WalletCheckoutScreen };
