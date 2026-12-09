Section. A rounded panel of list rows with an optional heading and footer; not one row.
A settings or payment block made of several Cell rows. Do not pick one cell instead of the panel.
Every Cell in one group uses the same leading slot. Either every row has a leftSide icon, or none do. An icon on a single row is invalid. In a payment-method list every icon is PaymentIcon size 20 with iconSize 20. Do not use leftSideType="bankCard": that slot is 68px wide. Do not mark the chosen row with TextBadge.
Copy one of these:
- Plate · payment — <CellGroup />.
- Outlined · payment — <CellGroup appearance="outlined" />.
- Without icons — <CellGroup title="Без иконок" spacingBottom={0}><Cell title="Получать уведомления" actionType="switcher" hasDivider /><Cell title="Рекомендации" subtitle="Фильмы и сериалы на ваш вкус" state="disabled" /></CellGroup>.
- Subscription · footer button — <CellGroup density="subscription" footerInset="text" footer={<Button size={32} style="lightOverlay" />} />.
- Subscription · error title inside — <CellGroup density="subscription" titlePlacement="inside" titleTone="error" />.
- Subscription · outlined offers — <CellGroup density="subscription" appearance="outlined" />.

## Use

`window.Ivi.CellGroup`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Plate · payment
(
            <CellGroup title="Оплата" spacingBottom={0}>
                <Cell title="Личный счёт" meta="128 ₽" leftSide={<PaymentIcon name="payment" size={20} />} hasDivider />
                <Cell title="Способы оплаты" leftSide={<PaymentIcon name="card" size={20} />} />
            </CellGroup>
        )

// Outlined · payment
(
            <CellGroup title="Оплата" appearance="outlined" spacingBottom={0}>
                <Cell title="Личный счёт" meta="128 ₽" leftSide={<PaymentIcon name="payment" size={20} />} hasDivider />
                <Cell title="Способы оплаты" leftSide={<PaymentIcon name="card" size={20} />} />
            </CellGroup>
        )

// Tinted icons
(
            <CellGroup title="Иконки · белый 56%" spacingBottom={0}>
                <Cell title="Уведомления" iconSize={20} leftSide={<DefaultIcon name="pull" size={20} />} hasDivider />
                <Cell title="Семья" iconSize={20} leftSide={<GenreIcon name="family" size={24} />} hasDivider />
                <Cell title="Чеки" iconSize={20} leftSide={<ListIcon name="invoice" size={20} />} hasDivider />
                <Cell title="Телевизор" iconSize={20} leftSide={<DeviceIcon name="smart_tv" size={20} />} hasDivider />
                <Cell title="Фильмы и сериалы" leftSide={<OtherIcon name="popcorn" size={32} />} />
            </CellGroup>
        )

// Without icons
(
            <CellGroup title="Без иконок" spacingBottom={0}>
                <Cell title="Получать уведомления" actionType="switcher" hasDivider />
                <Cell title="Рекомендации" subtitle="Фильмы и сериалы на ваш вкус" state="disabled" />
            </CellGroup>
        )

// Subscription · footer button
(
            <CellGroup density="subscription" spacingBottom={0} footerInset="text" footer={<Button size={32} style="lightOverlay" label="А что ещё доступно?" />}>
                <Cell
                    title="Тысячи фильмов и сериалов"
                    subtitle="Российские и турецкие сериалы, шоу и мультфильмы"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="movies" size={20} />}
                    hasDivider
                />
                <Cell title="Эксклюзивный контент" subtitle="Можно посмотреть только на Иви" iconSize={20} leftSide={<AdvantageIcon name="exclusive" size={20} />} />
            </CellGroup>
        )

// Subscription · error title inside
(
            <CellGroup density="subscription" title="Недоступно" titlePlacement="inside" titleTone="error" spacingBottom={0}>
                <Cell title="Музыка и книги" iconSize={20} leftSide={<GenreIcon name="music" size={24} />} />
            </CellGroup>
        )

// Subscription · outlined offers
(
            <CellGroup density="subscription" appearance="outlined" spacingBottom={0}>
                <Cell
                    title="Культовое зарубежное кино с Амедиатекой"
                    actionType="buttonDown"
                    buttonText="Подключить бесплатно"
                    leftSide={<SubscriptionBadge brand="amediateka" style="azom" size="okita" />}
                />
                <Cell title="Безлимитный Иви × МегаФон" actionType="buttonDown" leftSide={<OtherIcon name="sim_megafon" size={32} />} />
            </CellGroup>
        )
```

## Props

```ts
type SidePadding = 'Default' | 'None' | 'Escape';

type SectionBackground = 'Transparent' | 'Primary' | 'Secondary';

type SectionGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';

type CellGroupProps = {
    title?: Text;
    children?: ReactNode;
    appearance?: 'plate' | 'outlined' | 'transparent';
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: SidePadding;
    background?: SectionBackground;
    backgroundColor?: Color;
    gap?: SectionGap;
    className?: Text;
    ariaLabelledBy?: Text;
    density?: 'default' | 'subscription';
    titlePlacement?: 'outside' | 'inside';
    titleTone?: 'default' | 'error';
    footer?: ReactNode;
    footerInset?: 'none' | 'text';
};
```
