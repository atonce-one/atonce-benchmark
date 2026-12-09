import { IconAsset } from './internal/icon-asset';
import type { ComponentVariants, PropMeta, Text } from './types';

type KeyName = "backspace" | "backspace_key" | "shift" | "shift_solid" | "space";
type KeyIconSize = 16 | 20 | 32;

type KeyIconProps = {
    name: KeyName;
    size?: KeyIconSize;
    className?: Text;
};

const keySizeMap: Record<KeyName, KeyIconSize[]> = { backspace: [16, 20, 32], backspace_key: [20], shift: [20], shift_solid: [20], space: [20] };

/**
 * Part, not a section. An on-screen keyboard key (backspace, shift, space); not an arrow and not a player control.
 * A key from the on-screen keyboard. Do not replace it with ArrowIcon or with a player button.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - Backspace · 20 — <KeyIcon name="backspace" />.
 * - Backspace · 32 — <KeyIcon name="backspace" size={32} />.
 * @labels ivi, icon
 */
const KeyIcon = ({ name, size = 20, className }: KeyIconProps) => {
    const availableSizes = keySizeMap[name];
    let actualSize: KeyIconSize = size;
    if (!availableSizes.includes(size)) actualSize = availableSizes[0] ?? size;
    const src = `/asset-manager/ivi/ios/files/images/icons/key_${name}_${actualSize}.svg`;
    return <IconAsset src={src} label={name} size={actualSize} className={className} />;
};

export const keyIconMeta = {
    name: { label: 'Key' },
    size: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<KeyIconProps>;

export const keyIconVariants = [
    { name: 'Backspace · 20', element: <KeyIcon name="backspace" /> },
    { name: 'Shift · 20', element: <KeyIcon name="shift" /> },
    { name: 'Space · 20', element: <KeyIcon name="space" /> },
    { name: 'Backspace · 32', element: <KeyIcon name="backspace" size={32} /> },
] satisfies ComponentVariants;

const PREVIEW_NAMES: KeyName[] = ['backspace', 'backspace_key', 'shift', 'shift_solid', 'space'];

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Keys · 20px (default)</span>
            <div className="grid grid-cols-4 gap-4">
                {PREVIEW_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                        <KeyIcon name={name} />
                        <span className="text-micro text-text-base-tertiary">{name}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Sizes · backspace</span>
            <div className="flex flex-wrap items-center gap-3">
                <KeyIcon name="backspace" size={16} />
                <KeyIcon name="backspace" size={20} />
                <KeyIcon name="backspace" size={32} />
            </div>
        </div>
    </div>
);

export { KeyIcon };
export { Preview as KeyIconPreview };
