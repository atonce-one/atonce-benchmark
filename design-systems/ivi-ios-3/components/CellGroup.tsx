import { Children, Fragment, cloneElement, isValidElement, useState } from 'react';
import type { ComponentProps, ReactElement, ReactNode } from 'react';
import { Section } from './Section';
import { BlockHeader } from './BlockHeader';
import { Cell } from './Cell';
import { Button } from './Button';
import { SubscriptionBadge } from './SubscriptionBadge';
import { DefaultIcon } from './DefaultIcon';
import { PaymentIcon } from './PaymentIcon';
import { GenreIcon } from './GenreIcon';
import { ListIcon } from './ListIcon';
import { ArrowIcon } from './ArrowIcon';
import { SymbolIcon } from './SymbolIcon';
import { AdvantageIcon } from './AdvantageIcon';
import { OtherIcon } from './OtherIcon';
import { DeviceIcon } from './DeviceIcon';
import type { Color, ComponentVariants, PropMeta, Range, Text } from './types';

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

const APPEARANCE_CLASS: Record<NonNullable<CellGroupProps['appearance']>, string> = {
    plate: 'bg-surface-base-plate',
    outlined: 'bg-surface-base-plate inset-ring inset-ring-border-overlay-medium',
    transparent: 'bg-transparent',
};

const TINTABLE_ICONS: unknown[] = [DefaultIcon, PaymentIcon, GenreIcon, ListIcon, ArrowIcon, SymbolIcon, AdvantageIcon, OtherIcon, DeviceIcon];

const tintedClassName = (className: string | undefined) =>
    [...(className ?? '').split(' ').filter((name) => name && !/^text-/.test(name)), 'text-icon-base-tertiary'].join(' ');

const tintLeadingIcons = (nodes: ReactNode): ReactNode =>
    Children.map(nodes, (node) => {
        if (!isValidElement(node)) return node;
        if (node.type === Fragment) {
            const fragment = node as ReactElement<{ children?: ReactNode }>;
            return cloneElement(fragment, {}, tintLeadingIcons(fragment.props.children));
        }
        if (node.type !== Cell) return node;
        const cell = node as ReactElement<ComponentProps<typeof Cell>>;
        const leading = cell.props.leftSide;
        if (!isValidElement<{ color?: Color; className?: string }>(leading)) return node;
        if (!TINTABLE_ICONS.includes(leading.type)) return node;
        return cloneElement(cell, {
            leftSide: cloneElement(leading, { color: 'currentColor', className: tintedClassName(leading.props.className) }),
        });
    });

/**
 * Section. A rounded panel of list rows with an optional heading and footer; not one row.
 * A settings or payment block made of several Cell rows. Do not pick one cell instead of the panel.
 * Every Cell in one group uses the same leading slot. Either every row has a leftSide icon, or none do. An icon on a single row is invalid. In a payment-method list every icon is PaymentIcon size 20 with iconSize 20. Do not use leftSideType="bankCard": that slot is 68px wide. Do not mark the chosen row with TextBadge.
 * Copy one of these:
 * - Plate · payment — <CellGroup />.
 * - Outlined · payment — <CellGroup appearance="outlined" />.
 * - Without icons — <CellGroup title="Без иконок" spacingBottom={0}><Cell title="Получать уведомления" actionType="switcher" hasDivider /><Cell title="Рекомендации" subtitle="Фильмы и сериалы на ваш вкус" state="disabled" /></CellGroup>.
 * - Subscription · footer button — <CellGroup density="subscription" footerInset="text" footer={<Button size={32} style="lightOverlay" />} />.
 * - Subscription · error title inside — <CellGroup density="subscription" titlePlacement="inside" titleTone="error" />.
 * - Subscription · outlined offers — <CellGroup density="subscription" appearance="outlined" />.
 * @labels ivi, section
 */
