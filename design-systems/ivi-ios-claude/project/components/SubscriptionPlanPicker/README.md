Section. A sideways rail of tariff cards with one shared continue button for the selected plan; not one tariff.
The card inside is SubscriptionPack. Do not replace the rail with one tariff.
Copy one of these:
- Renew · two-line action — <SubscriptionPlanPicker plans={[ {id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'продлится 30 ноября', style: 'success', actionText: 'Продлить за 399 ₽ на месяц'}, {id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год'}, ]} value="month" paymentText="Сбер ··· 4790" /> (style success or sale).
- Year selected — <SubscriptionPlanPicker plans={[ {id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'продлится 30 ноября', style: 'success', actionText: 'Продлить за 399 ₽ на месяц'}, {id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год'}, ]} defaultValue="year" /> (style success or sale).
- Loading — <SubscriptionPlanPicker plans={[ {id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'продлится 30 ноября', style: 'success', actionText: 'Продлить за 399 ₽ на месяц'}, {id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год'}, ]} loading paymentText="Сбер ··· 4790" /> (style success or sale).
- Disabled — <SubscriptionPlanPicker plans={[ {id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'продлится 30 ноября', style: 'success', actionText: 'Продлить за 399 ₽ на месяц'}, {id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год'}, ]} disabled /> (style success or sale).
- Frozen · single plan — <SubscriptionPlanPicker plans={[{id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'Списаний не будет', style: 'frozen', actionText: 'Возобновить подписку'}]} /> (style frozen).
- Billing failed — <SubscriptionPlanPicker plans={[{id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'Проверь способ оплаты', style: 'billing', actionText: 'Повторить оплату'}]} /> (style billing).

## Use

`window.Ivi.SubscriptionPlanPicker`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Renew · two-line action
(
            <SubscriptionPlanPicker
                plans={[
                    { id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'продлится 30 ноября', style: 'success', actionText: 'Продлить за 399 ₽ на месяц' },
                    { id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год' },
                ]}
                value="month"
                paymentText="Сбер ··· 4790"
            />
        )

// Year selected
(
            <SubscriptionPlanPicker
                plans={[
                    { id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'продлится 30 ноября', style: 'success', actionText: 'Продлить за 399 ₽ на месяц' },
                    { id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год' },
                ]}
                defaultValue="year"
            />
        )

// Loading
(
            <SubscriptionPlanPicker
                plans={[
                    { id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'продлится 30 ноября', style: 'success', actionText: 'Продлить за 399 ₽ на месяц' },
                    { id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год' },
                ]}
                loading
                paymentText="Сбер ··· 4790"
            />
        )

// Disabled
(
            <SubscriptionPlanPicker
                plans={[
                    { id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'продлится 30 ноября', style: 'success', actionText: 'Продлить за 399 ₽ на месяц' },
                    { id: 'year', price: '249 ₽', meta: 'в месяц', subtitle: 'при оплате\n2990 ₽ ежегодно', style: 'sale', hasInfoBadge: false, actionText: 'Продлить за 2 990 ₽ на год' },
                ]}
                disabled
            />
        )

// Frozen · single plan
(
            <SubscriptionPlanPicker
                plans={[{ id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'Списаний не будет', style: 'frozen', actionText: 'Возобновить подписку' }]}
            />
        )

// Billing failed
(
            <SubscriptionPlanPicker
                plans={[{ id: 'month', price: '399 ₽', meta: 'в месяц', subtitle: 'Проверь способ оплаты', style: 'billing', actionText: 'Повторить оплату' }]}
            />
        )
```

## Props

```ts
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
```
