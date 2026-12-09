import { IconAsset } from './internal/icon-asset';
import type { ComponentVariants, PropMeta, Text } from './types';

type SharingName = "subscription_member" | "join" | "invitation";
type SharingIconSize = 16 | 20 | 32 | 40 | 56 | 64 | 72;

type SharingIconProps = {
    name: SharingName;
    size?: SharingIconSize;
    className?: Text;
};

/**
 * Part, not a section. A family-sharing glyph (member, join, invitation); not a device icon and not a person photo.
 * Do not confuse it with DeviceIcon or with a person's photo.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - Join · 16 — <SharingIcon name="join" />.
 * - Member · 32 — <SharingIcon name="subscription_member" size={32} />.
 * - Invitation · 56 — <SharingIcon name="invitation" size={56} />.
 * @labels ivi, icon
 */
const SharingIcon = ({ name, size = 16, className }: SharingIconProps) => {
    const src = `/asset-manager/ivi/ios/files/images/icons/sharing_${name}_${size}.svg`;
    return <IconAsset src={src} label={name} size={size} className={className} />;
};

export const sharingIconMeta = {
    name: { label: 'Icon' },
    size: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<SharingIconProps>;

export const sharingIconVariants = [
    { name: 'Join · 16', element: <SharingIcon name="join" /> },
    { name: 'Invitation · 16', element: <SharingIcon name="invitation" /> },
    { name: 'Member · 32', element: <SharingIcon name="subscription_member" size={32} /> },
    { name: 'Invitation · 56', element: <SharingIcon name="invitation" size={56} /> },
] satisfies ComponentVariants;

const PREVIEW_NAMES: SharingName[] = ['subscription_member', 'join', 'invitation'];

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Sharing · 16px (default)</span>
            <div className="grid grid-cols-3 gap-4">
                {PREVIEW_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                        <SharingIcon name={name} />
                        <span className="text-micro text-text-base-tertiary">{name}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Sizes · join</span>
            <div className="flex flex-wrap items-center gap-3">
                <SharingIcon name="join" size={20} />
                <SharingIcon name="join" size={32} />
                <SharingIcon name="join" size={40} />
                <SharingIcon name="join" size={56} />
                <SharingIcon name="join" size={72} />
            </div>
        </div>
    </div>
);

export { SharingIcon };
export { Preview as SharingIconPreview };
