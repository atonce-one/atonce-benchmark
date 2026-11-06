import { useEffect, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { ButtonLoader } from '@ds/components/ButtonLoader';
import { TextBadge } from '@ds/components/TextBadge';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Crypto payment status
 *
 * Step 4 of 4 of the ivi crypto payment flow: the transaction waits for network
 * confirmations (marked aria-busy), then the subscription is shown as active.
 */
function CryptoStatusScreen() {
  const [status, setStatus] = useState<'pending' | 'success'>('pending');

  useEffect(() => {
    const timer = window.setTimeout(() => setStatus('success'), 4000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <Sticky side="top">
        <Navbar showStatusBar showCloseButton closeButtonPosition="right" onCloseClick={() => window.history.back()} />
      </Sticky>

      <Section spacingTop={8} spacingBottom={0} gap="None" className="flex justify-center">
        <SymbolIcon name="success_round" size={72} />
      </Section>

      <Section sidePadding="None" spacingTop={4} spacingBottom={0} gap="None">
        <SubscriptionHero layout="titleOnly" brand="ivi" title="Подписка Иви оформлена" />
      </Section>

      <Section sidePadding="None" spacingTop={6} spacingBottom={0} gap="None">
        {status === 'pending' ? (
          <div aria-busy="true" aria-live="polite">
            <CellGroup spacingTop={0} spacingBottom={0}>
              <Cell
                title="Ждём подтверждения сети"
                subtitle={'1\u00A0из\u00A03 подтверждений'}
                iconSize={20}
                leftSide={<ButtonLoader size={20} />}
              />
            </CellGroup>
          </div>
        ) : (
          <div aria-live="polite">
            <CellGroup spacingTop={0} spacingBottom={0}>
              <Cell
                title="Оплата подтверждена"
                subtitle={'Подписка Иви активна до\u00A030\u00A0ноября 2025'}
                iconSize={20}
                leftSide={<SymbolIcon name="success" size={20} />}
                trailingView={<TextBadge label="Оплачено" size="medium" />}
              />
            </CellGroup>
          </div>
        )}
      </Section>

      <Section sidePadding="None" spacingTop={6} spacingBottom={12} gap="None">
        <CellGroup title="Детали платежа" spacingTop={0} spacingBottom={0}>
          <Cell title="Сумма" meta={'32,40\u00A0USDT'} hasDivider />
          <Cell title="Тариф" meta={'Иви на\u00A0год'} hasDivider />
          <Cell title="Транзакция" meta="a3f9…c71e" />
        </CellGroup>
      </Section>

      <Sticky side="bottom">
        <Section spacingTop={4} spacingBottom={8} gap="Small">
          <Button style="primary" size={56} fullWidth label="Начать смотреть" disabled={status === 'pending'} />
          <Button style="tertiary" size={48} fullWidth label="Чек об оплате" />
        </Section>
      </Sticky>
    </>
  );
}

export { CryptoStatusScreen };
