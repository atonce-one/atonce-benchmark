import { cloneElement, isValidElement, useState } from 'react';
import type { ReactNode } from 'react';
import { AdvantageIcon } from './AdvantageIcon';
import { ArrowIcon } from './ArrowIcon';
import { PaymentIcon } from './PaymentIcon';
import { DefaultIcon } from './DefaultIcon';
import { Button } from './Button';
import { TextBadge } from './TextBadge';
import type { TextBadgeVariant } from './TextBadge';
import { Switcher } from './Switcher';
import { Avatar } from './Avatar';
import type { ComponentVariants, Multiline, PropMeta, Text } from './types';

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

const SLOT_AVATAR_SIZE = 'esprit';

const fittedLeftSide = (leftSide: ReactNode, leftSideType: CellProps['leftSideType']): ReactNode => {
    if (leftSideType !== 'avatar') return leftSide;
    if (!isValidElement<{ size?: string }>(leftSide)) return leftSide;
    if (leftSide.type !== Avatar || leftSide.props.size !== undefined) return leftSide;
    return cloneElement(leftSide, { size: SLOT_AVATAR_SIZE });
};

const SLOT_CLASS: Record<NonNullable<CellProps['leftSideType']>, string> = {
    icon: 'w-9',
    avatar: 'w-12',
    bankCard: 'w-cell-bank-card-slot',
};

const SIZE_ROOT_CLASS: Record<CellSize, string> = {
    small: '',
    medium: 'relative min-h-14',
    regular: 'relative',
};

const CONTENT_CLASS: Record<CellSize, string> = {
    small: 'py-3',
    medium: 'py-2',
    regular: 'py-3',
};

const TEXT_BLOCK_CLASS: Record<CellSize, string> = {
    small: 'min-h-cell-text-block gap-0.5',
    medium: 'min-h-10 gap-1',
    regular: 'min-h-cell-text-block gap-0.5',
};

const TITLE_CLASS: Record<CellSize, string> = {
    small: 'font-medium',
    medium: 'text-body font-medium',
    regular: 'text-body font-medium',
};

const SUBTITLE_CLASS: Record<CellSize, string> = {
    small: 'text-text-base-secondary',
    medium: 'text-caption text-text-base-tertiary',
    regular: 'text-caption text-text-base-secondary',
};

const CONTROL_CLASS: Record<CellSize, string> = {
    small: 'pr-1',
    medium: 'pr-0',
    regular: 'pr-0',
};

const CHEVRON_CLASS: Record<CellSize, string> = {
    small: 'relative w-4 before:-inset-x-3.5 before:-inset-y-1.5',
    medium: 'static w-1.5 before:inset-0',
    regular: 'static w-4 before:inset-0',
};

