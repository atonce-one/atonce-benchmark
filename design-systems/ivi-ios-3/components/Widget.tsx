import type { ComponentProps, ReactNode } from 'react';
import { Button } from './Button';
import type { Color, ComponentVariants, Multiline, PropMeta, Text } from './types';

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

const PreviewSection = ({ label, children }: { label: Text; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="font-sans text-callout font-medium text-text-base-tertiary">{label}</span>
        {children}
    </div>
);

function buttonStyle(variant: ButtonStyle | undefined): ComponentProps<typeof Button>['style'] {
    if (variant === 'Primary' || variant === 'primary') return 'primary';
    if (variant === 'Secondary' || variant === 'secondaryOverlay') return 'secondaryOverlay';
    return variant ?? 'primary';
}

/**
 * Section. A plate with a title, subtitle and one action button, plus optional content below; not a promo card and not a bare button.
 * The title and the subtitle are the offer. The button is the one action. Children is one short fact under the button, never a form, tabs, or a list. Do not rebuild the title inside children, and do not use Widget as the whole screen.
 * Copy one of these:
 * - Discount — <Widget title="50% на 3 месяца" subtitle="199 ₽ в месяц вместо 399 ₽. Дальше обычная цена." buttonLabel="Получить скидку" buttonVariant="Primary" />.
 * - Pause, one fact under the button — <Widget title="Поставьте на паузу" subtitle="Списаний не будет, история сохранится." buttonLabel="Пауза на 2 месяца" buttonVariant="Secondary">1, 2 или 3 месяца</Widget>.
 * - Bank gift — <Widget title="6 месяцев Иви в подарок" subtitle="Оформите карту и заплатите ей один раз." buttonLabel="Оформить карту" buttonVariant="Primary" />.
 * - Already used — <Widget title="Скидка уже применена" subtitle="Следующее списание 30 ноября." buttonLabel="Недоступно" buttonDisabled />.
 * @labels ivi, section
 */
const Widget = ({ title, subtitle, buttonLabel, buttonVariant, buttonDisabled, config, userId, onAction, children }: WidgetProps) => {
    const configButton = config?.button;
    const heading = title ?? config?.title;
    const text = subtitle ?? config?.subtitle;
    const button = {
        ...configButton,
        label: buttonLabel ?? configButton?.label,
        variant: buttonVariant ?? configButton?.variant,
        disabled: buttonDisabled ?? configButton?.disabled,
    };

    const handleClick = () => {
        onAction?.({ userId, action: 'click', ts: Date.now() });
        button.onClick?.();
    };

    return (
        <section className="mt-4 rounded-lg bg-surface-base-plate p-4 font-sans text-text-base-primary">
            {(heading || text) && (
                <div className="flex flex-col gap-1">
                    {heading && <h2 className="text-title-s font-bold">{heading}</h2>}
                    {text && <p className="whitespace-pre-line text-callout font-regular text-text-base-secondary">{text}</p>}
                </div>
            )}
            <div className={heading || text ? 'mt-4' : undefined}>
                <Button
                    style={buttonStyle(button.variant)}
                    size={48}
                    fullWidth
                    disabled={button.disabled}
                    onClick={handleClick}
                    label={button.label}
                />
            </div>
            {children && (
                <div className="mt-4 border-t border-border-overlay-medium pt-4 text-callout text-text-base-secondary">{children}</div>
            )}
        </section>
    );
};

export const widgetMeta = {
    config: { hidden: true },
    userId: { hidden: true },
    onAction: { hidden: true },
    children: { hidden: true },
    subtitle: { hideable: true },
    accentColor: { hideable: true },
    buttonDisabled: { hidden: true },
} satisfies PropMeta<WidgetProps>;

export const widgetVariants = [
    {
        name: 'Discount',
        element: (
            <Widget
                title="50% на 3 месяца"
                subtitle="199 ₽ в месяц вместо 399 ₽. Дальше обычная цена."
                buttonLabel="Получить скидку"
                buttonVariant="Primary"
            />
        ),
    },
    {
        name: 'Pause, one fact under the button',
        element: (
            <Widget
                title="Поставьте на паузу"
                subtitle="Списаний не будет, история сохранится."
                buttonLabel="Пауза на 2 месяца"
                buttonVariant="Secondary"
            >
                1, 2 или 3 месяца
            </Widget>
        ),
    },
    {
        name: 'Bank gift',
        element: (
            <Widget
                title="6 месяцев Иви в подарок"
                subtitle="Оформите карту и заплатите ей один раз."
                buttonLabel="Оформить карту"
                buttonVariant="Primary"
            />
        ),
    },
    {
        name: 'Already used',
        element: (
            <Widget
                title="Скидка уже применена"
                subtitle="Следующее списание 30 ноября."
                buttonLabel="Недоступно"
                buttonDisabled
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-6">
        <PreviewSection label="Discount">
            <Widget
                title="50% на 3 месяца"
                subtitle="199 ₽ в месяц вместо 399 ₽. Дальше обычная цена."
                buttonLabel="Получить скидку"
                buttonVariant="Primary"
            />
        </PreviewSection>
        <PreviewSection label="Pause, one fact under the button">
            <Widget
                title="Поставьте на паузу"
                subtitle="Списаний не будет, история сохранится."
                buttonLabel="Пауза на 2 месяца"
                buttonVariant="Secondary"
            >
                1, 2 или 3 месяца
            </Widget>
        </PreviewSection>
        <PreviewSection label="Bank gift">
            <Widget
                title="6 месяцев Иви в подарок"
                subtitle="Оформите карту и заплатите ей один раз."
                buttonLabel="Оформить карту"
                buttonVariant="Primary"
            />
        </PreviewSection>
        <PreviewSection label="Already used">
            <Widget
                title="Скидка уже применена"
                subtitle="Следующее списание 30 ноября."
                buttonLabel="Недоступно"
                buttonDisabled
            />
        </PreviewSection>
    </div>
);

export { Widget };
export { Preview as WidgetPreview };
