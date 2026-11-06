import { useState } from 'react';
import type { ReactNode } from 'react';
import { Button } from './Button';
import { TextBadge } from './TextBadge';
import { DefaultIcon } from './DefaultIcon';
import { SymbolIcon } from './SymbolIcon';
import { OtherIcon } from './OtherIcon';
import type { ComponentVariants, Multiline, PropMeta, Text } from './types';

type SubscriptionPackStyle = 'base' | 'sale' | 'success' | 'billing' | 'frozen';

type SubscriptionPackProps = {
    price?: Text;
    meta?: Text;
    subtitle?: Multiline;
    outlined?: boolean;
    style?: SubscriptionPackStyle;
    status?: 'selected' | 'unselected';
    defaultSelected?: boolean;
    state?: 'idle' | 'pressed';
    statusText?: Text;
    hasInfoBadge?: boolean;
    hasMeta?: boolean;
    hasSecondaryText?: boolean;
    onSelect?: (selected: boolean) => void;
    onInfoClick?: () => void;
    disabled?: boolean;
    className?: Text;
};

const GLOW_CLASS =
    'before:pointer-events-none before:absolute before:-bottom-8 before:-left-2.5 before:-z-1 before:h-subscription-pack-glow-h before:w-subscription-pack-glow-w before:rounded-subscription-pack-glow before:opacity-22 before:blur-subscription-pack-glow';

// Status styles carry a tone: a blurred glow at the bottom and the ring colour when selected.
const TONE_CLASS: Record<SubscriptionPackStyle, string> = {
    base: '',
    sale: '',
    success: `${GLOW_CLASS} before:bg-subscription-pack-tone-success`,
    billing: `${GLOW_CLASS} before:bg-subscription-pack-tone-billing`,
    frozen: `${GLOW_CLASS} before:bg-subscription-pack-tone-frozen`,
};

const SELECTED_RING_CLASS: Record<SubscriptionPackStyle, string> = {
    base: 'inset-ring inset-ring-subscription-pack-ring-selected',
    sale: 'inset-ring inset-ring-subscription-pack-ring-selected',
    success: 'inset-ring inset-ring-subscription-pack-tone-success',
    billing: 'inset-ring inset-ring-subscription-pack-tone-billing',
    frozen: 'inset-ring inset-ring-subscription-pack-tone-frozen',
};

const LABELS: Record<SubscriptionPackStyle, string> = {
    base: '',
    sale: 'скидка 25%',
    success: 'активна',
    billing: 'не продлена',
    frozen: 'заморожена',
};

const BADGE_VARIANTS = {
    base: 'sofia',
    sale: 'rome',
    success: 'beirut',
    billing: 'hanoi',
    frozen: 'alexandria',
} as const;

const STATUS_ICONS: Record<SubscriptionPackStyle, ReactNode> = {
    base: undefined,
    sale: undefined,
    success: <SymbolIcon name="success_fill" size={12} color="currentColor" />,
    billing: <SymbolIcon name="warning" size={12} color="currentColor" />,
    frozen: <OtherIcon name="snowflake" size={12} color="currentColor" />,
};

/**
 * Part, not a section. One compact tariff: price, two lines of copy and a subscription state; not the rail of tariffs.
 * SubscriptionPlanPicker places these in a row. Do not pick the whole row and its shared button.
 * Copy one of these:
 * - Base · selected — <SubscriptionPack status="selected" />.
 * - Base · unselected — <SubscriptionPack status="unselected" />.
 * - Sale · outlined — <SubscriptionPack outlined style="sale" status="unselected" />.
 * - Success · selected — <SubscriptionPack style="success" status="selected" />.
 * - Billing — <SubscriptionPack style="billing" status="unselected" />.
 * - Frozen · selected — <SubscriptionPack style="frozen" status="selected" />.
 * - Disabled — <SubscriptionPack style="sale" status="selected" disabled />.
 * @labels ivi, component
 */