/**
 * Part, not a section. One full-width list row with a title and an optional icon, promo, subtitle and switch or button; not a shelf or the page header.
 * leftSide is an icon, an avatar, or a bank card. Do not put AgeBadge, TextBadge, or any badge in it. A settings value, including an age rating, goes in meta on the right. A row titled Age rating is the title plus that meta, with an empty leading slot.
 * Lives inside CellGroup or on a settings screen. Do not use it as a shelf or as Navbar.
 * In one CellGroup every row uses the same leading slot: every Cell has leftSide, or none do. A payment-method row uses iconSize={20} and PaymentIcon size={20}. Do not use leftSideType="bankCard" in a method list: that slot is 68px wide. TextBadge in trailingView is a status that stays on the row, such as an expired card. It is not a selection marker, and its label is never "selected". An amount goes in meta, except the single receipt-total example.
 * Copy one of these:
 * - Subscription · promo before subtitle — <Cell title="Подписка Иви" subtitle="Продлится 6 июня за 399 ₽" promoText="Активная" promoNote="с 7 мая 2023 года" promoVariant="successText" promoIcon={null} promoLinePosition="beforeSubtitle" actionType="empty" />.
 * - Account · compact icon + avatar — <Cell title="Аккаунт" iconSize={20} leftSide={<DefaultIcon name="person" size={20} />} trailingView={<Avatar size="rounded-24" letter="Д" />} />.
 * - Promo · icon + button — <Cell title="Amediateka" subtitle="Фильмы и сериалы со всего мира" promoText="7 дней бесплатно" promoNote="потом 699 ₽ в месяц" leftSide={<DefaultIcon name="catalog" size={32} />} actionType="buttonRight" />.
 * - Medium · settings — <Cell size="medium" style="primary" title="Full HD 1080, Русский" subtitle="Качество видео и язык" />.
 * - Regular · chevron — <Cell size="regular" style="primary" title="Качество загружаемого контента" subtitle="Среднее" />.
 * - Regular · meta — <Cell size="regular" style="primary" title="Удалить всё" meta="2,01 ГБ" actionType="empty" />.
 * - Regular · switcher — <Cell size="regular" style="primary" title="Не выключать экран" subtitle="При загрузке видео" actionType="switcher" defaultChecked />.
 * - Disabled — <Cell style="primary" state="disabled" title="Уведомления" actionType="switcher" />.
 * - Subscription · payment failed — <Cell title="Подписка Иви" subtitle="Обновите способ оплаты до 12 декабря" promoText="Не удалось продлить" promoNote="осталось 3 дня" promoVariant="error" promoIcon={null} promoLinePosition="beforeSubtitle" />.
 * - Payment methods, same icon on every row — <Cell title="Карта Visa" iconSize={20} leftSide={<PaymentIcon name="card" size={20} />} meta="··· 4790" actionType="empty" />.
 * - Card status · expired — <Cell size="regular" style="primary" title="Сбер ··· 4790" subtitle="Срок карты истёк, списание не прошло" iconSize={20} leftSide={<PaymentIcon name="card" size={20} />} trailingView={<TextBadge label="Истекла" size="small" variant="error" />} actionType="empty" />. The badge names a fact about the card. It does not mean the row is chosen.
 * - Receipt · amount — <Cell title="399 ₽" subtitle="Списано 12 ноября" iconSize={20} leftSide={<PaymentIcon name="history" size={20} />} actionType="empty" />.
 * - Receipt · total — <Cell size="regular" title="Итого" actionType="empty" trailingView={<TextBadge appearance="solid" variant="success" size="large" label="199 ₽" />} />.
 * - Subscription benefit — <Cell title="Без рекламы" subtitle="Ни до, ни во время просмотра" iconSize={20} leftSide={<AdvantageIcon name="no_ads" size={20} />} actionType="empty" />.
 * @labels ivi, component
 */
