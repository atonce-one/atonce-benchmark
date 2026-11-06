import type { ReactNode } from 'react';
import { OtherIcon } from './OtherIcon';
import { DefaultIcon } from './DefaultIcon';
import { ContentTypeIcon } from './ContentTypeIcon';
import type { ComponentVariants, PropMeta, Text } from './types';

type TextBadgeAppearance = 'solid' | 'text' | 'promo';
type TextBadgeSize = 'small' | 'klemud' | 'medium' | 'large';
type TextBadgeVariant = 'beirut' | 'madrid' | 'hanoi' | 'alexandria' | 'york' | 'rome' | 'dublin' | 'osaka' | 'shendi' | 'sofia' | 'rolin';

type TextBadgeProps = {
    appearance?: TextBadgeAppearance;
    decoration?: 'none' | 'laurel';
    icon?: ReactNode;
    label?: Text;
    children?: ReactNode;
    size?: TextBadgeSize;
    variant?: TextBadgeVariant;
    hasShadow?: boolean;
    hasIcon?: boolean;
    className?: Text;
    rounding?: 'base' | 'square';
    paddingX?: 'base' | 'narrow';
};

const TEXT_SIZE_CLASS: Record<TextBadgeSize, string> = {
    small: 'text-micro',
    klemud: 'text-micro',
    medium: 'text-caption',
    large: 'text-body',
};

const PADDING_Y_CLASS: Record<TextBadgeSize, string> = {
    small: 'py-0.5',
    klemud: 'py-0.5',
    medium: 'py-0.5',
    large: 'py-1',
};

const PADDING_X_CLASS: Record<TextBadgeSize, string> = {
    small: 'px-1.5',
    klemud: 'px-1.5',
    medium: 'px-2',
    large: 'px-2.5',
};

const SOLID_CLASS: Record<TextBadgeVariant, string> = {
    beirut: 'bg-badge-beirut text-text-base-primary',
    madrid: 'bg-badge-madrid text-text-base-primary',
    hanoi: 'bg-badge-hanoi text-text-base-primary',
    alexandria: 'bg-badge-alexandria text-text-base-primary',
    york: 'bg-badge-york text-text-base-primary',
    rome: 'bg-transparent text-badge-rome',
    dublin: 'bg-badge-dublin text-text-base-primary',
    osaka: 'bg-badge-osaka text-text-base-primary',
    shendi: 'bg-transparent text-badge-shendi',
    sofia: 'bg-surface-base-plate text-text-base-primary-strong',
    rolin: 'bg-surface-base-selected text-text-base-primary',
};

// Text-only labels keep the variant hue as the text colour.
const TEXT_COLOR_CLASS: Record<TextBadgeVariant, string> = {
    beirut: 'text-badge-beirut',
    madrid: 'text-badge-madrid',
    hanoi: 'text-badge-hanoi',
    alexandria: 'text-badge-alexandria',
    york: 'text-badge-york',
    rome: 'text-badge-rome',
    dublin: 'text-badge-dublin',
    osaka: 'text-text-base-secondary',
    shendi: 'text-badge-shendi',
    sofia: 'text-text-base-secondary',
    rolin: 'text-text-base-secondary',
};

const SHADOW_CLASS: Partial<Record<TextBadgeVariant, string>> = {
    beirut: 'shadow-badge-beirut',
    madrid: 'shadow-badge-madrid',
    hanoi: 'shadow-badge-hanoi',
    alexandria: 'shadow-badge-alexandria',
    york: 'shadow-badge-york',
};

/**
 * Part, not a section. A tiny colored text pill for a status or label on another component; not an age icon and not a button.
 * It sits on a poster, in a cell or on the player. Do not confuse it with the age pictogram or with a button.
 * Copy one of these:
 * - Beirut · medium — <TextBadge variant="beirut" />.
 * - Madrid · large with icon — <TextBadge variant="madrid" size="large" hasIcon />.
 * - York · small — <TextBadge variant="york" size="small" />.
 * - Alexandria · glow — <TextBadge variant="alexandria" hasShadow />.
 * - Promo tab — <TextBadge appearance="promo" variant="madrid" />.
 * - Text · laurel — <TextBadge appearance="text" variant="beirut" decoration="laurel" />.
 * - Square · rolin — <TextBadge variant="rolin" rounding="square" />.
 * @labels ivi, component
 */
