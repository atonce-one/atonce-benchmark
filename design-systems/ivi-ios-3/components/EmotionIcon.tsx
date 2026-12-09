import { IconAsset } from './internal/icon-asset';
import type { ComponentVariants, PropMeta, Text } from './types';

type EmotionName = "claim" | "negative" | "dislike" | "neutral" | "like" | "love";
type EmotionIconSize = 16 | 20 | 32 | 40 | 56 | 64 | 72;

type EmotionIconProps = {
    name: EmotionName;
    size?: EmotionIconSize;
    className?: Text;
};

const emotionsWithOnlySize32: EmotionName[] = ["claim"];

/**
 * Part, not a section. A coloured reaction face for a rating or feedback; not a heart, star or thumb glyph.
 * Sits in a rating block and in a more-like-this question. Do not confuse it with GradeIcon.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - Like · 32 — <EmotionIcon name="like" />.
 * - Neutral · 56 — <EmotionIcon name="neutral" size={56} />.
 * - Claim · fixed 32 — <EmotionIcon name="claim" size={72} />.
 * @labels ivi, icon
 */
const EmotionIcon = ({ name, size = 32, className }: EmotionIconProps) => {
    let actualSize: EmotionIconSize = size;
    if (emotionsWithOnlySize32.includes(name)) actualSize = 32;
    const src = `/asset-manager/ivi/ios/files/images/icons/emotion_${name}_${actualSize}.svg`;
    return <IconAsset src={src} label={name} size={actualSize} fit="fill" className={className} />;
};

export const emotionIconMeta = {
    name: { label: 'Emotion' },
    size: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<EmotionIconProps>;

export const emotionIconVariants = [
    { name: 'Like · 32', element: <EmotionIcon name="like" /> },
    { name: 'Love · 32', element: <EmotionIcon name="love" /> },
    { name: 'Dislike · 32', element: <EmotionIcon name="dislike" /> },
    { name: 'Neutral · 56', element: <EmotionIcon name="neutral" size={56} /> },
    { name: 'Claim · fixed 32', element: <EmotionIcon name="claim" size={72} /> },
] satisfies ComponentVariants;

const PREVIEW_NAMES: EmotionName[] = ['claim', 'negative', 'dislike', 'neutral', 'like', 'love'];

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Emotions · 32px (default)</span>
            <div className="grid grid-cols-3 gap-4">
                {PREVIEW_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                        <EmotionIcon name={name} />
                        <span className="text-micro text-text-base-tertiary">{name}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Sizes · like</span>
            <div className="flex flex-wrap items-center gap-3">
                <EmotionIcon name="like" size={16} />
                <EmotionIcon name="like" size={20} />
                <EmotionIcon name="like" size={40} />
                <EmotionIcon name="like" size={56} />
                <EmotionIcon name="like" size={72} />
            </div>
        </div>
    </div>
);

export { EmotionIcon };
export { Preview as EmotionIconPreview };