const CellGroup = ({
    title, appearance = 'plate', density = 'default', titlePlacement = 'outside', titleTone = 'default', footer, footerInset = 'none', children,
    spacingTop = 0, spacingBottom = 10, sidePadding = 'None', gap = 'Tight', className = '', background, backgroundColor, ariaLabelledBy,
}: CellGroupProps) => (
    <Section
        spacingTop={spacingTop}
        spacingBottom={spacingBottom}
        sidePadding={sidePadding}
        gap={gap}
        className={className}
        background={background}
        backgroundColor={backgroundColor}
        ariaLabelledBy={ariaLabelledBy}
    >
        {title && titlePlacement === 'outside' && (
            <div className="min-w-0 px-3">
                <BlockHeader header={title} size="group" />
            </div>
        )}
        <div
            className={[
                'box-border flex min-w-0 flex-col px-3',
                APPEARANCE_CLASS[appearance],
                density === 'subscription' ? 'rounded-cell-group-subscription py-2' : 'rounded-lg',
            ].join(' ')}
        >
            {title && titlePlacement === 'inside' && (
                <div className={`min-w-0 py-2 ${titleTone === 'error' ? 'cell-group-error-title' : ''}`}>
                    <BlockHeader header={title} size="section" />
                </div>
            )}
            {tintLeadingIcons(children)}
            {footer && <div className={`flex pt-2 pb-3 ${footerInset === 'text' ? 'pl-10' : ''}`}>{footer}</div>}
        </div>
    </Section>
);

export const cellGroupMeta = {
    children: { hidden: true },
    footer: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
    title: { hideable: true },
    backgroundColor: { hideable: true, label: 'Custom colour' },
} satisfies PropMeta<CellGroupProps>;

export const cellGroupVariants = [
    {
        name: 'Plate · payment',
        element: (
            <CellGroup title="Оплата" spacingBottom={0}>
                <Cell title="Личный счёт" meta="128 ₽" leftSide={<PaymentIcon name="payment" size={20} />} hasDivider />
                <Cell title="Способы оплаты" leftSide={<PaymentIcon name="card" size={20} />} />
            </CellGroup>
        ),
    },
    {
        name: 'Outlined · payment',
        element: (
            <CellGroup title="Оплата" appearance="outlined" spacingBottom={0}>
                <Cell title="Личный счёт" meta="128 ₽" leftSide={<PaymentIcon name="payment" size={20} />} hasDivider />
                <Cell title="Способы оплаты" leftSide={<PaymentIcon name="card" size={20} />} />
            </CellGroup>
        ),
    },
    {
        name: 'Tinted icons',
        element: (
            <CellGroup title="Иконки · белый 56%" spacingBottom={0}>
                <Cell title="Уведомления" iconSize={20} leftSide={<DefaultIcon name="pull" size={20} />} hasDivider />
                <Cell title="Семья" iconSize={20} leftSide={<GenreIcon name="family" size={24} />} hasDivider />
                <Cell title="Чеки" iconSize={20} leftSide={<ListIcon name="invoice" size={20} />} hasDivider />
                <Cell title="Телевизор" iconSize={20} leftSide={<DeviceIcon name="smart_tv" size={20} />} hasDivider />
                <Cell title="Фильмы и сериалы" leftSide={<OtherIcon name="popcorn" size={32} />} />
            </CellGroup>
        ),
    },
    {
        name: 'Without icons',
        element: (
            <CellGroup title="Без иконок" spacingBottom={0}>
                <Cell title="Получать уведомления" actionType="switcher" hasDivider />
                <Cell title="Рекомендации" subtitle="Фильмы и сериалы на ваш вкус" state="disabled" />
            </CellGroup>
        ),
    },
    {
        name: 'Subscription · footer button',
        element: (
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
        ),
    },
    {
        name: 'Subscription · error title inside',
        element: (
            <CellGroup density="subscription" title="Недоступно" titlePlacement="inside" titleTone="error" spacingBottom={0}>
                <Cell title="Музыка и книги" iconSize={20} leftSide={<GenreIcon name="music" size={24} />} />
            </CellGroup>
        ),
    },
    {
        name: 'Subscription · outlined offers',
        element: (
            <CellGroup density="subscription" appearance="outlined" spacingBottom={0}>
                <Cell
                    title="Культовое зарубежное кино с Амедиатекой"
                    actionType="buttonDown"
                    buttonText="Подключить бесплатно"
                    leftSide={<SubscriptionBadge brand="amediateka" style="azom" size="okita" />}
                />
                <Cell title="Безлимитный Иви × МегаФон" actionType="buttonDown" leftSide={<OtherIcon name="sim_megafon" size={32} />} />
            </CellGroup>
        ),
    },
] satisfies ComponentVariants;

