import { IconAsset } from './internal/icon-asset';
import type { Color, ComponentVariants, PropMeta, Text } from './types';

type ArrowName = "left" | "right" | "up" | "down" | "left_straight" | "right_straight" | "up_straight" | "down_straight" | "right_circle" | "round_right" | "round_right_outline" | "filled_left" | "filled_right" | "filled_top" | "tail_up" | "tail_up_right" | "guide_sign_up_left" | "guide_sign_up_right" | "guide_sign_down_left" | "guide_sign_down_left_alt" | "guide_sign_down_right";
type ArrowIconSize = 8 | 12 | 16 | 20 | 32 | 40 | 56 | 64 | 72;

type ArrowIconProps = {
    color?: Color;
    name: ArrowName;
    size?: ArrowIconSize;
    className?: Text;
};

const arrowSizeMap: Record<ArrowName, ArrowIconSize[]> = { left: [12, 16, 20, 32], right: [12, 16, 20, 32], up: [16, 20, 32], down: [16, 20, 32], left_straight: [16, 20], right_straight: [8, 12], up_straight: [16, 20], down_straight: [20], right_circle: [16, 20], round_right: [16, 20, 32], round_right_outline: [16], filled_left: [8], filled_right: [8], filled_top: [8], tail_up: [16, 20, 32, 40, 56, 64, 72], tail_up_right: [20], guide_sign_up_left: [56], guide_sign_up_right: [56], guide_sign_down_left: [56], guide_sign_down_left_alt: [56], guide_sign_down_right: [56] };

/**
 * Part, not a section. A directional arrow or guide-sign glyph; not a playback control and not a close or add symbol.
 * Sits in a header, a shelf title or a button. Do not confuse it with PlayerIcon or with the plus and close marks in SymbolIcon.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - Left · 20 — <ArrowIcon name="left" size={20} />.
 * - Default size · 16 — <ArrowIcon name="down" />.
 * - Guide sign · 56 — <ArrowIcon name="guide_sign_up_right" size={56} />.
 * - Tinted · tertiary — <ArrowIcon name="right" size={16} color="currentColor" className="text-icon-base-tertiary" />.
 * @labels ivi, icon
 */
const ArrowIcon = ({ name, size = 16, className, color }: ArrowIconProps) => {
    const availableSizes = arrowSizeMap[name];
    let actualSize: ArrowIconSize = size;
    if (!availableSizes.includes(size)) actualSize = availableSizes[0] ?? size;
    const isGuideSign = name.startsWith("guide_sign_");
    const prefix = isGuideSign ? "" : "arrow_";
    const src = `/asset-manager/ivi/ios/files/images/icons/${prefix}${name}_${actualSize}.svg`;
    return <IconAsset src={src} label={name} size={actualSize} color={color} className={className} />;
};

export const arrowIconMeta = {
    name: { label: 'Icon' },
    size: { hidden: true },
    color: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<ArrowIconProps>;

export const arrowIconVariants = [
    { name: 'Left · 20', element: <ArrowIcon name="left" size={20} /> },
    { name: 'Right · 20', element: <ArrowIcon name="right" size={20} /> },
    { name: 'Default size · 16', element: <ArrowIcon name="down" /> },
    { name: 'Guide sign · 56', element: <ArrowIcon name="guide_sign_up_right" size={56} /> },
    { name: 'Tinted · tertiary', element: <ArrowIcon name="right" size={16} color="currentColor" className="text-icon-base-tertiary" /> },
] satisfies ComponentVariants;

const PREVIEW_NAMES: ArrowName[] = ['left', 'right', 'up', 'down', 'left_straight', 'up_straight', 'right_circle', 'round_right', 'round_right_outline', 'tail_up', 'filled_left', 'filled_right'];

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Names · 16px (default)</span>
            <div className="grid grid-cols-4 gap-4">
                {PREVIEW_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                        <ArrowIcon name={name} />
                        <span className="text-micro text-text-base-tertiary">{name}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Guide signs · 56px</span>
            <div className="flex flex-wrap items-center gap-3">
                <ArrowIcon name="guide_sign_up_left" size={56} />
                <ArrowIcon name="guide_sign_up_right" size={56} />
                <ArrowIcon name="guide_sign_down_left" size={56} />
                <ArrowIcon name="guide_sign_down_right" size={56} />
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Tinted · currentColor (icon-base-tertiary)</span>
            <div className="flex flex-wrap items-center gap-3">
                <ArrowIcon name="right" size={20} color="currentColor" className="text-icon-base-tertiary" />
                <ArrowIcon name="round_right" size={32} color="currentColor" className="text-icon-base-tertiary" />
            </div>
        </div>
    </div>
);

export { ArrowIcon };
export { Preview as ArrowIconPreview };