const TextBadge = ({
    children,
    label,
    size = 'medium',
    variant = 'beirut',
    hasShadow = false,
    hasIcon = false,
    className = '',
    rounding = 'base',
    paddingX = 'base',
    appearance = 'solid',
    decoration = 'none',
    icon,
}: TextBadgeProps) => {
    const shape =
        appearance === 'text'
            ? `rounded-none p-0 font-medium ${TEXT_SIZE_CLASS[size]}`
            : appearance === 'promo'
              ? 'h-5 rounded-t-none rounded-b-badge-promo px-3 py-1 text-micro font-bold backdrop-blur-badge-promo'
              : [
                    'font-medium',
                    TEXT_SIZE_CLASS[size],
                    PADDING_Y_CLASS[size],
                    paddingX === 'narrow' ? 'px-1.5' : PADDING_X_CLASS[size],
                    rounding === 'square' || variant === 'rolin' ? 'rounded-sm' : 'rounded-badge',
                ].join(' ');
    const colors = appearance === 'text' ? TEXT_COLOR_CLASS[variant] : SOLID_CLASS[variant];
    const shadow = hasShadow && appearance !== 'text' ? (SHADOW_CLASS[variant] ?? '') : '';

    return (
        <span
            className={[
                'inline-flex w-fit max-w-full flex-none items-center whitespace-nowrap font-sans',
                decoration === 'laurel' ? 'gap-0.5' : 'gap-1',
                shape,
                colors,
                shadow,
                className,
            ].join(' ')}
        >
            {decoration === 'laurel' && (
                <span className="inline-flex h-4 w-3 shrink-0 -scale-x-100 items-center justify-center" aria-hidden="true">
                    <DefaultIcon name="wreath_right" size={16} color="currentColor" />
                </span>
            )}
            {icon ? (
                <span className="inline-flex flex-none items-center justify-center" aria-hidden="true">
                    {icon}
                </span>
            ) : (
                hasIcon && (
                    <span
                        className={`inline-flex shrink-0 items-center justify-center *:size-full ${size === 'large' ? 'h-4 w-3' : 'h-3 w-badge-icon'}`}
                        aria-hidden="true"
                    >
                        <OtherIcon name="flash_solid" size={size === 'large' ? 16 : 12} color="currentColor" />
                    </span>
                )
            )}
            {label ?? children}
            {decoration === 'laurel' && (
                <span className="inline-flex h-4 w-3 shrink-0 items-center justify-center" aria-hidden="true">
                    <DefaultIcon name="wreath_right" size={16} color="currentColor" />
                </span>
            )}
        </span>
    );
};

export const textBadgeMeta = {
    className: { hidden: true },
    icon: { hidden: true },
    children: { hidden: true },
    hasShadow: { hidden: true },
    hasIcon: { hidden: true },
    label: { hideable: true },
} satisfies PropMeta<TextBadgeProps>;

