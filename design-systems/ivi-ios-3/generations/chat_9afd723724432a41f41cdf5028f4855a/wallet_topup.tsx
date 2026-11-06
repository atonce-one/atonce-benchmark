import { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { SimpleTile } from '@ds/components/SimpleTile';
import { TextBadge } from '@ds/components/TextBadge';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { PaymentIcon } from '@ds/components/PaymentIcon';

const NBSP = '\u00A0';

function formatAmount(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
}

/**
 * ## Page: Wallet top-up
 * Пополнение Иви Кошелька: валюта, сумма, быстрые суммы, способ пополнения и закреплённая кнопка.
 */
function WalletTopupScreen() {
  const [currency, setCurrency] = useState<'rub' | 'try'>('try');
  const [amount, setAmount] = useState('500');
  const [method, setMethod] = useState<'apple' | 'google' | 'card' | 'new'>('apple');

  const symbol = currency === 'try' ? '₺' : '₽';
  const quick = currency === 'try' ? ['100', '250', '500', '1000'] : ['300', '500', '1000', '2000'];
  const formatted = formatAmount(amount);
  const caption = currency === 'try'
    ? `При оплате в${NBSP}лирах — скидка 10% на${NBSP}покупки`
    : `Минимальная сумма — 100${NBSP}₽`;
  const buttonLabel = formatted ? `Пополнить на ${formatted}${NBSP}${symbol}` : 'Пополнить';

  const selectedMark = <SymbolIcon name="selected" size={20} />;

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton showTitle title="Пополнение"
        onBackClick={() => window.history.back()} />
    </Sticky>

    <Section spacingTop={2} spacingBottom={2}>
      <BlockHeader header="УПЯЧКА!!!!!!!!!!!!!!" size="pageLarge" />
    </Section>

    <CellGroup appearance="plate" spacingTop={2} spacingBottom={6}>
      <Cell size="regular" style="transparent" title={`1${NBSP}250${NBSP}₽ · 340${NBSP}₺`}
        subtitle="Баланс Иви Кошелька" subtitlePosition="above" actionType="empty"
        leftSide={<PaymentIcon name="payment" size={20} />} leftSideType="icon" />
    </CellGroup>

    <Section gap="Medium" spacingBottom={6}>
      <BlockHeader header="Валюта" size="section" />
      <div className="flex items-center gap-2">
        <SimpleTile label="₽ Рубли" showIcon={false} status={currency === 'rub' ? 'selected' : 'idle'}
          onClick={() => { setCurrency('rub'); setAmount('500'); }} />
        <SimpleTile label="₺ Лиры" showIcon={false} status={currency === 'try' ? 'selected' : 'idle'}
          onClick={() => { setCurrency('try'); setAmount('500'); }} />
        <TextBadge label="−10%" size="small" />
      </div>
    </Section>

    <Section gap="Medium" spacingBottom={6}>
      <BlockHeader header="Сумма" size="section" />
      <Input floatingLabel placeholder="Сумма пополнения" value={formatted ? `${formatted}${NBSP}${symbol}` : ''}
        onChange={(v) => setAmount(v.replace(/\D/g, ''))} caption={caption} hasCaption
        type="text" inputProps={{ inputMode: 'numeric' }} />
      <div className="flex flex-wrap gap-2">
        {quick.map((q) => (
          <SimpleTile key={q} label={`${formatAmount(q)}${NBSP}${symbol}`} showIcon={false}
            status={amount === q ? 'selected' : 'idle'} onClick={() => setAmount(q)} />
        ))}
      </div>
    </Section>

    <Section gap="Medium" spacingBottom={6}>
      <BlockHeader header="Способ пополнения" size="section" />
      <CellGroup appearance="plate" sidePadding="None" spacingTop={0} spacingBottom={0}>
        <div role="radio" aria-checked={method === 'apple'} onClick={() => setMethod('apple')}>
          <Cell size="medium" style="transparent" title="Apple Pay" actionType="empty"
            leftSide={<PaymentIcon name="payment" size={20} />} leftSideType="icon"
            trailingView={method === 'apple' ? selectedMark : undefined} hasDivider />
        </div>
        <div role="radio" aria-checked={method === 'google'} onClick={() => setMethod('google')}>
          <Cell size="medium" style="transparent" title="Google Pay" actionType="empty"
            leftSide={<PaymentIcon name="payment" size={20} />} leftSideType="icon"
            trailingView={method === 'google' ? selectedMark : undefined} hasDivider />
        </div>
        <div role="radio" aria-checked={method === 'card'} onClick={() => setMethod('card')}>
          <Cell size="medium" style="transparent" title="Банковская карта ··· 4790" actionType="empty"
            leftSide={<PaymentIcon name="card" size={20} />} leftSideType="icon"
            trailingView={method === 'card' ? selectedMark : undefined} hasDivider />
        </div>
        <div role="radio" aria-checked={method === 'new'} onClick={() => setMethod('new')}>
          <Cell size="medium" style="transparent" title="Новая карта" actionType="empty"
            leftSide={<PaymentIcon name="card_add" size={20} />} leftSideType="icon"
            trailingView={method === 'new' ? selectedMark : undefined} />
        </div>
      </CellGroup>
    </Section>

    <Sticky side="bottom">
      <Section spacingTop={3} spacingBottom={6}>
        <Button label={buttonLabel} style="primary" size={56} fullWidth disabled={!formatted} />
      </Section>
    </Sticky>
  </>;
}

export { WalletTopupScreen };