const Cell = ({
    title, iconSize = 32, trailingView, subtitleLines = 'none', subtitle, subtitlePosition = 'below', size = 'small', state = 'idle', actionType = 'shevron',
    leftSide, leftSideType = 'icon', promoText, promoNote, promoLinePosition = 'below', promoVariant = 'kids',
    promoIcon, meta, buttonText = 'Подключить', buttonStyle = 'lightOverlay', onAction,
    checked, defaultChecked = false, onCheckedChange, hasDivider = false, className = '',
}: CellProps) => {
    const disabled = state === 'disabled';
    const belowButton = actionType === 'buttonDown';
    const hasLeft = leftSide !== undefined && leftSide !== null;
    const leading = fittedLeftSide(leftSide, leftSideType);
    const subtitleClass = [SUBTITLE_CLASS[size], subtitleLines === 'two' ? 'line-clamp-2' : ''].join(' ');
    const renderPromo = (inTextBlock: boolean) => promoText ? (
        <div className={`flex min-w-0 flex-wrap items-center gap-1 ${inTextBlock ? 'pt-0.5' : ''}`}>
            <TextBadge
                variant={promoVariant}
                appearance="text"
                size="medium"
                icon={
                    promoIcon !== undefined ? promoIcon : promoLinePosition !== 'inline' ? (
                        <span className="inline-flex size-3 items-center justify-center *:shrink-0 *:scale-75">
                            <PaymentIcon name="gift" size={16} color="currentColor" />
                        </span>
                    ) : undefined
                }
            >
                {promoText}
            </TextBadge>
            {promoNote && promoLinePosition !== 'inline' && <span className="min-w-0 text-text-base-secondary">{promoNote}</span>}
        </div>
    ) : null;
    const blockPromo = renderPromo(true);
    const inlinePromo = promoLinePosition === 'inline' ? renderPromo(false) : null;
    const action =
        actionType === 'switcher' ? (
            <Switcher ariaLabel={title} checked={checked} defaultChecked={defaultChecked} onChange={onCheckedChange} disabled={disabled} />
        ) : actionType === 'shevron' ? (
            <button
                type="button"
                className={[
                    'inline-flex h-8 cursor-pointer items-center justify-center border-0 bg-transparent p-0 before:absolute',
                    'focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-base-primary disabled:cursor-default',
                    CHEVRON_CLASS[size],
                ].join(' ')}
                onClick={onAction}
                disabled={disabled}
                aria-label={title}
            >
                <ArrowIcon name="right" size={16} color="currentColor" className="text-text-base-tertiary" />
            </button>
        ) : actionType === 'buttonRight' || belowButton ? (
            <Button size={32} style={buttonStyle} disabled={disabled} onClick={onAction} label={buttonText} />
        ) : null;

    return (
        <div
            className={[
                'box-border grid w-full items-stretch font-sans text-text-base-primary transition-transform duration-150 motion-reduce:transition-none',
                hasLeft ? 'grid-cols-cell-leading gap-x-4' : 'grid-cols-1',
                SIZE_ROOT_CLASS[size],
                state === 'pressed' ? 'scale-92' : '',
                disabled ? 'cell-disabled' : '',
                className,
            ].join(' ')}
        >
            {hasLeft && (
                <div
                    className={[
                        'box-border flex items-center justify-center pl-1',
                        leftSideType === 'icon' && iconSize === 20 ? 'w-6 *:max-h-5 *:max-w-5' : SLOT_CLASS[leftSideType],
                        belowButton ? 'pb-11' : '',
                    ].join(' ')}
                >
                    {leading}
                </div>
            )}
            <div className={`flex min-w-0 flex-col gap-3 px-0 ${CONTENT_CLASS[size]}`}>
                <div className="flex min-w-0 items-center gap-3">
                    <div
                        className={`flex min-w-0 flex-1 flex-col justify-center text-caption font-regular wrap-anywhere ${TEXT_BLOCK_CLASS[size]}`}
                    >
                        {promoLinePosition === 'above' && blockPromo}
                        {subtitle && subtitlePosition === 'above' && <div className={subtitleClass}>{subtitle}</div>}
                        <div className="flex flex-wrap items-baseline gap-x-1 gap-y-0">
                            <span className={TITLE_CLASS[size]}>{title}</span>
                            {inlinePromo && (
                                <>
                                    <span className="text-text-base-secondary" aria-hidden="true">
                                        •
                                    </span>
                                    {inlinePromo}
                                </>
                            )}
                        </div>
                        {promoLinePosition === 'beforeSubtitle' && blockPromo}
                        {subtitle && subtitlePosition === 'below' && <div className={subtitleClass}>{subtitle}</div>}
                        {promoLinePosition === 'below' && blockPromo}
                    </div>
                    {meta && <span className="shrink-0 text-caption whitespace-nowrap text-text-base-secondary">{meta}</span>}
                    {trailingView && <div className="relative z-1 flex shrink-0 items-center">{trailingView}</div>}
                    {!belowButton && action && <div className={`flex shrink-0 justify-center ${CONTROL_CLASS[size]}`}>{action}</div>}
                </div>
                {belowButton && <div className="flex">{action}</div>}
            </div>
            {hasDivider && <div className={`h-px bg-surface-base-selected ${hasLeft ? 'col-start-2' : 'col-start-1'}`} />}
        </div>
    );
};

export const cellMeta = {
    iconSize: { hidden: true },
    trailingView: { hidden: true },
    leftSide: { hidden: true },
    leftSideType: { hidden: true },
    promoIcon: { hidden: true },
    onAction: { hidden: true },
    onCheckedChange: { hidden: true },
    className: { hidden: true },
    subtitle: { hideable: true },
    promoText: { hideable: true },
    promoNote: { hideable: true },
    meta: { hideable: true },
    hasDivider: { hideable: true, label: 'Divider' },
    actionType: { label: 'Action' },
} satisfies PropMeta<CellProps>;

