import { useState } from 'react';
import type { ReactNode } from 'react';
import { SubscriptionPack } from './SubscriptionPack';
import type { SubscriptionPackProps } from './SubscriptionPack';
import { Button } from './Button';
import type { ComponentVariants, PropMeta, Text } from './types';

type SubscriptionPlanOption = Omit<SubscriptionPackProps, 'status' | 'defaultSelected' | 'onSelect' | 'className'> & {
    id: Text;
    actionText: Text;
    paymentText?: Text;
};

type SubscriptionPlanPickerProps = {
    plans?: SubscriptionPlanOption[];
    value?: Text;
    defaultValue?: Text;
    onChange?: (id: string) => void;
    onContinue?: (id: string) => void;
    paymentText?: Text;
    showAction?: boolean;
    disabled?: boolean;
    loading?: boolean;
    className?: Text;
};

/**
 * Section. A sideways rail of tariff cards with one shared continue button for the selected plan; not one tariff.
 * The card inside is SubscriptionPack. Do not replace the rail with one tariff.
 * Copy one of these:
 * - Renew · two-line action — <SubscriptionPlanPicker plans={[ {id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'продлится 30 ноября', style: 'success', actionText: 'Продлить за 399 ₽ на месяц'}, {id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год'}, ]} value="month" paymentText="Сбер ··· 4790" /> (style success or sale).
 * - Year selected — <SubscriptionPlanPicker plans={[ {id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'продлится 30 ноября', style: 'success', actionText: 'Продлить за 399 ₽ на месяц'}, {id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год'}, ]} defaultValue="year" /> (style success or sale).
 * - Loading — <SubscriptionPlanPicker plans={[ {id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'продлится 30 ноября', style: 'success', actionText: 'Продлить за 399 ₽ на месяц'}, {id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год'}, ]} loading paymentText="Сбер ··· 4790" /> (style success or sale).
 * - Disabled — <SubscriptionPlanPicker plans={[ {id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'продлится 30 ноября', style: 'success', actionText: 'Продлить за 399 ₽ на месяц'}, {id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год'}, ]} disabled /> (style success or sale).
 * - Frozen · single plan — <SubscriptionPlanPicker plans={[{id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'Списаний не будет', style: 'frozen', actionText: 'Возобновить подписку'}]} /> (style frozen).
 * - Billing failed — <SubscriptionPlanPicker plans={[{id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'Проверь способ оплаты', style: 'billing', actionText: 'Повторить оплату'}]} /> (style billing).
 * @labels ivi, section
 */
const SubscriptionPlanPicker = ({
    plans = [],
    value,
    defaultValue,
    onChange,
    onContinue,
    paymentText,
    showAction = true,
    disabled = false,
    loading = false,
    className = '',
}: SubscriptionPlanPickerProps) => {
    const [localValue, setLocalValue] = useState(defaultValue);
    const selectedId =
        value !== undefined
            ? value
            : plans.some((plan) => plan.id === localValue && !plan.disabled)
              ? localValue
              : plans.find((plan) => !plan.disabled)?.id;
    const selected = plans.find((plan) => plan.id === selectedId);
    const blocked = disabled || loading;
    return (
        <section
            className={`w-full min-w-0 font-sans text-text-base-primary ${className}`}
            aria-label="Тарифы подписки"
            aria-busy={loading || undefined}
        >
            <div
                className="flex scroll-px-3 gap-2 overflow-x-auto overscroll-x-contain px-3 scrollbar-none"
                role="group"
                aria-label="Выбор тарифа"
            >
                {plans.map(({ id, actionText, paymentText: optionPaymentText, ...pack }) => (
                    <SubscriptionPack
                        key={id}
                        outlined
                        {...pack}
                        className="flex-none"
                        status={selectedId === id ? 'selected' : 'unselected'}
                        disabled={blocked || pack.disabled}
                        onSelect={() => {
                            if (blocked || pack.disabled || id === selectedId) return;
                            if (value === undefined) setLocalValue(id);
                            onChange?.(id);
                        }}
                    />
                ))}
            </div>
            {showAction && selected && (
                <div className="flex px-3 pt-3">
                    <Button
                        size={48}
                        style="primary"
                        fullWidth
                        secondaryText={selected.paymentText ?? paymentText}
                        disabled={blocked || selected.disabled}
                        iconMode={loading ? 'withLoader' : 'noIcon'}
                        onClick={() => {
                            if (!blocked && !selected.disabled) onContinue?.(selected.id);
                        }}
                        label={selected.actionText}
                    />
                </div>
            )}
        </section>
    );
};

