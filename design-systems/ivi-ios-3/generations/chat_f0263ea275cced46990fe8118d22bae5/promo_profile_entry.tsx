import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { ListIcon } from '@ds/components/ListIcon';
import { PaymentIcon } from '@ds/components/PaymentIcon';

/**
 * ## Page: Profile — Activate promo code entry
 *
 * Profile surface scoped to the «Оплата и бонусы» block that holds the
 * promo code redemption entry point. Navbar (status bar + account) is
 * pinned to the top via Sticky; TabBarApp is pinned to the bottom with the
 * Profile tab active. Only the personal, payment & bonuses and settings
 * context already shown by profile_new is kept around the promo row — no
 * extra sections are invented.
 */
function PromoProfileEntry() {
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

            <CellGroup title="Персональное" spacingTop={1}>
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
                <Cell
                    title="Активировать промокод"
                    iconSize={20}
                    leftSide={<PaymentIcon name="gift" size={20} />}
                    onAction={() => { window.location.hash = 'promo_code_input'; }}
                    hasDivider
                />
                <Cell title="Личный счёт" meta="128 ₽" iconSize={20} leftSide={<PaymentIcon name="payment" size={20} />} hasDivider />
                <Cell title="Способы оплаты" iconSize={20} leftSide={<PaymentIcon name="card" size={20} />} hasDivider />
                <Cell title="Чеки" iconSize={20} leftSide={<ListIcon name="invoice" size={20} />} />
            </CellGroup>

            <CellGroup title="Настройки и поддержка" spacingBottom={1}>
                <Cell title="Настройки" iconSize={20} leftSide={<DefaultIcon name="settings" size={20} />} hasDivider />
                <Cell title="Поддержка" iconSize={20} leftSide={<DefaultIcon name="support" size={20} />} hasDivider />
                <Cell title="О сервисе" iconSize={20} leftSide={<DefaultIcon name="about" size={20} />} />
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp activeIndex={3} />
            </Sticky>
        </>
    );
}

export default PromoProfileEntry;
export { PromoProfileEntry };
