import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { SimpleTile } from '@ds/components/SimpleTile';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Crypto select
 * Step 2 of 4 of the ivi crypto checkout: choose a coin and a transfer network.
 */
function CryptoSelectScreen() {
  const [coin, setCoin] = useState('USDT');
  const [network, setNetwork] = useState('TRC-20');

  const check = <SymbolIcon name="check" size={20} />;

  const total =
    coin === 'USDT' ? '≈\u00A032,40\u00A0USDT'
      : coin === 'TON' ? '≈\u00A06,15\u00A0TON'
        : coin === 'BTC' ? '≈\u00A00,00034\u00A0BTC'
          : '≈\u00A00,0098\u00A0ETH';

  const rate =
    coin === 'USDT' ? '1\u00A0USDT ≈ 92,3\u00A0₽'
      : coin === 'TON' ? '1\u00A0TON ≈ 486,2\u00A0₽'
        : coin === 'BTC' ? '1\u00A0BTC ≈ 8\u00A0794\u00A0118\u00A0₽'
          : '1\u00A0ETH ≈ 305\u00A0102\u00A0₽';

  return (
    <>
      <Sticky side="top">
        <Navbar showStatusBar showBackButton showTitle title="Оплата криптовалютой"
          onBackClick={() => window.history.back()} />
      </Sticky>

      <CellGroup title="Заказ" spacingTop={4} spacingBottom={6}>
        <Cell size="medium" style="primary" title="Иви на год" subtitle="Подписка" meta={'2\u00A0990\u00A0₽'} actionType="empty" />
      </CellGroup>

      <CellGroup title="Монета" spacingBottom={6}>
        <Cell size="regular" style="primary" title="USDT" subtitle="Tether" meta={'≈\u00A032,40\u00A0USDT'}
          actionType="empty" trailingView={coin === 'USDT' ? check : undefined}
          onAction={() => { setCoin('USDT'); setNetwork('TRC-20'); }} />
        <Cell size="regular" style="primary" title="TON" subtitle="Toncoin" meta={'≈\u00A06,15\u00A0TON'}
          actionType="empty" trailingView={coin === 'TON' ? check : undefined}
          onAction={() => { setCoin('TON'); setNetwork('TON'); }} />
        <Cell size="regular" style="primary" title="BTC" subtitle="Bitcoin" meta={'≈\u00A00,00034\u00A0BTC'}
          actionType="empty" trailingView={coin === 'BTC' ? check : undefined}
          onAction={() => { setCoin('BTC'); setNetwork('TRC-20'); }} />
        <Cell size="regular" style="primary" title="ETH" subtitle="Ethereum" meta={'≈\u00A00,0098\u00A0ETH'}
          actionType="empty" trailingView={coin === 'ETH' ? check : undefined}
          onAction={() => { setCoin('ETH'); setNetwork('ERC-20'); }} />
      </CellGroup>

      <Section gap="Medium" spacingBottom={6}>
        <BlockHeader header="Сеть перевода" size="section" />
        <div className="flex flex-wrap gap-2">
          <SimpleTile iconSrc="/api/v0/assets/scopes/base/01b9ff31-7b1dd31e-ivi-ios-3/by-global-id/gid_asset_425cbe72669248c2878d6371f284b3a0/content" label="TRC-20" status={network === 'TRC-20' ? 'selected' : 'idle'} onClick={() => setNetwork('TRC-20')} />
          <SimpleTile label="TON" status={network === 'TON' ? 'selected' : 'idle'} onClick={() => setNetwork('TON')} />
          <SimpleTile label="ERC-20" status={network === 'ERC-20' ? 'selected' : 'idle'} onClick={() => setNetwork('ERC-20')} />
        </div>
      </Section>

      <CellGroup title="К оплате" spacingBottom={2}>
        <Cell size="medium" style="primary" title={total} subtitle={rate} meta={network} actionType="empty" />
      </CellGroup>

      <Section spacingBottom={6}>
        <span className="text-caption text-text-base-secondary">Курс фиксируется на 15&nbsp;минут после перехода к&nbsp;оплате</span>
      </Section>

      <Sticky side="bottom">
        <Section spacingTop={3} spacingBottom={6} background="Primary">
          <Button style="primary" fullWidth label="Перейти к оплате" />
        </Section>
      </Sticky>
    </>
  );
}

export { CryptoSelectScreen };