export const subscriptionPlanPickerMeta = {
    onChange: { hidden: true },
    onContinue: { hidden: true },
    className: { hidden: true },
    showAction: { hidden: true },
    defaultValue: { hidden: true },
    paymentText: { hideable: true, label: 'Payment method' },
    plans: { label: 'Plans' },
    value: { label: 'Selected plan' },
} satisfies PropMeta<SubscriptionPlanPickerProps>;

export const subscriptionPlanPickerVariants = [
    {
        name: 'Renew · two-line action',
        element: (
            <SubscriptionPlanPicker
                plans={[
                    { id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'продлится 30 ноября', style: 'success', actionText: 'Продлить за 399 ₽ на месяц' },
                    { id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год' },
                ]}
                value="month"
                paymentText="Сбер ··· 4790"
            />
        ),
    },
    {
        name: 'Year selected',
        element: (
            <SubscriptionPlanPicker
                plans={[
                    { id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'продлится 30 ноября', style: 'success', actionText: 'Продлить за 399 ₽ на месяц' },
                    { id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год' },
                ]}
                defaultValue="year"
            />
        ),
    },
    {
        name: 'Loading',
        element: (
            <SubscriptionPlanPicker
                plans={[
                    { id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'продлится 30 ноября', style: 'success', actionText: 'Продлить за 399 ₽ на месяц' },
                    { id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год' },
                ]}
                loading
                paymentText="Сбер ··· 4790"
            />
        ),
    },
    {
        name: 'Disabled',
        element: (
            <SubscriptionPlanPicker
                plans={[
                    { id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'продлится 30 ноября', style: 'success', actionText: 'Продлить за 399 ₽ на месяц' },
                    { id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год' },
                ]}
                disabled
            />
        ),
    },
    {
        name: 'Frozen · single plan',
        element: (
            <SubscriptionPlanPicker
                plans={[{ id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'Списаний не будет', style: 'frozen', actionText: 'Возобновить подписку' }]}
            />
        ),
    },
    {
        name: 'Billing failed',
        element: (
            <SubscriptionPlanPicker
                plans={[{ id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'Проверь способ оплаты', style: 'billing', actionText: 'Повторить оплату' }]}
            />
        ),
    },
] satisfies ComponentVariants;

const PREVIEW_PLANS: SubscriptionPlanOption[] = [
    { id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'продлится 30 ноября', style: 'success', actionText: 'Продлить за 399 ₽ на месяц' },
    { id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год' },
    { id: 'other', price: '299 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год' },
];

const PreviewHeading = ({ children }: { children: ReactNode }) => (
    <h3 className="m-0 text-body-l font-bold">{children}</h3>
);

const Preview = () => {
    const [value, setValue] = useState('month');
    const [action, setAction] = useState('');
    const [month] = PREVIEW_PLANS;
    return (
        <div className="grid max-w-subscription-plan-picker-preview gap-6 bg-surface-base-page py-6 font-sans text-text-base-secondary">
            <PreviewHeading>Активная · управляемый выбор · две строки CTA</PreviewHeading>
            <SubscriptionPlanPicker plans={PREVIEW_PLANS} value={value} onChange={setValue} paymentText="Сбер ··· 4790" onContinue={setAction} />
            <p role="status" className="m-0 text-body">
                {action ? 'Действие с тарифом: ' + action : 'Выбран: ' + value}
            </p>
            <PreviewHeading>Локальный выбор · год · одна строка CTA</PreviewHeading>
            <SubscriptionPlanPicker plans={PREVIEW_PLANS} defaultValue="year" />
            <PreviewHeading>Загрузка</PreviewHeading>
            <SubscriptionPlanPicker plans={PREVIEW_PLANS} loading paymentText="Сбер ··· 4790" />
            <PreviewHeading>Недоступно</PreviewHeading>
            <SubscriptionPlanPicker plans={PREVIEW_PLANS} disabled />
            <PreviewHeading>Без кнопки</PreviewHeading>
            <SubscriptionPlanPicker plans={PREVIEW_PLANS} showAction={false} />
            {month && (
                <>
                    <PreviewHeading>Один тариф · заморожен</PreviewHeading>
                    <SubscriptionPlanPicker
                        plans={[{ ...month, style: 'frozen', subtitle: 'Списаний не будет', actionText: 'Возобновить подписку' }]}
                    />
                    <PreviewHeading>Не продлена</PreviewHeading>
                    <SubscriptionPlanPicker
                        plans={[{ ...month, style: 'billing', subtitle: 'Проверь способ оплаты', actionText: 'Повторить оплату' }]}
                    />
                </>
            )}
            <PreviewHeading>Нет тарифов</PreviewHeading>
            <SubscriptionPlanPicker />
        </div>
    );
};

export { SubscriptionPlanPicker };
export { Preview as SubscriptionPlanPickerPreview };
