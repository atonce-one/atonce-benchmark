Part, not a section. One full-width list row with a title and an optional icon, promo, subtitle and switch or button; not a shelf or the page header.
leftSide is an icon, an avatar, or a bank card. Do not put AgeBadge, TextBadge, or any badge in it. A settings value, including an age rating, goes in meta on the right. A row titled Age rating is the title plus that meta, with an empty leading slot.
Lives inside CellGroup or on a settings screen. Do not use it as a shelf or as Navbar.
In one CellGroup every row uses the same leading slot: every Cell has leftSide, or none do. A payment-method row uses iconSize={20} and PaymentIcon size={20}. Do not use leftSideType="bankCard" in a method list: that slot is 68px wide. TextBadge in trailingView is a status that stays on the row, such as an expired card. It is not a selection marker, and its label is never "selected". An amount goes in meta, except the single receipt-total example.
Copy one of these:
- Subscription · promo before subtitle — <Cell title="Подписка Иви" subtitle="Продлится 6 июня за 399 ₽" promoText="Активная" promoNote="с 7 мая 2023 года" promoVariant="successText" promoIcon={null} promoLinePosition="beforeSubtitle" actionType="empty" />.
- Account · compact icon + avatar — <Cell title="Аккаунт" iconSize={20} leftSide={<DefaultIcon name="person" size={20} />} trailingView={<Avatar size="rounded-24" letter="Д" />} />.
- Promo · icon + button — <Cell title="Amediateka" subtitle="Фильмы и сериалы со всего мира" promoText="7 дней бесплатно" promoNote="потом 699 ₽ в месяц" leftSide={<DefaultIcon name="catalog" size={32} />} actionType="buttonRight" />.
- Medium · settings — <Cell size="medium" style="primary" title="Full HD 1080, Русский" subtitle="Качество видео и язык" />.
- Regular · chevron — <Cell size="regular" style="primary" title="Качество загружаемого контента" subtitle="Среднее" />.
- Regular · meta — <Cell size="regular" style="primary" title="Удалить всё" meta="2,01 ГБ" actionType="empty" />.
- Regular · switcher — <Cell size="regular" style="primary" title="Не выключать экран" subtitle="При загрузке видео" actionType="switcher" defaultChecked />.
- Disabled — <Cell style="primary" state="disabled" title="Уведомления" actionType="switcher" />.
- Subscription · payment failed — <Cell title="Подписка Иви" subtitle="Обновите способ оплаты до 12 декабря" promoText="Не удалось продлить" promoNote="осталось 3 дня" promoVariant="error" promoIcon={null} promoLinePosition="beforeSubtitle" />.
- Payment methods, same icon on every row — <Cell title="Карта Visa" iconSize={20} leftSide={<PaymentIcon name="card" size={20} />} meta="··· 4790" actionType="empty" />.
- Card status · expired — <Cell size="regular" style="primary" title="Сбер ··· 4790" subtitle="Срок карты истёк, списание не прошло" iconSize={20} leftSide={<PaymentIcon name="card" size={20} />} trailingView={<TextBadge label="Истекла" size="small" variant="error" />} actionType="empty" />. The badge names a fact about the card. It does not mean the row is chosen.
- Receipt · amount — <Cell title="399 ₽" subtitle="Списано 12 ноября" iconSize={20} leftSide={<PaymentIcon name="history" size={20} />} actionType="empty" />.
- Receipt · total — <Cell size="regular" title="Итого" actionType="empty" trailingView={<TextBadge appearance="solid" variant="success" size="large" label="199 ₽" />} />.
- Subscription benefit — <Cell title="Без рекламы" subtitle="Ни до, ни во время просмотра" iconSize={20} leftSide={<AdvantageIcon name="no_ads" size={20} />} actionType="empty" />.

## Use

`window.Ivi.Cell`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Subscription · promo before subtitle
(
            <Cell
                title="Подписка Иви"
                subtitle="Продлится 6 июня за 399 ₽"
                promoText="Активная"
                promoNote="с 7 мая 2023 года"
                promoVariant="shendi"
                promoIcon={null}
                promoLinePosition="beforeSubtitle"
                actionType="empty"
            />
        )

// Account · compact icon + avatar
<Cell title="Аккаунт" iconSize={20} leftSide={<DefaultIcon name="person" size={20} />} trailingView={<Avatar size="athena" letter="Д" />} />