export const cellVariants = [
    {
        name: 'Subscription · promo before subtitle',
        element: (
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
        ),
    },
    {
        name: 'Account · compact icon + avatar',
        element: <Cell title="Аккаунт" iconSize={20} leftSide={<DefaultIcon name="person" size={20} />} trailingView={<Avatar size="athena" letter="Д" />} />,
    },
    {
        name: 'Promo · icon + button',
        element: (
            <Cell
                title="Amediateka"
                subtitle="Фильмы и сериалы со всего мира"
                promoText="7 дней бесплатно"
                promoNote="потом 699 ₽ в месяц"
                leftSide={<DefaultIcon name="catalog" size={32} />}
                actionType="buttonRight"
            />
        ),
    },
    { name: 'Medium · settings', element: <Cell size="medium" style="primary" title="Full HD 1080, Русский" subtitle="Качество видео и язык" /> },
    { name: 'Regular · chevron', element: <Cell size="regular" style="primary" title="Качество загружаемого контента" subtitle="Среднее" /> },
    { name: 'Regular · meta', element: <Cell size="regular" style="primary" title="Удалить всё" meta="2,01 ГБ" actionType="empty" /> },
    { name: 'Regular · switcher', element: <Cell size="regular" style="primary" title="Не выключать экран" subtitle="При загрузке видео" actionType="switcher" defaultChecked /> },
    { name: 'Disabled', element: <Cell style="primary" state="disabled" title="Уведомления" actionType="switcher" /> },
    {
        name: 'Subscription · payment failed',
        element: (
            <Cell
                title="Подписка Иви"
                subtitle="Обновите способ оплаты до 12 декабря"
                promoText="Не удалось продлить"
                promoNote="осталось 3 дня"
                promoVariant="hanoi"
                promoIcon={null}
                promoLinePosition="beforeSubtitle"
            />
        ),
    },
    {
        name: 'Card status · expired',
        element: (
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
        ),
    },
    {
        name: 'Card status · primary',
        element: (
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
        ),
    },
    {
        name: 'Payment method · add new',
        element: (
            <Cell
                size="regular"
                style="primary"
                title="Новая карта"
                subtitle="Или оплата через СБП"
                iconSize={20}
                leftSide={<PaymentIcon name="card_add" size={20} />}
            />
        ),
    },
    {
        name: 'Receipt · amount',
        element: <Cell title="399 ₽" subtitle="Списано 12 ноября" iconSize={20} leftSide={<PaymentIcon name="history" size={20} />} actionType="empty" />,
    },
    {
        name: 'Receipt · total',
        element: <Cell size="regular" title="Итого" actionType="empty" trailingView={<TextBadge appearance="solid" variant="beirut" size="large" label="199 ₽" />} />,
    },
    {
        name: 'Subscription benefit',
        element: <Cell title="Без рекламы" subtitle="Ни до, ни во время просмотра" iconSize={20} leftSide={<AdvantageIcon name="no_ads" size={20} />} actionType="empty" />,
    },
] satisfies ComponentVariants;

const PREVIEW_ACTIONS = ['empty', 'shevron', 'switcher', 'buttonRight', 'buttonDown'] as const;
const PREVIEW_POSITIONS = ['above', 'below', 'inline', 'beforeSubtitle'] as const;
const PREVIEW_STATES = ['idle', 'pressed', 'disabled'] as const;
const PREVIEW_LOOKS = ['transparent', 'primary'] as const;

const Heading = ({ children }: { children: ReactNode }) => (
    <h3 className="m-0 text-body-l font-medium text-text-base-secondary">{children}</h3>
);

const Sample = ({ caption, children }: { caption: string; children: ReactNode }) => (
    <section className="grid min-w-0 content-start gap-3">
        <p className="m-0 text-caption font-regular text-text-base-tertiary wrap-anywhere">{caption}</p>
        {children}
    </section>
);

