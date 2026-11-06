import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { MySubscriptions } from '@ds/components/MySubscriptions';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { ListIcon } from '@ds/components/ListIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { TabBarApp } from '@ds/components/TabBarApp';

function SubscriptionManageScreen() {
    const [activeTab, setActiveTab] = useState(3);
    const [autoRenew, setAutoRenew] = useState(true);

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation={false} />
            </Sticky>

            <Navbar
                size="large"
                style="trugu"
                showTitle
                showBackButton={false}
                title="Мои подписки"
                spacingTop={0}
                spacingBottom={6}
            />

            <MySubscriptions
                header="Активная подписка"
                cards={[
                    {
                        title: 'Иви',
                        description: autoRenew
                            ? '399 ₽ в месяц. Фильмы, сериалы и мультфильмы без рекламы на 5 устройствах.'
                            : '399 ₽ в месяц. Автопродление отключено, доступ сохранится до конца периода.',
                        status: 'active',
                        statusText: 'активна до 7 ноября',
                        subscriptionBadges: [{ brand: 'ivi', style: 'linus' }],
                        textBadges: ['Фильмы', 'Сериалы', 'Детям'],
                        showButton: false,
                    },
                ]}
                spacingBottom={6}
            />

            <CellGroup title="Управление" density="subscription" spacingBottom={12}>
                <Cell
                    title="Сбер ··· 4790"
                    subtitle="Способ оплаты"
                    subtitlePosition="below"
                    leftSide={<PaymentIcon name="card" size={20} />}
                    leftSideType="icon"
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title="История списаний"
                    leftSide={<ListIcon name="invoice" size={20} />}
                    leftSideType="icon"
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title={autoRenew ? 'Отключить автопродление' : 'Автопродление отключено'}
                    subtitle={autoRenew ? 'Следующее списание 7 ноября' : 'Доступ сохранится до 7 ноября'}
                    subtitlePosition="below"
                    leftSide={<DefaultIcon name="exit" size={20} />}
                    leftSideType="icon"
                    actionType="empty"
                    state={autoRenew ? 'idle' : 'disabled'}
                    onAction={() => setAutoRenew(false)}
                />
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
            </Sticky>
        </>
    );
}

export { SubscriptionManageScreen };