const SubscriptionPack = ({
    outlined = false,
    price = '399 ₽',
    meta = 'в месяц',
    subtitle = 'списаний не будет, пока не смотришь',
    style = 'base',
    status,
    defaultSelected = false,
    state = 'idle',
    statusText,
    hasInfoBadge = true,
    hasMeta = true,
    hasSecondaryText = true,
    onSelect,
    onInfoClick,
    disabled = false,
    className = '',
}: SubscriptionPackProps) => {
    const [internalSelected, setInternalSelected] = useState(defaultSelected);
    const selected = status !== undefined ? status === 'selected' : internalSelected;
    const showInfo = selected && hasInfoBadge;
    const ringClass = selected
        ? SELECTED_RING_CLASS[style]
        : outlined
          ? 'inset-ring inset-ring-border-overlay-medium'
          : '';
    return (
        <div
            className={[
                'relative isolate flex min-h-subscription-pack-min-h w-subscription-pack min-w-subscription-pack-min flex-col gap-0.5 overflow-hidden rounded-lg px-3 pt-2.5 pb-2 font-sans text-text-base-primary transition-transform duration-150 subscription-pack-press motion-reduce:transition-none',
                selected ? 'bg-surface-base-selected' : 'bg-surface-base-plate',
                ringClass,
                TONE_CLASS[style],
                disabled && 'opacity-48',
                state === 'pressed' && !disabled && 'scale-92',
                className,
            ]
                .filter(Boolean)
                .join(' ')}
        >
            <button
                type="button"
                className="absolute inset-0 z-1 size-full cursor-pointer rounded-lg border-0 bg-transparent focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-text-base-primary disabled:cursor-default"
                disabled={disabled}
                aria-pressed={selected}
                aria-label={[price, hasMeta && meta, hasSecondaryText && subtitle, statusText ?? LABELS[style]]
                    .filter(Boolean)
                    .join(', ')}
                onClick={() => {
                    if (disabled) return;
                    if (status === undefined) setInternalSelected(!selected);
                    onSelect?.(!selected);
                }}
            />
            <div className={`flex min-w-0 items-baseline gap-0.5 ${showInfo ? 'pr-4' : ''}`}>
                <span className="shrink-0 text-body-l leading-subscription-pack-price font-bold whitespace-nowrap">{price}</span>
                {hasMeta && (
                    <span className="min-w-0 truncate text-caption font-regular text-text-base-secondary">{meta}</span>
                )}
            </div>
            {showInfo && (
                <div className="absolute top-2.5 right-3 z-2 flex h-6 w-3 items-center justify-center *:shrink-0 *:disabled:opacity-100">
                    {onInfoClick ? (
                        <Button
                            size={24}
                            style="tertiary"
                            assetOnly
                            assetSize="xsmall"
                            leftSide={<DefaultIcon name="about" size={12} color="currentColor" className="text-text-base-secondary" />}
                            onClick={onInfoClick}
                            disabled={disabled}
                            ariaLabel="Информация о тарифе"
                        />
                    ) : (
                        <span aria-hidden="true">
                            <DefaultIcon name="about" size={12} color="currentColor" className="text-text-base-secondary" />
                        </span>
                    )}
                </div>
            )}
            {hasSecondaryText && (
                <div className="line-clamp-2 text-caption font-regular wrap-anywhere whitespace-pre-line text-text-base-secondary">
                    {subtitle}
                </div>
            )}
            {style !== 'base' && (
                <div className="mt-auto pt-2">
                    <TextBadge
                        appearance="text"
                        variant={BADGE_VARIANTS[style]}
                        size="medium"
                        icon={STATUS_ICONS[style]}
                        label={statusText ?? LABELS[style]}
                    />
                </div>
            )}
        </div>
    );
};

export const subscriptionPackMeta = {
    onSelect: { hidden: true },
    onInfoClick: { hidden: true },
    className: { hidden: true },
    hasInfoBadge: { hidden: true },
    hasMeta: { hidden: true },
    hasSecondaryText: { hidden: true },
    defaultSelected: { hidden: true },
    statusText: { hideable: true, label: 'Status' },
    meta: { hideable: true, label: 'Period' },
    subtitle: { hideable: true, label: 'Description' },
    outlined: { label: 'Outline' },
} satisfies PropMeta<SubscriptionPackProps>;

export const subscriptionPackVariants = [
    { name: 'Base · selected', element: <SubscriptionPack status="selected" /> },
    { name: 'Base · unselected', element: <SubscriptionPack status="unselected" /> },
    {
        name: 'Sale · outlined',
        element: <SubscriptionPack outlined style="sale" status="unselected" price="249 ₽" subtitle={'при оплате\n2990 ₽ ежегодно'} />,
    },
    { name: 'Success · selected', element: <SubscriptionPack style="success" status="selected" subtitle="продлится 30 ноября" /> },
    { name: 'Billing', element: <SubscriptionPack style="billing" status="unselected" subtitle="Проверь способ оплаты" /> },
    { name: 'Frozen · selected', element: <SubscriptionPack style="frozen" status="selected" subtitle="Списаний не будет" /> },
    { name: 'Pressed', element: <SubscriptionPack status="selected" state="pressed" /> },
    { name: 'Disabled', element: <SubscriptionPack style="sale" status="selected" disabled /> },
] satisfies ComponentVariants;

