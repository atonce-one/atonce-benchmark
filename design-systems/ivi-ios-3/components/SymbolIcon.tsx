import { IconAsset } from './internal/icon-asset';
import type { Color, ComponentVariants, PropMeta, Text } from './types';

type SymbolName = "add" | "bug_report" | "close" | "close_bold" | "download_simple" | "error" | "error_solid" | "pause" | "pause_downloading" | "paywall" | "round_play" | "round_remove" | "selected" | "success" | "success_fill" | "success_solid" | "success_round" | "stop_loading" | "warning" | "warning_blank" | "warning_filled" | "age_limit_00" | "age_limit_06" | "age_limit_12" | "age_limit_16" | "check" | "no";
type SymbolIconSize = 8 | 12 | 16 | 20 | 32 | 40 | 56 | 72;

type SymbolIconProps = {
    color?: Color;
    name: SymbolName;
    size?: SymbolIconSize;
    className?: Text;
};

const symbolSizeMap: Record<SymbolName, SymbolIconSize[]> = { add: [8, 12, 16, 20, 32, 40, 56, 72], bug_report: [16, 20, 32, 40, 56, 72], close: [12, 16, 20, 32, 40, 56], close_bold: [12, 16, 20, 32, 40, 56], download_simple: [72], error: [12, 32, 40, 56, 72], error_solid: [32, 40, 56, 72], pause: [16, 20, 32, 40, 56], pause_downloading: [12], paywall: [12], round_play: [32], round_remove: [20], selected: [16, 20, 32, 40, 56], success: [16, 20, 32, 40, 56, 72], success_fill: [12, 16, 20], success_solid: [16, 20, 32, 40, 56, 72], success_round: [56], stop_loading: [12], warning: [12, 16, 20, 32, 40, 56, 72], warning_blank: [12, 16, 20, 32, 40, 56], warning_filled: [20, 32, 40, 56], age_limit_00: [56], age_limit_06: [56], age_limit_12: [56], age_limit_16: [56], check: [16], no: [20] };
const symbolAssetOverrides: Partial<Record<SymbolName, string>> = { "age_limit_00": "/asset-manager/ivi/ios/files/images/icons%202/symbol_age_limit_00_56.svg", "age_limit_12": "/asset-manager/ivi/ios/files/images/icons%202/symbol_age_limit_12_56.svg", "age_limit_16": "/asset-manager/ivi/ios/files/images/icons%202/symbol_age_limit_16_56.svg", "age_limit_06": "/asset-manager/ivi/ios/files/images/icons%202/symbol_age_limit_06_56.svg" };

/**
 * Part, not a section. A status symbol (add, close, success, warning); not an arrow and not a general interface icon.
 * Do not confuse it with ArrowIcon or with search and home from DefaultIcon.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - Close · 20 — <SymbolIcon name="close" size={20} />.
 * - Default size · 16 — <SymbolIcon name="add" />.
 * - Age limit · 56 — <SymbolIcon name="age_limit_16" size={56} />.
 * - Tinted · brand — <SymbolIcon name="warning" size={20} color="currentColor" className="text-text-brand-primary" />.
 * @labels ivi, icon
 */
const SymbolIcon = ({ name, size = 16, className, color }: SymbolIconProps) => {
    const availableSizes = symbolSizeMap[name];
    let actualSize: SymbolIconSize = size;
    if (!availableSizes.includes(size)) actualSize = availableSizes[0] ?? size;
    const src = symbolAssetOverrides[name] ?? `/asset-manager/ivi/ios/files/images/icons/symbol_${name}_${actualSize}.svg`;
    return <IconAsset src={src} label={name} size={actualSize} color={color} className={className} />;
};

export const symbolIconMeta = {
    name: { label: 'Icon' },
    size: { hidden: true },
    color: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<SymbolIconProps>;

export const symbolIconVariants = [
    { name: 'Close · 20', element: <SymbolIcon name="close" size={20} /> },
    { name: 'Success · 20', element: <SymbolIcon name="success" size={20} /> },
    { name: 'Default size · 16', element: <SymbolIcon name="add" /> },
    { name: 'Age limit · 56', element: <SymbolIcon name="age_limit_16" size={56} /> },
    { name: 'Tinted · brand', element: <SymbolIcon name="warning" size={20} color="currentColor" className="text-text-brand-primary" /> },
] satisfies ComponentVariants;

const PREVIEW_NAMES: SymbolName[] = ['add', 'close', 'close_bold', 'selected', 'success', 'success_solid', 'warning', 'warning_blank', 'bug_report', 'pause', 'success_fill', 'check'];

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Names · 16px (default)</span>
            <div className="grid grid-cols-4 gap-4">
                {PREVIEW_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                        <SymbolIcon name={name} />
                        <span className="text-micro text-text-base-tertiary">{name}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Age limits · 56px</span>
            <div className="flex flex-wrap items-center gap-3">
                <SymbolIcon name="age_limit_00" size={56} />
                <SymbolIcon name="age_limit_06" size={56} />
                <SymbolIcon name="age_limit_12" size={56} />
                <SymbolIcon name="age_limit_16" size={56} />
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Tinted · currentColor (success / error)</span>
            <div className="flex flex-wrap items-center gap-3">
                <SymbolIcon name="success_solid" size={32} color="currentColor" className="text-text-success-primary" />
                <SymbolIcon name="warning_filled" size={32} color="currentColor" className="text-text-error-primary" />
            </div>
        </div>
    </div>
);

export { SymbolIcon };
export { Preview as SymbolIconPreview };
