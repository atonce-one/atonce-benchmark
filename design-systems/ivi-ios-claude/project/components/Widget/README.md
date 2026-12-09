Section. A plate with a title, subtitle and one action button, plus optional content below; not a promo card and not a bare button.
The title and the subtitle are the offer. The button is the one action. Children is one short fact under the button, never a form, tabs, or a list. Do not rebuild the title inside children, and do not use Widget as the whole screen.
Copy one of these:
- Discount — <Widget title="50% на 3 месяца" subtitle="199 ₽ в месяц вместо 399 ₽. Дальше обычная цена." buttonLabel="Получить скидку" buttonVariant="Primary" />.
- Pause, one fact under the button — <Widget title="Поставьте на паузу" subtitle="Списаний не будет, история сохранится." buttonLabel="Пауза на 2 месяца" buttonVariant="Secondary">1, 2 или 3 месяца</Widget>.
- Bank gift — <Widget title="6 месяцев Иви в подарок" subtitle="Оформите карту и заплатите ей один раз." buttonLabel="Оформить карту" buttonVariant="Primary" />.
- Already used — <Widget title="Скидка уже применена" subtitle="Следующее списание 30 ноября." buttonLabel="Недоступно" buttonDisabled />.

## Use

`window.Ivi.Widget`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Discount
(
            <Widget
                title="50% на 3 месяца"
                subtitle="199 ₽ в месяц вместо 399 ₽. Дальше обычная цена."
                buttonLabel="Получить скидку"
                buttonVariant="Primary"
            />
        )

// Pause, one fact under the button
(
            <Widget
                title="Поставьте на паузу"
                subtitle="Списаний не будет, история сохранится."
                buttonLabel="Пауза на 2 месяца"
                buttonVariant="Secondary"
            >
                1, 2 или 3 месяца
            </Widget>
        )

// Bank gift
(
            <Widget
                title="6 месяцев Иви в подарок"
                subtitle="Оформите карту и заплатите ей один раз."
                buttonLabel="Оформить карту"
                buttonVariant="Primary"
            />
        )

// Already used
(
            <Widget
                title="Скидка уже применена"
                subtitle="Следующее списание 30 ноября."
                buttonLabel="Недоступно"
                buttonDisabled
            />
        )
```

## Props

```ts
type ButtonStyle = ComponentProps<typeof Button>['style'] | 'Primary' | 'Secondary';

type WidgetButtonConfig = {
    label?: Text;
    variant?: ButtonStyle;
    disabled?: boolean;
    onClick?: () => void;
};

type WidgetConfig = {
    title?: Text;
    subtitle?: Multiline;
    accentColor?: Color;
    button?: WidgetButtonConfig;
};

type WidgetProps = {
    title?: Text;
    subtitle?: Multiline;
    accentColor?: Color;
    buttonLabel?: Text;
    buttonVariant?: ButtonStyle;
    buttonDisabled?: boolean;
    config?: WidgetConfig;
    userId?: string | number;
    onAction?: (payload: { userId?: string | number; action: Text; ts: number }) => void;
    children?: ReactNode;
};
```