const PREVIEW_STYLES: SubscriptionPackStyle[] = ['base', 'sale', 'success', 'billing', 'frozen'];
const PREVIEW_STATES = ['idle', 'pressed'] as const;
const PREVIEW_STATUSES = ['unselected', 'selected'] as const;

const PreviewHeading = ({ children }: { children: ReactNode }) => (
    <h3 className="m-0 text-body-l font-medium text-text-base-secondary">{children}</h3>
);

const PreviewSample = ({ label, previewCase, children }: { label: Text; previewCase: Text; children: ReactNode }) => (
    <section className="grid min-w-0 content-start gap-3" data-preview-case={previewCase}>
        <p className="m-0 text-caption font-regular wrap-anywhere text-text-base-tertiary">{label}</p>
        {children}
    </section>
);

const PREVIEW_GRID = 'grid items-start gap-6 tablet:grid-cols-4';

const Preview = () => {
    const [selected, setSelected] = useState(0);
    const [message, setMessage] = useState('');
    return (
        <div className="grid gap-8 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <PreviewHeading>SubscriptionPack · App · 20 вариантов Figma</PreviewHeading>
            {PREVIEW_STYLES.map((style) => (
                <section key={style} className="grid gap-5">
                    <PreviewHeading>{style}</PreviewHeading>
                    <div className={PREVIEW_GRID}>
                        {PREVIEW_STATES.flatMap((state) =>
                            PREVIEW_STATUSES.map((status) => (
                                <PreviewSample key={state + status} label={`${status} · ${state}`} previewCase={[style, status, state].join('/')}>
                                    <SubscriptionPack style={style} state={state} status={status} />
                                </PreviewSample>
                            )),
                        )}
                    </div>
                </section>
            ))}
            <PreviewHeading>Нейтральный контур</PreviewHeading>
            <SubscriptionPack outlined style="sale" subtitle={'при оплате\n2990 ₽ ежегодно'} />
            <PreviewHeading>Disabled · каждый стиль и выбор</PreviewHeading>
            <div className={PREVIEW_GRID}>
                {PREVIEW_STYLES.flatMap((style) =>
                    PREVIEW_STATUSES.map((status) => (
                        <PreviewSample
                            key={style + status}
                            label={`${style} · ${status} · disabled`}
                            previewCase={[style, status, 'disabled'].join('/')}
                        >
                            <SubscriptionPack style={style} status={status} disabled />
                        </PreviewSample>
                    )),
                )}
            </div>
            <PreviewHeading>Info · meta · secondaryText — все комбинации</PreviewHeading>
            <div className={PREVIEW_GRID}>
                {[false, true].flatMap((hasInfoBadge) =>
                    [false, true].flatMap((hasMeta) =>
                        [false, true].map((hasSecondaryText) => (
                            <PreviewSample
                                key={[hasInfoBadge, hasMeta, hasSecondaryText].join('-')}
                                label={`info=${hasInfoBadge} · meta=${hasMeta} · text=${hasSecondaryText}`}
                                previewCase={'slots/' + [hasInfoBadge, hasMeta, hasSecondaryText].join('/')}
                            >
                                <SubscriptionPack
                                    status="selected"
                                    hasInfoBadge={hasInfoBadge}
                                    hasMeta={hasMeta}
                                    hasSecondaryText={hasSecondaryText}
                                    onInfoClick={() => setMessage('Информация о тарифе')}
                                />
                            </PreviewSample>
                        )),
                    ),
                )}
            </div>
            <PreviewHeading>Интерактивный выбор</PreviewHeading>
            <div className={PREVIEW_GRID}>
                <SubscriptionPack price="399 ₽" status={selected === 0 ? 'selected' : 'unselected'} onSelect={() => setSelected(0)} />
                <SubscriptionPack
                    price="2 990 ₽"
                    meta="в год"
                    style="sale"
                    statusText="выгоднее на год"
                    status={selected === 1 ? 'selected' : 'unselected'}
                    onSelect={() => setSelected(1)}
                />
            </div>
            <p role="status" className="m-0 text-caption font-regular text-text-base-tertiary">
                {message || 'Выбран тариф: ' + (selected + 1)}
            </p>
        </div>
    );
};

export type { SubscriptionPackProps };
export { SubscriptionPack };
export { Preview as SubscriptionPackPreview };
