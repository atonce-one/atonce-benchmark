import { IconAsset } from './internal/icon-asset';
import type { Color, ComponentVariants, PropMeta, Text } from './types';

export type GenreName = "action" | "adult" | "adventure" | "american" | "anime" | "arthouse" | "biography" | "classic" | "comedy" | "comics" | "criminal" | "detective" | "disaster" | "documentary" | "dorama" | "drama" | "erotica" | "family" | "fantastic" | "fantasy" | "feature_length" | "foreign" | "historical" | "horror" | "interview" | "kids" | "latino" | "learning" | "medicine" | "melodrama" | "military" | "minidrama" | "multiseries" | "music" | "musical" | "mute" | "mystic" | "noir" | "russian" | "screening" | "short_length" | "soviet" | "spectacle" | "sport" | "thriller" | "turkish" | "tv_show" | "western";
type GenreIconSize = 16 | 24 | 32 | 64;

type GenreIconProps = {
    name: GenreName;
    size?: GenreIconSize;
    className?: Text;
    color?: Color;
};

const genresWithSize16: GenreName[] = ["adventure", "arthouse", "comedy", "detective", "documentary", "fantastic", "fantasy", "feature_length", "foreign", "horror", "interview", "kids", "latino", "melodrama", "minidrama", "music", "noir", "russian", "screening", "thriller", "turkish"];
const genresWithoutSize64: GenreName[] = ["minidrama"];
const genresWithoutSize24: GenreName[] = ["latino"];

/**
 * Part, not a section. A genre pictogram (comedy, drama, anime, sport and the rest); not a content-type mark and not a general icon.
 * Sits on a GenresFilter tile. Do not use it for a feed content type or as DefaultIcon.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - Comedy · 24 — <GenreIcon name="comedy" />.
 * - Small · 16 — <GenreIcon name="horror" size={16} />.
 * - Large · 64 — <GenreIcon name="drama" size={64} />.
 * - Tinted · tertiary — <GenreIcon name="sport" color="currentColor" className="text-icon-base-tertiary" />.
 * @labels ivi, icon
 */
const GenreIcon = ({ name, size = 24, className, color }: GenreIconProps) => {
    let actualSize = size;
    if (size === 16 && !genresWithSize16.includes(name)) actualSize = 24;
    if ((size === 32 || size === 64) && genresWithoutSize64.includes(name)) actualSize = 24;
    if (size === 24 && genresWithoutSize24.includes(name)) actualSize = 32;
    const src = `/asset-manager/ivi/ios/files/images/icons/genre_${name}_${actualSize}.svg`;
    return <IconAsset src={src} label={name} size={actualSize} color={color} fit="fill" className={className} />;
};

export const genreIconMeta = {
    name: { label: 'Genre' },
    size: { hidden: true },
    color: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<GenreIconProps>;

export const genreIconVariants = [
    { name: 'Comedy · 24', element: <GenreIcon name="comedy" /> },
    { name: 'Anime · 24', element: <GenreIcon name="anime" /> },
    { name: 'Small · 16', element: <GenreIcon name="horror" size={16} /> },
    { name: 'Large · 64', element: <GenreIcon name="drama" size={64} /> },
    { name: 'Tinted · tertiary', element: <GenreIcon name="sport" color="currentColor" className="text-icon-base-tertiary" /> },
] satisfies ComponentVariants;

const PREVIEW_NAMES: GenreName[] = ['action', 'adventure', 'anime', 'comedy', 'criminal', 'detective', 'documentary', 'drama', 'family', 'fantasy', 'horror', 'kids', 'melodrama', 'music', 'sport', 'thriller'];

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Genres · 24px (default)</span>
            <div className="grid grid-cols-4 gap-4">
                {PREVIEW_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                        <GenreIcon name={name} />
                        <span className="text-micro text-text-base-tertiary">{name}</span>
                    </div>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Sizes · comedy</span>
            <div className="flex flex-wrap items-center gap-3">
                <GenreIcon name="comedy" size={16} />
                <GenreIcon name="comedy" size={24} />
                <GenreIcon name="comedy" size={32} />
                <GenreIcon name="comedy" size={64} />
            </div>
        </div>
        <div className="flex flex-col gap-3">
            <span className="text-callout font-medium text-text-base-tertiary">Tinted · currentColor (icon-base-tertiary)</span>
            <div className="flex flex-wrap items-center gap-3">
                <GenreIcon name="sport" size={32} color="currentColor" className="text-icon-base-tertiary" />
                <GenreIcon name="kids" size={32} color="currentColor" className="text-text-kids-primary" />
            </div>
        </div>
    </div>
);

export { GenreIcon };
export { Preview as GenreIconPreview };
