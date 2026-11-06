import { useMemo, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { TextBadge } from '@ds/components/TextBadge';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { Button } from '@ds/components/Button';

const QR_SIZE = 25;

function isFinder(r: number, c: number): boolean | null {
  const zones = [
    [0, 0],
    [0, QR_SIZE - 7],
    [QR_SIZE - 7, 0],
  ];
  for (const [zr, zc] of zones) {
    const dr = r - zr;
    const dc = c - zc;
    if (dr >= -1 && dr <= 7 && dc >= -1 && dc <= 7) {
      if (dr < 0 || dr > 6 || dc < 0 || dc > 6) return false;
      const ring = Math.min(dr, dc, 6 - dr, 6 - dc);
      return ring !== 1;
    }
  }
  return null;
}

/**
 * ## Page: Crypto payment
 * Шаг 3 из 4 флоу оплаты подписки Иви криптовалютой: QR-код, реквизиты и таймер курса.
 */
function CryptoPaymentScreen() {
  const [copied, setCopied] = useState<string | null>(null);

  const qr = useMemo(() => {
    const rows: boolean[][] = [];
    let seed = 7;
    for (let r = 0; r < QR_SIZE; r++) {
      const row: boolean[] = [];
      for (let c = 0; c < QR_SIZE; c++) {
        const f = isFinder(r, c);
        if (f !== null) {
          row.push(f);
        } else if (r === 6 || c === 6) {
          row.push((r + c) % 2 === 0);
        } else {
          seed = (seed * 1103515245 + 12345) % 2147483648;
          row.push(seed % 100 < 48);
        }
      }
      rows.push(row);
    }
    return rows;
  }, []);

  const copy = (key: string, value: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => undefined);
    }
    setCopied(key);
  };

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton
          onBackClick={() => window.history.back()}
          showTitle
          title="Перевод USDT"
        />
      </Sticky>

      <Section spacingTop={2} spacingBottom={4}>
        <TextBadge label={'Курс зафиксирован ещё\u00A014:32'} size="medium" variant="madrid" />
      </Section>

      <Section spacingBottom={6}>
        <div className="flex justify-center">
          <div
            role="img"
            aria-label="QR-код адреса кошелька USDT в сети TRC-20"
            className="flex flex-col rounded-lg p-4"
            style={{ backgroundColor: '#FFFFFF' }}
          >
            {qr.map((row, r) => (
              <div key={r} className="flex">
                {row.map((on, c) => (
                  <div
                    key={c}
                    style={{ width: 8, height: 8, backgroundColor: on ? '#000000' : 'transparent' }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CellGroup title="Реквизиты" spacingBottom={6}>
        <Cell
          size="regular"
          style="primary"
          title={'32,40\u00A0USDT'}
          subtitle="Сумма к переводу"
          subtitlePosition="above"
          actionType="buttonRight"
          buttonText={copied === 'amount' ? 'Скопировано' : 'Копировать'}
          onAction={() => copy('amount', '32.40')}
        />
        <Cell
          size="regular"
          style="primary"
          title="TRC-20"
          subtitle="Сеть"
          subtitlePosition="above"
          actionType="empty"
        />
        <Cell
          size="regular"
          style="primary"
          title="TQ7x…9fKp2"
          subtitle="Адрес кошелька"
          subtitlePosition="above"
          actionType="buttonRight"
          buttonText={copied === 'address' ? 'Скопировано' : 'Копировать'}
          onAction={() => copy('address', 'TQ7x…9fKp2')}
        />
        <Cell
          size="regular"
          style="primary"
          title={'Иви на\u00A0год'}
          subtitle="Заказ"
          subtitlePosition="above"
          meta={'2\u00A0990\u00A0₽'}
          actionType="empty"
        />
      </CellGroup>

      <Section spacingBottom={6}>
        <Cell
          size="regular"
          style="primary"
          leftSideType="icon"
          iconSize={20}
          leftSide={<SymbolIcon name="warning" size={20} />}
          title="Только USDT в сети TRC-20"
          subtitle={'Отправляйте только USDT в\u00A0сети TRC-20, иначе средства могут потеряться'}
          subtitleLines="two"
          actionType="empty"
        />
      </Section>

      <Sticky side="bottom">
        <Section spacingTop={3} spacingBottom={6} gap="Small" background="Primary">
          <Button style="primary" fullWidth label="Я оплатил" size={56} />
          <Button style="tertiary" fullWidth label="Отменить оплату" size={48} />
        </Section>
      </Sticky>
    </>
  );
}

export { CryptoPaymentScreen };
