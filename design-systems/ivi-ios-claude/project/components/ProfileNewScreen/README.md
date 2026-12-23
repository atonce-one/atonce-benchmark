A screen of the product, composed from this system's components: `profile_new.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { TabBarApp } from './components/TabBarApp';
import { Sticky } from './components/Sticky';
import { CellGroup } from './components/CellGroup';
import { Cell } from './components/Cell';
import { QuickActionGrid } from './components/QuickActionGrid';
import { QuickActionPlank } from './components/QuickActionPlank';
import { AvatarGroup } from './components/AvatarGroup';
import { Avatar } from './components/Avatar';
import { SubscriptionBadge } from './components/SubscriptionBadge';
import { DefaultIcon } from './components/DefaultIcon';
import { DeviceIcon } from './components/DeviceIcon';
import { GenreIcon } from './components/GenreIcon';
import { ListIcon } from './components/ListIcon';
import { OtherIcon } from './components/OtherIcon';
import { PaymentIcon } from './components/PaymentIcon';

/**
 * ## Page: Profile New
 *
 * Restored from Figma acROPKos5TA9fsRepCSPqw / 13:8354 and the approved profile changes.
 * Composes existing DS components only. Navbar owns the status/account header;
 * TabBarApp supplies canonical English navigation with Audio in the middle.
 * NotificationCallout is intentionally absent. Colored artwork retains its colors;
 * monochrome list and quick-action icons use the DS tertiary icon token.
 * The START switch is local preview state; account, payment and device actions
 * are connected through the shared components' host callbacks by the application.
 */
export function ProfileNewScreen() {
    const [startEnabled, setStartEnabled] = useState(false);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    account={{
                        title: "Денис",
                        letter: "Д",
                        language: "РУ",
                        languageImageSrc: "/asset-manager/ivi/ios/files/flags/flag_rus.svg",
                        unread: true,
                    }}
                />
            </Sticky>

            <CellGroup spacingTop={1}>
                <Cell
                    title="Подписка Иви"
                    leftSide={<SubscriptionBadge brand="ivi" size="okita" />}
                    promoText="Активная"
                    promoVariant="shendi"
                    promoNote="с 7 мая 2023 года"
                    promoIcon={null}
                    promoLinePosition="beforeSubtitle"
                    subtitle="Продлится 6 июня на месяц за 399 ₽"
                    actionType="empty"
                />
            </CellGroup>

            <CellGroup title="Другие подписки" appearance="outlined" spacingBottom={1}>
                <Cell
                    title="Культовое зарубежное кино с Амедиатекой"
                    subtitle="Премиальный зарубежный контент недоступный в других подписках"
                    leftSide={<OtherIcon name="popcorn" size={32} />}
                    promoText="7 дней бесплатно"
                    promoNote="потом 699 ₽ в мес"
                    promoVariant="york"
                    actionType="buttonDown"
                    buttonText="Подключить"
                />
            </CellGroup>
            <CellGroup>
                <Cell
                    title="START"
                    subtitle="Оригинальные глянцевые драмы, комедии, детский и семейный контент российского производства последних лет"
                    subtitleLines="two"
                    leftSide={<OtherIcon name="popcorn" size={32} />}
                    promoText="7 дней бесплатно"
                    promoNote="потом 699 ₽ в мес"
                    promoVariant="york"
                    actionType="switcher"
                    checked={startEnabled}
                    onCheckedChange={setStartEnabled}
                    hasDivider
                />
                <Cell title="Другие подписки" leftSide={<OtherIcon name="popcorn" size={32} />} />
            </CellGroup>

            <QuickActionGrid
                featured={
                    <QuickActionPlank
                        title="Поделись подпиской"
                        subtitle="4 человека могут бесплатно пользоваться твоей подпиской"
                        assetType="raster"
                        imageSrc="/asset-manager/ivi/ios/files/images/gift.png"
                        imageAlt=""
                        fullWidth
                    />
                }
            >
                <QuickActionPlank
                    title="Вход по коду"
                    subtitle="подключить устройство"
                    assetType="vector"
                    icon={<PaymentIcon name="qr_code" size={32} color="currentColor" className="text-icon-base-tertiary" />}
                />
                <QuickActionPlank
                    title="Настройка рекомендаций"
                    subtitle="рассказать, что мне нравится"
                    assetType="vector"
                    icon={<DefaultIcon name="similar" size={32} color="currentColor" className="text-icon-base-tertiary" />}
                />
                <QuickActionPlank
                    title="Подключить телевизор"
                    subtitle="Нашли в сети Samsung QLED 65"
                    assetType="vector"
                    icon={<DeviceIcon name="smart_tv" size={32} color="currentColor" className="text-icon-base-tertiary" />}
                />
            </QuickActionGrid>

            <CellGroup title="Устройства">
                <Cell title="Вход по коду" leftSide={<OtherIcon name="popcorn" size={32} />} hasDivider />
                <Cell title="Подключить телевизор" leftSide={<OtherIcon name="popcorn" size={32} />} hasDivider />
                <Cell title="Мои устройства" subtitle="подключено 6 шт" leftSide={<OtherIcon name="popcorn" size={32} />} />
            </CellGroup>

            <CellGroup title="Семья">
                <Cell
                    title="Поделиться подпиской"
                    subtitle="есть 4 места"
                    iconSize={20}
                    leftSide={<DefaultIcon name="share" size={20} />}
                    trailingView={<AvatarGroup emptySlots={3} showAdd surface="plate" />}
                    hasDivider
                />
                <Cell title="Детский аккаунт" iconSize={20} leftSide={<GenreIcon name="kids" size={24} />} hasDivider />
                <Cell title="Управление семьёй" iconSize={20} leftSide={<GenreIcon name="family" size={24} />} />
            </CellGroup>

            <CellGroup title="Персональное">
                <Cell
                    title="Мой аккаунт"
                    meta="uid 46372345"
                    iconSize={20}
                    leftSide={<Avatar size="lugano" letter="Д" fallbackImageSrc="" />}
                    hasDivider
                />
                <Cell title="Настройка рекомендаций" iconSize={20} leftSide={<DefaultIcon name="similar" size={20} />} hasDivider />
                <Cell title="Настройка уведомлений" iconSize={20} leftSide={<DefaultIcon name="pull" size={20} />} />
            </CellGroup>

            <CellGroup title="Оплата и бонусы">
                <Cell title="Активировать промокод" iconSize={20} leftSide={<PaymentIcon name="gift" size={20} />} hasDivider />
                <Cell title="Личный счёт" meta="128 ₽" iconSize={20} leftSide={<PaymentIcon name="payment" size={20} />} hasDivider />
                <Cell title="Способы оплаты" iconSize={20} leftSide={<PaymentIcon name="card" size={20} />} hasDivider />
                <Cell title="Чеки" iconSize={20} leftSide={<ListIcon name="invoice" size={20} />} />
            </CellGroup>

            <CellGroup title="Настройки и поддержка" spacingBottom={1}>
                <Cell title="Настройки" iconSize={20} leftSide={<PaymentIcon name="gift" size={20} />} hasDivider />
                <Cell title="Поддержка" iconSize={20} leftSide={<DefaultIcon name="support" size={20} />} hasDivider />
                <Cell title="О сервисе" iconSize={20} leftSide={<DefaultIcon name="about" size={20} />} />
            </CellGroup>
            <CellGroup>
                <Cell title="Выйти" iconSize={20} leftSide={<DefaultIcon name="exit" size={20} />} actionType="empty" />
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp activeIndex={4} />
            </Sticky>
        </>
    );
}
```
