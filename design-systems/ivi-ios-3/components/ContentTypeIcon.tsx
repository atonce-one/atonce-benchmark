import { IconAsset } from './internal/icon-asset';
import type { Color, ComponentVariants, PropMeta, Text } from './types';

type ContentTypeName = "magnet" | "balloon" | "puzzle" | "blinking_eyes" | "unicorn" | "meteorite" | "matchstick" | "happy_face" | "whirlpool" | "cookie" | "cherry" | "medal" | "parchment" | "oscar" | "wreath_duo";
type ContentTypeIconSize = 12 | 16 | 20 | 32 | 40 | 56 | 64 | 72;

type ContentTypeIconProps = {
    name: ContentTypeName;
    color?: Color;
    size?: ContentTypeIconSize;
    className?: Text;
};

const managedFeedIcons: Partial<Record<ContentTypeName, string>> = { blinking_eyes: "/asset-manager/ivi/ios/files/images/icons/contenttype_blinking_eyes_12.svg", magnet: "/asset-manager/ivi/ios/files/images/icons/contenttype_magnet_12.svg", balloon: "/asset-manager/ivi/ios/files/images/icons/contenttype_balloon_12.svg" };

/**
 * Part, not a section. A small content-type pictogram for a feed label or tile; not a genre glyph and not a general interface icon.
 * Use it in a feed caption or on a tile. Do not replace it with a genre icon or with a general interface icon.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - Puzzle · 16 — <ContentTypeIcon name="puzzle" />.
 * - Oscar · 32 — <ContentTypeIcon name="oscar" size={32} />.
 * - Feed label · info — <ContentTypeIcon name="blinking_eyes" size={12} color="currentColor" className="text-text-info-primary" />.
 * @labels ivi, icon
 */
const ContentTypeIcon = ({ name, size = 16, className, color }: ContentTypeIconProps) => {
    const src = (size === 12 && managedFeedIcons[name]) || `/asset-manager/ivi/ios/files/images/icons/contenttype_${name}_${size}.svg`;
    return <IconAsset src={src} label={name} size={size} color={color} className={className} />;
};

export const contentTypeIconMeta = {
    name: { label: 'Content type' },
    size: { hidden: true },
    color: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<ContentTypeIconProps>;

export const contentTypeIconVariants = [
    { name: 'Puzzle · 16', element: <ContentTypeIcon name="puzzle" /> },
    { name: 'Oscar · 32', element: <ContentTypeIcon name="oscar" size={32} /> },
    { name: 'Feed label · info', element: <ContentTypeIcon name="blinking_eyes" size={12} color="currentColor" className="text-text-info-primary" /> },
    { name: 'Feed label · kids', element: <ContentTypeIcon name="magnet" size={12} color="currentColor" className="text-text-kids-primary" /> },
] satisfies ComponentVariants;

const PREVIEW_NAMES: ContentTypeName[] = ['magnet', 'balloon', 'puzzle', 'blinking_eyes', 'unicorn', 'meteorite', 'matchstick', 'happy_face', 'whirlpool', 'cookie', 'cherry', 'medal', 'parchment', 'oscar', 'wreath_duo'];

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Content types · 16px (default)</span>
            <div className="grid grid-cols-4 gap-4">
                {PREVIEW_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                        <ContentTypeIcon name={name} />
                        <span className="text-micro text-text-base-tertiary">{name}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Tinted with currentColor · feed 12px / 32px</span>
            <div className="flex flex-wrap items-center gap-3">
                <ContentTypeIcon name="blinking_eyes" size={12} color="currentColor" className="text-text-info-primary" />
                <ContentTypeIcon name="magnet" size={12} color="currentColor" className="text-text-kids-primary" />
                <ContentTypeIcon name="balloon" size={12} color="currentColor" className="text-text-kids-primary" />
                <ContentTypeIcon name="puzzle" size={32} color="currentColor" className="text-text-info-primary" />
                <ContentTypeIcon name="medal" size={32} color="currentColor" className="text-text-promo-primary" />
            </div>
        </div>
    </div>
);

export { ContentTypeIcon };
export { Preview as ContentTypeIconPreview };
