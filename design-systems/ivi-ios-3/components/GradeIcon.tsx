import { IconAsset } from './internal/icon-asset';
import type { ComponentVariants, PropMeta, Text } from './types';

type GradeName = "heart" | "heart_solid" | "rating" | "rating_half" | "rating_solid" | "thumb_up" | "thumb_up_solid" | "thumb_down" | "thumb_down_solid";
type GradeIconSize = 12 | 16 | 20 | 32 | 40 | 56;

type GradeIconProps = {
    name: GradeName;
    size?: GradeIconSize;
    className?: Text;
};

const gradeSizeMap: Record<GradeName, GradeIconSize[]> = { heart: [16, 20, 32, 40, 56], heart_solid: [16, 20, 32, 40, 56], rating: [12, 16, 20, 32, 40, 56], rating_half: [12, 16, 20, 32, 40, 56], rating_solid: [12, 16, 20, 32, 40, 56], thumb_up: [16, 20, 32, 40, 56], thumb_up_solid: [16, 20, 32, 40, 56], thumb_down: [16, 20, 32, 40, 56], thumb_down_solid: [16, 20, 32, 40, 56] };

const DIRECTION_CLASS = { up: '', down: 'rotate-180' } as const;

/**
 * Part, not a section. A grade glyph: heart, rating star or thumb; not a reaction face and not an age pictogram.
 * Sits next to a score or a helpful vote. Do not confuse it with EmotionIcon or with the 0+ pictogram.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - Heart · 20 — <GradeIcon name="heart" size={20} />.
 * - Rating · 16 — <GradeIcon name="rating_solid" />.
 * - Thumb up · 32 — <GradeIcon name="thumb_up_solid" size={32} />.
 * @labels ivi, icon
 */
const GradeIcon = ({ name, size = 16, className }: GradeIconProps) => {
    const availableSizes = gradeSizeMap[name];
    let actualSize: GradeIconSize = size;
    if (!availableSizes.includes(size)) actualSize = availableSizes[0] ?? size;
    const isDown = name === "thumb_down" || name === "thumb_down_solid";
    const assetName = isDown ? name.replace("thumb_down", "thumb_up") : name;
    const src = assetName === "thumb_up_solid" && actualSize === 32 ? "/asset-manager/ivi/ios/files/images/icons/grade_thumb_up_solid_32.svg" : `/asset-manager/ivi/ios/files/images/icons/grade_${assetName}_${actualSize}.svg`;
    return <IconAsset src={src} label={name} size={actualSize} imageClassName={DIRECTION_CLASS[isDown ? 'down' : 'up']} className={className} />;
};

export const gradeIconMeta = {
    name: { label: 'Grade' },
    size: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<GradeIconProps>;

export const gradeIconVariants = [
    { name: 'Heart · 20', element: <GradeIcon name="heart" size={20} /> },
    { name: 'Rating · 16', element: <GradeIcon name="rating_solid" /> },
    { name: 'Thumb up · 32', element: <GradeIcon name="thumb_up_solid" size={32} /> },
    { name: 'Thumb down · 32', element: <GradeIcon name="thumb_down_solid" size={32} /> },
] satisfies ComponentVariants;

const PREVIEW_NAMES: GradeName[] = ['heart', 'heart_solid', 'rating', 'rating_half', 'rating_solid', 'thumb_up', 'thumb_up_solid', 'thumb_down', 'thumb_down_solid'];

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Grades · 16px (default)</span>
            <div className="grid grid-cols-4 gap-4">
                {PREVIEW_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                        <GradeIcon name={name} />
                        <span className="text-micro text-text-base-tertiary">{name}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Feed reactions · thumb down / up · 32px</span>
            <div className="flex flex-wrap items-center gap-3">
                <GradeIcon name="thumb_down_solid" size={32} />
                <GradeIcon name="thumb_up_solid" size={32} />
            </div>
        </div>
    </div>
);

export { GradeIcon };
export { Preview as GradeIconPreview };
