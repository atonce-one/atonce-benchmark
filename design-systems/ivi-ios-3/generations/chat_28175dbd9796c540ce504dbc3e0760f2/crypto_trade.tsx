import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Widget } from '@ds/components/Widget';
import { ScrollableTabs } from '@ds/components/ScrollableTabs';
import { Input } from '@ds/components/Input';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

const RATE = 6120000;
const AVAILABLE_RUB = 48000;
const AVAILABLE_BTC = 0.0421;
const FEE_RATE = 0.005;

const formatRub = (value: number) =>
    `${value.toLocaleString('ru-RU', { maximumFractionDigits: 2 })} ₽`;
const formatBtc = (value: number) =>
    `${value.toLocaleString('ru-RU', { minimumFractionDigits: 5, maximumFractionDigits: 5 })} BTC`;

const goTo = (page: string) => {
    if (typeof window !== 'undefined') window.location.assign(`./${page}`);
};

function CryptoTradeScreen() {
    const [mode, setMode] = useState(0);
    const [amount, setAmount] = useState('4800');
    const [doneBtc, setDoneBtc] = useState<number | null>(null);

    const isBuy = mode === 0;
    const rub = Number(amount.replace(/\s/g, '').replace(',', '.')) || 0;
    const btc = rub / RATE;
    const fee = rub * FEE_RATE;
    const limitRub = isBuy ? AVAILABLE_RUB : AVAILABLE_BTC * RATE;
    const overLimit = rub > limitRub;
    const disabled = rub <= 0 || overLimit;

    const handleAmount = (value: string) => {
        setAmount(value.replace(/[^\d,.]/g, ''));
    };

    const handleAction = () => {
        if (doneBtc !== null) {
            goTo('crypto_market');
            return;
        }
        if (disabled) return;
        setDoneBtc(btc);
    };

    const done = doneBtc !== null;
    const title = done ? 'Готово' : isBuy ? 'Купить BTC' : 'Продать BTC';
    const subtitle = done
        ? `${isBuy ? 'Куплено' : 'Продано'} ${formatBtc(doneBtc ?? 0)}`
        : isBuy
          ? `Доступно ${formatRub(AVAILABLE_RUB)}`
          : `Доступно ${AVAILABLE_BTC.toLocaleString('ru-RU')} BTC`;

    const caption = overLimit
        ? 'Недостаточно средств'
        : isBuy
          ? `≈ ${formatBtc(btc)}`
          : `≈ ${formatBtc(btc)} · получите ${formatRub(Math.max(0, rub - fee))}`;

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showTitle
                    title="Bitcoin"
                    showBackButton={false}
                    showCloseButton
                    closeButtonPosition="right"
                    onCloseClick={() => goTo('crypto_coin')}
                />
            </Sticky>

            <Navbar
                size="large"
                style="trugu"
                showTitle
                showBackButton={false}
                spacingTop={0}
                spacingBottom={2}
                title={title}
            />

            <Widget
                title={title}
                subtitle={subtitle}
                buttonLabel={done ? 'На главную' : isBuy ? 'Купить' : 'Продать'}
                buttonVariant="Primary"
                buttonDisabled={done ? false : disabled}
                onAction={handleAction}
            >
                {!done && (
                    <>
                        <ScrollableTabs
                            showArrows={false}
                            ariaLabel="Тип сделки"
                            tabs={[
                                { id: 'buy', title: 'Купить' },
                                { id: 'sell', title: 'Продать' },
                            ]}
                            activeIndex={mode}
                            onTabClick={setMode}
                        />
                        <Input
                            className="mt-3"
                            floatingLabel
                            placeholder="Сумма, ₽"
                            ariaLabel="Сумма, ₽"
                            type="text"
                            value={amount}
                            onChange={handleAmount}
                            reaction={overLimit ? 'error' : 'normal'}
                            hasCaption
                            caption={caption}
                            inputProps={{ inputMode: 'decimal' }}
                        />
                    </>
                )}
            </Widget>

            <CellGroup
                spacingTop={4}
                appearance="plate"
                footer={done ? `${subtitle} · сделка оформлена в демо-режиме` : subtitle}
                footerInset="text"
            >
                <Cell title="Курс" meta={formatRub(RATE)} actionType="empty" hasDivider />
                <Cell title="Комиссия" meta={`${formatRub(fee)} · 0,5%`} actionType="empty" />
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export default CryptoTradeScreen;
export { CryptoTradeScreen };
