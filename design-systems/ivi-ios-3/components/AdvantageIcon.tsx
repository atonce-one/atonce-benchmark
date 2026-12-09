import { IconAsset } from './internal/icon-asset';
import type { Color, ComponentVariants, PropMeta, Text } from './types';

type AdvantageName = "cup" | "exclusive" | "quality" | "kids_avatar" | "lang_original" | "movies" | "no_ads";
type AdvantageIconSize = 12 | 16 | 20 | 32 | 40 | 56 | 72;

type AdvantageIconProps = {
    color?: Color;
    name: AdvantageName;
    size?: AdvantageIconSize;
    className?: Text;
};

const advantageSizeMap: Record<AdvantageName, AdvantageIconSize[]> = { cup: [16, 20, 32, 40, 56], exclusive: [16, 20, 32, 40, 56, 72], quality: [16, 20, 32, 40, 56], kids_avatar: [12, 16, 20, 32, 40, 56, 72], lang_original: [16, 20, 32, 40, 56], movies: [16, 20, 32, 40, 56], no_ads: [16, 20, 32, 40, 56] };

/**
 * Part, not a section. A subscription-benefit glyph (no ads, exclusive, quality, original audio, kids); not a genre icon and not a quality mark.
 * Sits on a tariff card or in a benefits list. Do not replace it with GenreIcon or QualityIcon.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - No ads · 20 — <AdvantageIcon name="no_ads" size={20} />.
 * - Default size · 16 — <AdvantageIcon name="cup" />.
 * - Tinted · brand — <AdvantageIcon name="quality" size={32} color="currentColor" className="text-text-brand-primary" />.
 * @labels ivi, icon
 */
const AdvantageIcon = ({ name, size = 16, className, color }: AdvantageIconProps) => {
    const availableSizes = advantageSizeMap[name];
    let actualSize: AdvantageIconSize = size;
    if (!availableSizes.includes(size)) actualSize = availableSizes[0] ?? size;
    const src = `/asset-manager/ivi/ios/files/images/icons/advantage_${name}_${actualSize}.svg`;
    return <IconAsset src={src} label={name} size={actualSize} color={color} className={className} />;
};

export const advantageIconMeta = {
    name: { label: 'Advantage' },
    size: { hidden: true },
    color: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<AdvantageIconProps>;

export const advantageIconVariants = [
    { name: 'No ads · 20', element: <AdvantageIcon name="no_ads" size={20} /> },
    { name: 'Exclusive · 20', element: <AdvantageIcon name="exclusive" size={20} /> },
    { name: 'Default size · 16', element: <AdvantageIcon name="cup" /> },
    { name: 'Tinted · brand', element: <AdvantageIcon name="quality" size={32} color="currentColor" className="text-text-brand-primary" /> },
] satisfies ComponentVariants;

const PREVIEW_NAMES: AdvantageName[] = ['cup', 'exclusive', 'quality', 'kids_avatar', 'lang_original', 'movies', 'no_ads'];

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Advantages · 16px (default)</span>
            <div className="grid grid-cols-4 gap-4">
                {PREVIEW_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                        <AdvantageIcon name={name} />
                        <span className="text-micro text-text-base-tertiary">{name}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Tinted · currentColor (icon-base-tertiary / brand)</span>
            <div className="flex flex-wrap items-center gap-3">
                <AdvantageIcon name="no_ads" size={32} color="currentColor" className="text-icon-base-tertiary" />
                <AdvantageIcon name="exclusive" size={32} color="currentColor" className="text-text-brand-primary" />
            </div>
        </div>
    </div>
);

export { AdvantageIcon };
export { Preview as AdvantageIconPreview };