const Preview = () => {
    const [enabled, setEnabled] = useState(false);
    const [message, setMessage] = useState('');
    const leading = <DefaultIcon name="catalog" size={32} color="currentColor" className="text-text-base-primary" />;
    return (
        <div className="box-border grid w-full gap-8 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <Heading>Cell · App · стили × действия × промо × состояния</Heading>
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
            <Cell title="Аккаунт" iconSize={20} leftSide={<DefaultIcon name="person" size={20} />} trailingView={<Avatar size="athena" letter="Д" />} />
            <section className="grid min-w-0 content-start gap-3">
                <Heading>Medium · настройки</Heading>
                {PREVIEW_STATES.map((state) => (
                    <Cell
                        key={state}
                        size="medium"
                        style="primary"
                        state={state}
                        title="Full HD 1080, Русский"
                        subtitle="Качество видео и язык"
                        onAction={() => setMessage('Настройки загрузки')}
                    />
                ))}
            </section>
            <section className="grid min-w-0 content-start gap-3">
                <Heading>Regular · 15/20 · подпись 13/16</Heading>
                {PREVIEW_STATES.map((state) => (
                    <Cell key={state} size="regular" style="primary" state={state} title="Качество загружаемого контента" subtitle="Среднее" />
                ))}
                <Cell size="regular" style="primary" title="Пин-код" subtitle="Изменить" actionType="empty" />
                <Cell size="regular" style="primary" title="Удалить всё" meta="2,01 ГБ" actionType="empty" />
                {[false, true].map((isChecked) => (
                    <Cell key={String(isChecked)} size="regular" style="primary" title="Не выключать экран" subtitle="При загрузке видео" actionType="switcher" checked={isChecked} />
                ))}
            </section>
            <section className="grid min-w-0 content-start gap-3">
                <Heading>Medium · подпись сверху / снизу · off / on</Heading>
                {(['above', 'below'] as const).flatMap((position) =>
                    [false, true].map((isChecked) => (
                        <Cell
                            key={position + isChecked}
                            size="medium"
                            style="primary"
                            title="Только горизонтальная"
                            subtitle="Ориентация плеера"
                            subtitlePosition={position}
                            actionType="switcher"
                            checked={isChecked}
                        />
                    )),
                )}
            </section>
            {PREVIEW_LOOKS.flatMap((look) =>
                PREVIEW_POSITIONS.map((position) => {
                    const lookProps: Pick<CellProps, 'style'> = { style: look };
                    return (
                        <section key={look + position} className="grid gap-5">
                            <Heading>
                                {look} · promoLinePosition={position}
                            </Heading>
                            {PREVIEW_ACTIONS.map((actionType) => (
                                <div key={actionType} className="grid items-start gap-6 tablet:grid-cols-2">
                                    {PREVIEW_STATES.map((state) => (
                                        <Sample key={state} caption={`${actionType} · ${state}`}>
                                            <Cell
                                                {...lookProps}
                                                title="Amediateka"
                                                subtitle="Фильмы и сериалы со всего мира"
                                                state={state}
                                                actionType={actionType}
                                                promoLinePosition={position}
                                                promoText="7 дней бесплатно"
                                                promoNote="потом 699 ₽ в месяц"
                                                leftSide={leading}
                                                checked={false}
                                                onAction={() => setMessage(actionType)}
                                            />
                                        </Sample>
                                    ))}
                                </div>
                            ))}
                        </section>
                    );
                }),
            )}
            <Heading>Слоты, подписи и разделители</Heading>
            <div className="grid items-start gap-6 tablet:grid-cols-2">
                <Sample caption="Без левого слота, подзаголовка и промо">
                    <Cell title="Покупки" actionType="empty" meta="666 ₽" hasDivider />
                </Sample>
                <Sample caption="Иконка · разделитель · без промо">
                    <Cell title="Каталог" subtitle="Фильмы и сериалы" leftSide={leading} hasDivider />
                </Sample>
                <Sample caption="Avatar из DS">
                    <Cell title="Мой профиль" subtitle="Настроить аккаунт" leftSideType="avatar" leftSide={<Avatar size="esprit" letter="А" />} />
                </Sample>
                <Sample caption="Avatar без size подгоняется под слот">
                    <Cell
                        size="regular"
                        style="primary"
                        title="Анна"
                        subtitle="Основной профиль"
                        leftSideType="avatar"
                        leftSide={<Avatar letter="А" />}
                        actionType="shevron"
                    />
                </Sample>
                <Sample caption="Слот банковской карты · PaymentIcon из DS">
                    <Cell
                        title="Банковская карта"
                        subtitle="•• 1234"
                        leftSideType="bankCard"
                        leftSide={<PaymentIcon name="card" size={32} color="currentColor" className="text-text-base-primary" />}
                        hasDivider
                    />
                </Sample>
                <Sample caption="Промо без иконки, с дополнительным текстом">
                    <Cell title="Подписка Иви" promoText="7 дней бесплатно" promoNote="потом 399 ₽" promoIcon={null} />
                </Sample>
                <Sample caption="Промо · другой цвет и иконка из DS">
                    <Cell
                        title="Подарочный доступ"
                        promoText="Получить подарок"
                        promoVariant="beirut"
                        promoIcon={<PaymentIcon name="gift" size={16} color="currentColor" />}
                        actionType="buttonRight"
                        buttonStyle="primary"
                        buttonText="Открыть"
                    />
                </Sample>
                {(['idle', 'disabled'] as const).flatMap((state) =>
                    [false, true].map((isChecked) => (
                        <Sample key={state + isChecked} caption={`Switcher · ${isChecked ? 'on' : 'off'} · ${state}`}>
                            <Cell title="Уведомления" actionType="switcher" style="primary" state={state} checked={isChecked} />
                        </Sample>
                    )),
                )}
            </div>
            <section className="grid min-w-0 content-start gap-3">
                <Heading>Интерактивный переключатель</Heading>
                <Cell
                    title="Получать уведомления"
                    subtitle="Новости о фильмах и сериалах"
                    actionType="switcher"
                    checked={enabled}
                    onCheckedChange={setEnabled}
                    style="primary"
                    leftSide={leading}
                />
                <p role="status" className="m-0 text-caption font-regular text-text-base-tertiary wrap-anywhere">
                    {message ? 'Нажато: ' + message : enabled ? 'Уведомления включены' : 'Уведомления выключены'}
                </p>
            </section>
        </div>
    );
};

export { Cell };
export { Preview as CellPreview };
