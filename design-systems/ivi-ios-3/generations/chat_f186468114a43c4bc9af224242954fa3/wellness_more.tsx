import { Navbar } from '@ds/components/Navbar';
import { PromoCard } from '@ds/components/PromoCard';
import { SubscriptionPlanPicker } from '@ds/components/SubscriptionPlanPicker';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Ещё / Premium
 *
 * Спокойное предложение Premium, выбор тарифа с одной кнопкой и короткое меню настроек.
 */
function WellnessMoreScreen() {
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
                title="Ещё"
                spacingTop={0}
                spacingBottom={6}
            />

            <PromoCard
                variant="editorial"
                density="feed"
                badgeText="Premium"
                title="Больше заботы о себе"
                text={'Персональные планы питания · Программы тренировок под ваши цели · Аналитика сна с\u00A0советами на\u00A0каждый день'}
            />

            <SubscriptionPlanPicker
                defaultValue="year"
                plans={[
                    {
                        id: 'month',
                        price: '499\u00A0₽',
                        meta: 'в\u00A0месяц',
                        subtitle: 'Месяц — 499\u00A0₽',
                        style: 'success',
                        actionText: 'Продолжить',
                    },
                    {
                        id: 'year',
                        price: '3\u00A0990\u00A0₽',
                        meta: 'в\u00A0год',
                        subtitle: 'Год — 3\u00A0990\u00A0₽\nоколо 333\u00A0₽ в\u00A0месяц',
                        style: 'sale',
                        hasInfoBadge: false,
                        actionText: 'Продолжить',
                    },
                ]}
            />

            <CellGroup title="Настройки" appearance="plate" spacingTop={8}>
                <Cell title="Профиль" actionType="shevron" hasDivider />
                <Cell title="Мои цели" actionType="shevron" hasDivider />
                <Cell title="Уведомления" actionType="shevron" hasDivider />
                <Cell title="Apple Здоровье" subtitle="Подключено" actionType="shevron" />
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp activeIndex={4} showGradient />
            </Sticky>
        </>
    );
}

export { WellnessMoreScreen };
