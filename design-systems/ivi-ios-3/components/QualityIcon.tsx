import { IconAsset } from './internal/icon-asset';
import type { ComponentVariants, PropMeta, Text } from './types';

type QualityName = "5_1" | "720" | "1080" | "3d" | "4k" | "dolby_atmos" | "dolby" | "hd" | "hdr10" | "hdr10plus" | "hdr";
type QualityIconSize = 32 | 56;

type QualityIconProps = {
    name: QualityName;
    size?: QualityIconSize;
    className?: Text;
};

/**
 * Part, not a section. A quality mark (HD, 4K, HDR, Dolby, 5.1); not a subscription-benefit glyph and not an age pictogram.
 * Sits on a poster or in the languages table. Do not confuse it with a subscription benefit or with an age badge.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - 4K · 32 — <QualityIcon name="4k" />.
 * - HDR · 56 — <QualityIcon name="hdr" size={56} />.
 * @labels ivi, icon
 */
const QualityIcon = ({ name, size = 32, className }: QualityIconProps) => {
    const src = `/asset-manager/ivi/ios/files/images/icons/quality_${name}_${size}.svg`;
    return <IconAsset src={src} label={name} size={size} className={className} />;
};

export const qualityIconMeta = {
    name: { label: 'Quality' },
    size: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<QualityIconProps>;

export const qualityIconVariants = [
    { name: '4K · 32', element: <QualityIcon name="4k" /> },
    { name: 'Full HD · 32', element: <QualityIcon name="1080" /> },
    { name: 'Dolby Atmos · 32', element: <QualityIcon name="dolby_atmos" /> },
    { name: 'HDR · 56', element: <QualityIcon name="hdr" size={56} /> },
] satisfies ComponentVariants;

const PREVIEW_NAMES: QualityName[] = ['5_1', '720', '1080', '3d', '4k', 'dolby_atmos', 'dolby', 'hd', 'hdr10', 'hdr10plus', 'hdr'];

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Quality marks · 32px (default)</span>
            <div className="grid grid-cols-4 gap-4">
                {PREVIEW_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                        <QualityIcon name={name} />
                        <span className="text-micro text-text-base-tertiary">{name}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Sizes · 4k</span>
            <div className="flex flex-wrap items-center gap-3">
                <QualityIcon name="4k" size={32} />
                <QualityIcon name="4k" size={56} />
            </div>
        </div>
    </div>
);

export { QualityIcon };
export { Preview as QualityIconPreview };