// Promo · icon + button
(
            <Cell
                title="Amediateka"
                subtitle="Фильмы и сериалы со всего мира"
                promoText="7 дней бесплатно"
                promoNote="потом 699 ₽ в месяц"
                leftSide={<DefaultIcon name="catalog" size={32} />}
                actionType="buttonRight"
            />
        )

// Medium · settings
<Cell size="medium" style="primary" title="Full HD 1080, Русский" subtitle="Качество видео и язык" />

// Regular · chevron
<Cell size="regular" style="primary" title="Качество загружаемого контента" subtitle="Среднее" />

// Regular · meta
<Cell size="regular" style="primary" title="Удалить всё" meta="2,01 ГБ" actionType="empty" />

// Regular · switcher
<Cell size="regular" style="primary" title="Не выключать экран" subtitle="При загрузке видео" actionType="switcher" defaultChecked />

// Disabled
<Cell style="primary" state="disabled" title="Уведомления" actionType="switcher" />

// Subscription · payment failed
(
            <Cell
                title="Подписка Иви"
                subtitle="Обновите способ оплаты до 12 декабря"
                promoText="Не удалось продлить"
                promoNote="осталось 3 дня"
                promoVariant="hanoi"
                promoIcon={null}
                promoLinePosition="beforeSubtitle"
            />
        )

// Card status · expired
(
            <Cell
                size="regular"
                style="primary"
                title="Сбер ··· 4790"
                subtitle="Срок карты истёк, списание не прошло"
                iconSize={20}
                leftSide={<PaymentIcon name="card" size={20} />}
                trailingView={<TextBadge label="Истекла" size="small" variant="hanoi" />}
                actionType="empty"
            />
        )

// Card status · primary
(
            <Cell
                size="regular"
                style="primary"
                title="Т-Банк ··· 1122"
                subtitle="Visa, действует до 08/27"
                iconSize={20}
                leftSide={<PaymentIcon name="card" size={20} />}
                trailingView={<TextBadge label="Основная" size="small" variant="beirut" />}
                actionType="empty"
            />
        )

// Payment method · add new
(
            <Cell
                size="regular"
                style="primary"
                title="Новая карта"
                subtitle="Или оплата через СБП"
                iconSize={20}
                leftSide={<PaymentIcon name="card_add" size={20} />}
            />
        )

// Receipt · amount
<Cell title="399 ₽" subtitle="Списано 12 ноября" iconSize={20} leftSide={<PaymentIcon name="history" size={20} />} actionType="empty" />

// Receipt · total
<Cell size="regular" title="Итого" actionType="empty" trailingView={<TextBadge appearance="solid" variant="beirut" size="large" label="199 ₽" />} />

// Subscription benefit
<Cell title="Без рекламы" subtitle="Ни до, ни во время просмотра" iconSize={20} leftSide={<AdvantageIcon name="no_ads" size={20} />} actionType="empty" />
```

## Props

```ts
type ButtonStyle = "success" | "primary" | "secondaryOverlay" | "secondaryBlur" | "tertiary" | "tertiarySubtle" | "player" | "playerBlur" | "lightBlur" | "lightOverlay" | "highlight" | "outline" | "promo" | "plate" | "selected" | "white" | "brandOutline" | "kioshi" | "makoto" | "honoto" | "ran" | "toshi" | "dafu" | "betane" | "tefumi" | "etose" | "hokan" | "iekichi" | "setada" | "esano" | "eri";

type CellProps = {
    title: Text;
    iconSize?: 20 | 32;
    trailingView?: ReactNode;
    subtitleLines?: 'none' | 'two';
    size?: 'small' | 'medium' | 'regular';
    subtitlePosition?: 'above' | 'below';
    subtitle?: Multiline;
    style?: 'transparent' | 'primary';
    state?: 'idle' | 'pressed' | 'disabled';
    actionType?: 'empty' | 'shevron' | 'switcher' | 'buttonRight' | 'buttonDown';
    leftSide?: ReactNode;
    leftSideType?: 'icon' | 'avatar' | 'bankCard';
    promoText?: Text;
    promoNote?: Text;
    promoLinePosition?: 'above' | 'below' | 'inline' | 'beforeSubtitle';
    promoVariant?: TextBadgeVariant;
    promoIcon?: ReactNode;
    meta?: Text;
    buttonText?: Text;
    buttonStyle?: ButtonStyle;
    onAction?: () => void;
    checked?: boolean;
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    hasDivider?: boolean;
    className?: Text;
};

type CellSize = NonNullable<CellProps['size']>;
```