const PREVIEW_APPEARANCES = ['plate', 'outlined', 'transparent'] as const;

const Preview = () => {
    const [enabled, setEnabled] = useState(false);
    return (
        <div className="box-border grid w-full gap-6 bg-surface-base-page p-6 font-sans">
            {PREVIEW_APPEARANCES.map((appearance) => (
                <CellGroup key={appearance} title={'Оплата · ' + appearance} appearance={appearance} spacingBottom={0}>
                    <Cell title="Личный счёт" meta="128 ₽" leftSide={<PaymentIcon name="payment" size={20} />} hasDivider />
                    <Cell title="Способы оплаты" leftSide={<PaymentIcon name="card" size={20} />} />
                </CellGroup>
            ))}
            <CellGroup title="Иконки · белый 56%" spacingBottom={0}>
                <Cell
                    title="Уведомления"
                    iconSize={20}
                    leftSide={<DefaultIcon name="pull" size={20} color="currentColor" className="text-text-base-primary" />}
                    hasDivider
                />
                <Cell title="Семья" iconSize={20} leftSide={<GenreIcon name="family" size={24} />} hasDivider />
                <Cell title="Чеки" iconSize={20} leftSide={<ListIcon name="invoice" size={20} />} hasDivider />
                <Cell title="Телевизор" iconSize={20} leftSide={<DeviceIcon name="smart_tv" size={20} />} hasDivider />
                <Cell title="Фильмы и сериалы" leftSide={<OtherIcon name="popcorn" size={32} />} />
            </CellGroup>
            <CellGroup title="Без иконок" spacingBottom={0}>
                <Cell title="Получать уведомления" actionType="switcher" checked={enabled} onCheckedChange={setEnabled} hasDivider />
                <Cell title="Рекомендации" subtitle="Фильмы и сериалы на ваш вкус" state="disabled" />
            </CellGroup>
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
            <CellGroup density="subscription" title="Недоступно" titlePlacement="inside" titleTone="error" spacingBottom={0}>
                <Cell title="Музыка и книги" iconSize={20} leftSide={<GenreIcon name="music" size={24} />} />
            </CellGroup>
            <CellGroup density="subscription" appearance="outlined" spacingBottom={0}>
                <Cell
                    title="Культовое зарубежное кино с Амедиатекой"
                    actionType="buttonDown"
                    buttonText="Подключить бесплатно"
                    leftSide={<SubscriptionBadge brand="amediateka" style="azom" size="okita" />}
                />
                <Cell title="Безлимитный Иви × МегаФон" actionType="buttonDown" leftSide={<OtherIcon name="sim_megafon" size={32} />} />
            </CellGroup>
            <CellGroup spacingBottom={0}>
                <Cell title="О сервисе" leftSide={<DefaultIcon name="about" size={20} />} />
            </CellGroup>
            <CellGroup title="Длинные подписи" spacingBottom={0}>
                <Cell
                    title="Культовое зарубежное кино с Амедиатекой"
                    subtitle="Премиальный зарубежный контент недоступный в других подписках"
                    promoText="7 дней бесплатно"
                    promoNote="потом 699 ₽ в месяц"
                    actionType="buttonDown"
                />
            </CellGroup>
        </div>
    );
};

export { CellGroup };
export { Preview as CellGroupPreview };