export const textBadgeVariants = [
    { name: 'Beirut · medium', element: <TextBadge variant="beirut" label="Новинка" /> },
    { name: 'Madrid · large with icon', element: <TextBadge variant="madrid" size="large" hasIcon label="Премьера" /> },
    { name: 'York · small', element: <TextBadge variant="york" size="small" label="HDR" /> },
    { name: 'Alexandria · glow', element: <TextBadge variant="alexandria" hasShadow label="4K" /> },
    { name: 'Promo tab', element: <TextBadge appearance="promo" variant="madrid" label="СЕРИАЛ ИВИ" /> },
    { name: 'Text · laurel', element: <TextBadge appearance="text" variant="beirut" decoration="laurel" label="8,5" /> },
    { name: 'Square · rolin', element: <TextBadge variant="rolin" rounding="square" label="Скоро" /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-weak-plate p-6">
        <div className="flex flex-col gap-3">
            <span className="font-sans text-callout leading-preview-label font-medium text-text-base-secondary">Variants</span>
            <div className="flex flex-wrap items-center gap-2">
                <TextBadge variant="beirut">beirut</TextBadge>
                <TextBadge variant="madrid">madrid</TextBadge>
                <TextBadge variant="hanoi">hanoi</TextBadge>
                <TextBadge variant="alexandria">alexandria</TextBadge>
                <TextBadge variant="york">york</TextBadge>
                <TextBadge variant="dublin">dublin</TextBadge>
            </div>
            <div className="flex flex-wrap items-center gap-2">
                <TextBadge variant="rome">rome</TextBadge>
                <TextBadge variant="osaka">osaka</TextBadge>
                <TextBadge variant="shendi">shendi</TextBadge>
                <TextBadge variant="sofia">sofia</TextBadge>
                <TextBadge variant="rolin">rolin</TextBadge>
            </div>
        </div>

        <div className="flex flex-col gap-3">
            <span className="font-sans text-callout leading-preview-label font-medium text-text-base-secondary">Sizes</span>
            <div className="flex flex-wrap items-center gap-2">
                <TextBadge variant="madrid" size="small">small</TextBadge>
                <TextBadge variant="madrid" size="klemud">klemud</TextBadge>
                <TextBadge variant="madrid" size="medium">medium</TextBadge>
                <TextBadge variant="madrid" size="large">large</TextBadge>
            </div>
        </div>

        <div className="flex flex-col gap-3">
            <span className="font-sans text-callout leading-preview-label font-medium text-text-base-secondary">With icon</span>
            <div className="flex flex-wrap items-center gap-2">
                <TextBadge variant="beirut" hasIcon>4K</TextBadge>
                <TextBadge variant="alexandria" hasIcon size="large">Premium</TextBadge>
                <TextBadge variant="york" hasIcon>HDR</TextBadge>
            </div>
        </div>

        <div className="flex flex-col gap-3">
            <span className="font-sans text-callout leading-preview-label font-medium text-text-base-secondary">Feed · promo tabs and semantic labels</span>
            <div className="flex flex-wrap items-center gap-2">
                <TextBadge appearance="promo" variant="madrid">СЕРИАЛ ИВИ</TextBadge>
                <TextBadge appearance="promo" variant="beirut">СЕГОДНЯ В 20:00 ПО МСК</TextBadge>
                <TextBadge appearance="text" variant="alexandria" icon={<ContentTypeIcon name="blinking_eyes" size={12} color="currentColor" />}>
                    12К сейчас смотрят
                </TextBadge>
                <TextBadge appearance="text" variant="beirut" decoration="laurel">8,5</TextBadge>
                <TextBadge appearance="text" variant="york" icon={<ContentTypeIcon name="magnet" size={12} color="currentColor" />}>
                    7,9 • сразу интересно
                </TextBadge>
                <TextBadge appearance="text" variant="madrid" icon={<OtherIcon name="reposition_ivi" size={12} color="currentColor" />}>
                    выбор Иви
                </TextBadge>
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="font-sans text-callout leading-preview-label font-medium text-text-base-secondary">With shadow (glow)</span>
            <div className="flex flex-wrap items-center gap-2">
                <TextBadge variant="beirut" hasShadow>beirut</TextBadge>
                <TextBadge variant="madrid" hasShadow>madrid</TextBadge>
                <TextBadge variant="hanoi" hasShadow>hanoi</TextBadge>
                <TextBadge variant="alexandria" hasShadow>alexandria</TextBadge>
                <TextBadge variant="york" hasShadow>york</TextBadge>
            </div>
        </div>
    </div>
);

export { TextBadge };
export { Preview as TextBadgePreview };
