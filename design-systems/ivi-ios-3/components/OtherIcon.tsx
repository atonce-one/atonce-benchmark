import { IconAsset } from './internal/icon-asset';
import type { Color, ComponentVariants, PropMeta, Text } from './types';

type OtherIconName = "sim_megafon" | "popcorn" | "snowflake" | "avatar_picture" | "book" | "call" | "camera" | "cartoons" | "chat_support" | "christmas_tree" | "christmas_tree_decoration" | "connect" | "crown" | "crown_solid" | "date" | "disable_content" | "disconnect" | "flash_solid" | "gender" | "genres" | "idea" | "ivi_world" | "lightning" | "link" | "location" | "message" | "person_female" | "person_male" | "reposition_ivi" | "reposition_ivi_world" | "snowman" | "sport_combat" | "sport_fitness" | "sport_football" | "tshirt" | "winter_kid" | "year_birth";
type OtherIconSize = 8 | 12 | 16 | 20 | 24 | 32 | 40 | 56 | 64 | 72;

type OtherIconProps = {
    color?: Color;
    name: OtherIconName;
    size?: OtherIconSize;
    className?: Text;
};

const otherSizeMap: Record<OtherIconName, OtherIconSize[]> = { sim_megafon: [32], popcorn: [32], snowflake: [12], avatar_picture: [20], book: [16, 20, 32, 40, 56], call: [16, 20, 32, 40, 56], camera: [12], cartoons: [16, 20, 32, 56], chat_support: [16, 20, 32, 40, 56], christmas_tree: [20], christmas_tree_decoration: [12, 16], connect: [16, 20, 32, 40, 56, 72], crown: [16, 20, 32, 40, 56, 72], crown_solid: [16, 20, 32, 40, 56, 72], date: [12, 16, 20, 32, 40, 56], disable_content: [32], disconnect: [16, 20, 32, 40, 56, 72], flash_solid: [12, 16], gender: [16, 20, 32, 40, 56], genres: [16, 20, 32, 40, 56], idea: [16], ivi_world: [20], lightning: [12, 16, 20], link: [12, 16, 20, 32, 40, 56, 72], location: [16, 20, 32, 40, 56, 72], message: [16, 20, 32, 40, 56], person_female: [16, 20, 32, 40, 56, 64, 72], person_male: [16, 20, 32, 40, 56, 64, 72], reposition_ivi: [8, 12, 16, 20, 32, 40, 56, 72], reposition_ivi_world: [8, 12, 16, 20, 32, 40, 56, 72], snowman: [20], sport_combat: [16, 20, 32, 40, 56], sport_fitness: [24], sport_football: [16, 20, 24, 32, 40, 56, 72], tshirt: [16, 20, 32, 40, 56], winter_kid: [20], year_birth: [16, 20] };

/**
 * Part, not a section. A miscellaneous illustration or mark (seasonal, profile, sport, partner); not a general interface icon and not a payment glyph.
 * A rare picture or a third-party mark with no family of its own. Do not use it for search, home, settings or a payment icon.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - Crown · 16 — <OtherIcon name="crown" />.
 * - Location · 20 — <OtherIcon name="location" size={20} />.
 * - Artwork · popcorn — <OtherIcon name="popcorn" size={32} />.
 * - Tinted · brand — <OtherIcon name="snowflake" size={12} color="currentColor" className="text-text-brand-primary" />.
 * @labels ivi, icon
 */
const OtherIcon = ({ name, size = 16, className, color }: OtherIconProps) => {
    const availableSizes = otherSizeMap[name];
    let actualSize: OtherIconSize = size;
    if (!availableSizes.includes(size)) actualSize = availableSizes[0] ?? size;
    let src: string;
    if (name === "sim_megafon") src = "/asset-manager/ivi/ios/files/images/sim-megafon.svg";
    else if (name === "popcorn") src = "/asset-manager/ivi/ios/files/images/filter/filter_popcorn.svg";
    else if (name === "snowflake") src = "/asset-manager/ivi/ios/files/images/snowflake.svg";
    else if (name === "reposition_ivi") src = "/asset-manager/ivi/ios/files/images/subscription/reposition-ivi.svg";
    else if (name === "avatar_picture") src = `/asset-manager/ivi/ios/files/images/icons/other_avatar_picture_${actualSize}.png`;
    else src = `/asset-manager/ivi/ios/files/images/icons/other_${name}_${actualSize}.svg`;
    const preserveArtwork = name === "reposition_ivi" || name === "popcorn" || name === "avatar_picture" || name === "sim_megafon";
    return (
        <IconAsset
            src={src}
            label={name === "sim_megafon" ? "SIM-карта МегаФон" : name}
            size={actualSize}
            color={preserveArtwork ? undefined : color}
            className={className}
        />
    );
};

export const otherIconMeta = {
    name: { label: 'Icon' },
    size: { hidden: true },
    color: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<OtherIconProps>;

export const otherIconVariants = [
    { name: 'Crown · 16', element: <OtherIcon name="crown" /> },
    { name: 'Location · 20', element: <OtherIcon name="location" size={20} /> },
    { name: 'Artwork · popcorn', element: <OtherIcon name="popcorn" size={32} /> },
    { name: 'Partner · МегаФон', element: <OtherIcon name="sim_megafon" size={32} /> },
    { name: 'Tinted · brand', element: <OtherIcon name="snowflake" size={12} color="currentColor" className="text-text-brand-primary" /> },
] satisfies ComponentVariants;

const PREVIEW_NAMES: OtherIconName[] = ['book', 'call', 'chat_support', 'connect', 'crown', 'crown_solid', 'date', 'genres', 'link', 'location', 'message', 'person_female', 'person_male', 'sport_football', 'tshirt', 'year_birth'];

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Names · 16px (default)</span>
            <div className="grid grid-cols-4 gap-4">
                {PREVIEW_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                        <OtherIcon name={name} />
                        <span className="text-micro text-text-base-tertiary">{name}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Icons · white 56%; illustrations keep their colours</span>
            <div className="flex flex-wrap items-center gap-3">
                <OtherIcon name="crown" size={32} color="currentColor" className="text-icon-base-tertiary" />
                <OtherIcon name="popcorn" size={32} color="currentColor" className="text-icon-base-tertiary" />
                <OtherIcon name="sim_megafon" size={32} color="currentColor" className="text-icon-base-tertiary" />
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Feed repost · 12px brand</span>
            <div className="flex flex-wrap items-center gap-3">
                <OtherIcon name="reposition_ivi" size={12} color="currentColor" className="text-text-brand-primary" />
                <OtherIcon name="snowflake" size={12} color="currentColor" className="text-text-brand-primary" />
            </div>
        </div>
    </div>
);

export { OtherIcon };
export { Preview as OtherIconPreview };
