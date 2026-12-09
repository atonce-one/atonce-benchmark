import { IconAsset } from './internal/icon-asset';
import type { Color, ComponentVariants, PropMeta, Text } from './types';

type DeviceName = "any_dev" | "browser" | "consoles" | "desktop_devices" | "laptop" | "mobile" | "smart_tv" | "smart_tv_promo" | "telephone" | "tv_consoles" | "tv_plus";
type DeviceIconSize = 16 | 20 | 32 | 40 | 56 | 72;

type DeviceIconProps = {
    name: DeviceName;
    size?: DeviceIconSize;
    className?: Text;
    color?: Color;
};

const deviceSizeMap: Record<DeviceName, DeviceIconSize[]> = { any_dev: [16, 20, 32, 40, 56], browser: [16, 20, 32, 40, 56], consoles: [20, 32, 40, 56, 72], desktop_devices: [16, 20, 32, 40, 56, 72], laptop: [16, 20, 32, 40, 56], mobile: [16, 20, 32, 40, 56, 72], smart_tv: [16, 20, 32, 40, 56], smart_tv_promo: [16, 20], telephone: [16, 20, 32, 40, 56], tv_consoles: [16, 20, 32, 40, 56, 72], tv_plus: [16, 20, 32, 40, 56] };

/**
 * Part, not a section. A device glyph (phone, laptop, Smart TV, console, browser); not a general interface icon.
 * Sits in the account device list. Do not replace it with DefaultIcon or with a family-sharing icon.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - Mobile · 20 — <DeviceIcon name="mobile" size={20} />.
 * - Default size · 16 — <DeviceIcon name="browser" />.
 * - Tinted · tertiary — <DeviceIcon name="smart_tv" size={32} color="currentColor" className="text-icon-base-tertiary" />.
 * @labels ivi, icon
 */
const DeviceIcon = ({ name, size = 16, className, color }: DeviceIconProps) => {
    const availableSizes = deviceSizeMap[name];
    let actualSize: DeviceIconSize = size;
    if (!availableSizes.includes(size)) actualSize = availableSizes[0] ?? size;
    const src = `/asset-manager/ivi/ios/files/images/icons/device_${name}_${actualSize}.svg`;
    return <IconAsset src={src} label={name} size={actualSize} color={color} className={className} />;
};

export const deviceIconMeta = {
    name: { label: 'Device' },
    size: { hidden: true },
    color: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<DeviceIconProps>;

export const deviceIconVariants = [
    { name: 'Mobile · 20', element: <DeviceIcon name="mobile" size={20} /> },
    { name: 'Laptop · 20', element: <DeviceIcon name="laptop" size={20} /> },
    { name: 'Default size · 16', element: <DeviceIcon name="browser" /> },
    { name: 'Tinted · tertiary', element: <DeviceIcon name="smart_tv" size={32} color="currentColor" className="text-icon-base-tertiary" /> },
] satisfies ComponentVariants;

const PREVIEW_NAMES: DeviceName[] = ['any_dev', 'browser', 'consoles', 'desktop_devices', 'laptop', 'mobile', 'smart_tv', 'smart_tv_promo', 'telephone', 'tv_consoles', 'tv_plus'];

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Devices · 16px (default)</span>
            <div className="grid grid-cols-4 gap-4">
                {PREVIEW_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                        <DeviceIcon name={name} />
                        <span className="text-micro text-text-base-tertiary">{name}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Tinted · currentColor (icon-base-tertiary)</span>
            <div className="flex flex-wrap items-center gap-3">
                <DeviceIcon name="smart_tv" size={32} color="currentColor" className="text-icon-base-tertiary" />
                <DeviceIcon name="mobile" size={32} color="currentColor" className="text-icon-base-tertiary" />
                <DeviceIcon name="laptop" size={32} color="currentColor" className="text-icon-base-tertiary" />
            </div>
        </div>
    </div>
);

export { DeviceIcon };
export { Preview as DeviceIconPreview };
