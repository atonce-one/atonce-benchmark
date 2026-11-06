import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TextBadge } from '@ds/components/TextBadge';
import { Button } from '@ds/components/Button';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { ListIcon } from '@ds/components/ListIcon';
import { AdvantageIcon } from '@ds/components/AdvantageIcon';

/**
 * ## Page: Wallet payment success
 *
 * Результат оплаты подписки из Иви Кошелька в лирах со скидкой 10%.
 * Navbar с кнопкой закрытия закреплён сверху, кнопки «Смотреть» и «В кошелёк» — снизу.
 */
function WalletPaymentSuccessScreen() {
  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showNavigation
          showBackButton={false}
          showExtraButton
          extraButtonIcon="close"
          onExtraClick={() => window.history.back()}
        />
      </Sticky>

      <Section spacingTop={4} spacingBottom={0} gap="Small">
        <BlockHeader size="section" header="УПЯЧКА!!!!!!!!!!!!!!" />
      </Section>

      <Section spacingTop={8} spacingBottom={0} gap="Small">
        <SymbolIcon name="success_round" size={72} />
        <BlockHeader size="section" header="Подписка оплачена" />
      </Section>

      <CellGroup appearance="transparent" spacingTop={0} spacingBottom={0}>
        <Cell title="Списано 135 ₺ из Иви Кошелька" size="small" style="transparent" actionType="empty" />
      </CellGroup>

      <Section sidePadding="None" spacingTop={4} spacingBottom={0} gap="Medium">
        <CellGroup appearance="outlined" spacingBottom={0}>
          <Cell
            title="Вы сэкономили 15 ₺"
            subtitle="Скидка 10% за оплату в лирах"
            iconSize={20}
            actionType="empty"
            leftSide={<PaymentIcon name="discount" size={20} />}
            trailingView={<TextBadge label="−10%" variant="madrid" size="medium" />}
          />
        </CellGroup>

        <CellGroup title="Детали операции" spacingBottom={0}>
          <Cell
            title="Подписка Иви"
            subtitle="Действует до 30 ноября"
            iconSize={20}
            actionType="empty"
            leftSide={<AdvantageIcon name="movies" size={20} />}
            meta="150 ₺"
            hasDivider
          />
          <Cell
            title="Скидка за оплату в лирах"
            iconSize={20}
            actionType="empty"
            leftSide={<PaymentIcon name="sale" size={20} />}
            trailingView={<TextBadge label="−15 ₺" variant="madrid" size="medium" />}
            hasDivider
          />
          <Cell
            title="Иви Кошелёк"
            subtitle="Способ оплаты"
            iconSize={20}
            actionType="empty"
            leftSide={<PaymentIcon name="payment" size={20} />}
            meta="135 ₺"
            hasDivider
          />
          <Cell
            title="Остаток на балансе"
            iconSize={20}
            actionType="empty"
            leftSide={<ListIcon name="invoice_lira" size={20} />}
            meta="365 ₺"
          />
        </CellGroup>
      </Section>

      <Sticky side="bottom">
        <Section background="Primary" spacingTop={3} spacingBottom={8} gap="Small">
          <Button style="primary" size={48} fullWidth label="Смотреть" />
          <Button style="secondaryOverlay" size={48} fullWidth label="В кошелёк" />
        </Section>
      </Sticky>
    </>
  );
}

export { WalletPaymentSuccessScreen };
