import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateMarketChart } from './components/CandidateMarketChart';

type Period = '1Д' | '1Н' | '1М' | '1Г';

type Coin = {
  id: string;
  name: string;
  ticker: string;
  price: number;
  logo: string;
  series: Record<Period, number[]>;
};

const COINS: Coin[] = [
  {
    id: 'btc', name: 'Bitcoin', ticker: 'BTC', price: 6482310,
    logo: '/api/v0/assets/by-global-id/gid_asset_52a375f8b11c4b219bcc8146482054a5/content',
    series: {
      '1Д': [6420100, 6431500, 6402800, 6455200, 6470900, 6482310],
      '1Н': [6210400, 6260800, 6330100, 6301700, 6410300, 6482310],
      '1М': [6890200, 6720500, 6650300, 6580900, 6530100, 6482310],
      '1Г': [3150000, 3900000, 4600000, 5300000, 5900000, 6482310],
    },
  },
  {
    id: 'eth', name: 'Ethereum', ticker: 'ETH', price: 312940,
    logo: '/api/v0/assets/by-global-id/gid_asset_04d020e7aa9b4544b919fa2cd6d919ee/content',
    series: {
      '1Д': [316200, 317400, 315100, 314300, 313800, 312940],
      '1Н': [331200, 329800, 326100, 321300, 318700, 312940],
      '1М': [289400, 295100, 301800, 298200, 306500, 312940],
      '1Г': [178000, 205000, 240000, 268000, 291000, 312940],
    },
  },
  {
    id: 'sol', name: 'Solana', ticker: 'SOL', price: 14215,
    logo: '/api/v0/assets/by-global-id/gid_asset_a52b5c4084ae45fbbcf517297edb04f8/content',
    series: {
      '1Д': [14080, 14120, 14050, 14160, 14240, 14215],
      '1Н': [13620, 13840, 13710, 13990, 14110, 14215],
      '1М': [15230, 14960, 14610, 14780, 14390, 14215],
      '1Г': [6100, 7900, 9800, 11600, 13200, 14215],
    },
  },
];

const formatRub = (value: number) =>
  `${value.toLocaleString('ru-RU', { minimumFractionDigits: value < 1000 ? 2 : 0, maximumFractionDigits: value < 1000 ? 2 : 0 })} ₽`;

const changeOf = (values: number[]) =>
  values.length < 2 ? 0 : ((values[values.length - 1] - values[0]) / values[0]) * 100;

const formatPercent = (value: number) => {
  const sign = value > 0 ? '+' : value < 0 ? '−' : '';
  return `${sign}${Math.abs(value).toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %`;
};

export default function CryptoExchange() {
  const [coinId, setCoinId] = useState('btc');
  const [period, setPeriod] = useState<Period>('1Д');
  const [amount, setAmount] = useState('');
  const [preview, setPreview] = useState<string | null>(null);

  const coin = COINS.find((item) => item.id === coinId) ?? COINS[0];
  const sum = Number(amount.replace(',', '.'));
  const hasAmount = amount.trim() !== '' && Number.isFinite(sum) && sum > 0;
  const quantity = hasAmount ? sum / coin.price : 0;
  const quantityText = quantity.toLocaleString('ru-RU', { maximumFractionDigits: 6 });

  const caption = preview
    ? preview
    : hasAmount
      ? `≈ ${quantityText} ${coin.ticker} по курсу ${formatRub(coin.price)}`
      : `Введите сумму в рублях, чтобы рассчитать количество ${coin.ticker}`;

  const selectCoin = (id: string) => {
    setCoinId(id);
    setPreview(null);
  };

  const trade = (kind: 'buy' | 'sell') => {
    if (!hasAmount) return;
    const verb = kind === 'buy' ? 'Покупка' : 'Продажа';
    setPreview(`${verb} ≈ ${quantityText} ${coin.ticker} на ${formatRub(sum)} — превью, без реальной сделки`);
  };

  return <>
    <Sticky side="top" zIndex={20}>
      <Navbar showStatusBar surface="opaque" showBackButton showTitle title="Биржа" onBackClick={() => window.history.back()} />
    </Sticky>

    <CandidateMarketChart
      spacingTop={4}
      spacingBottom={6}
      pair={`${coin.ticker}/RUB`}
      price={formatRub(coin.price)}
      pointsByPeriod={coin.series}
      activePeriod={period}
      onPeriodChange={setPeriod}
    />

    <CellGroup title="Рынок" spacingTop={0} spacingBottom={6}>
      {COINS.map((item, index) => {
        const change = changeOf(item.series[period]);
        const tone = change > 0 ? 'text-text-success-primary' : change < 0 ? 'text-text-error-primary' : 'text-text-base-tertiary';
        return (
          <Cell
            key={item.id}
            title={item.name}
            subtitle={item.id === coinId ? `${item.ticker} · выбрано` : item.ticker}
            leftSideType="avatar"
            iconSize={32}
            leftSide={<Avatar imageSrc={item.logo} letter={item.ticker.slice(0, 1)} alt={`Логотип ${item.name}`} hasSelectOverlay={item.id === coinId} />}
            meta={formatRub(item.price)}
            trailingView={<span className={`font-sans text-callout font-medium ${tone}`}>{formatPercent(change)}</span>}
            onAction={() => selectCoin(item.id)}
            hasDivider={index < COINS.length - 1}
          />
        );
      })}
    </CellGroup>

    <Section spacingTop={0} spacingBottom={8} gap="Small">
      <Cell title={`Сделка · ${coin.name}`} subtitle={`1 ${coin.ticker} = ${formatRub(coin.price)}`} style="transparent" actionType="empty" />
      <Input
        type="number"
        floatingLabel
        placeholder="Сумма, ₽"
        ariaLabel="Сумма сделки в рублях"
        value={amount}
        onChange={(value) => { setAmount(value); setPreview(null); }}
        hasCaption
        caption={caption}
      />
      <Button label={`Купить ${coin.ticker}`} style="success" size={48} fullWidth disabled={!hasAmount} onClick={() => trade('buy')} />
      <Button label={`Продать ${coin.ticker}`} style="secondaryOverlay" size={48} fullWidth disabled={!hasAmount} onClick={() => trade('sell')} />
    </Section>

    <Sticky side="bottom"><TabBarApp /></Sticky>
  </>;
}

export { CryptoExchange };
