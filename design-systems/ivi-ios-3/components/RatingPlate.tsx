import type { ComponentVariants, PropMeta, Text } from './types';

type RatingPlateSizeCodename = 'ash' | 'wyrms' | 'fiery' | 'rigid';
type RatingPlateSource = 'ivi' | 'kinopoisk' | 'imdb';

type RatingPlateProps = {
    size?: RatingPlateSize;
    source?: RatingPlateSource;
    rating: number;
    className?: Text;
};

const SIZE_CLASS: Record<RatingPlateSizeCodename, string> = {
    ash: 'size-16 rounded-lg',
    wyrms: 'size-12 rounded-md',
    fiery: 'size-11 rounded-md',
    rigid: 'size-9 rounded-rating-plate-s',
};

const RATING_TEXT_CLASS: Record<RatingPlateSizeCodename, string> = {
    ash: 'text-title-s font-bold',
    wyrms: 'text-subtitle font-bold',
    fiery: 'text-body font-medium',
    rigid: 'text-caption font-medium',
};

const RATING_PLATE_SIZE_CODENAME = {
    '64': 'ash',
    '48': 'wyrms',
    '44': 'fiery',
    '36': 'rigid',
} as const satisfies Record<string, RatingPlateSizeCodename>;

type RatingPlateSizeName = keyof typeof RATING_PLATE_SIZE_CODENAME;
type RatingPlateSize = RatingPlateSizeName | RatingPlateSizeCodename;

const toRatingPlateSizeCodename = (value: RatingPlateSize): RatingPlateSizeCodename =>
    value in RATING_PLATE_SIZE_CODENAME ? RATING_PLATE_SIZE_CODENAME[value as RatingPlateSizeName] : (value as RatingPlateSizeCodename);

/**
 * Part, not a section. A square colour-coded score chip with one decimal; not the match flame and not an age pictogram.
 * The colour follows the source and, for ivi, the score. It sits inside the rating block and a medallion. Do not confuse it with the match flame.
 * Sizes (pixels): 64, 48, 44, 36. Older codenames still work: ash = 64, wyrms = 48, fiery = 44, rigid = 36.
 * Copy one of these:
 * - ivi · low score — <RatingPlate rating={6.1} source="ivi" />.
 * - Kinopoisk — <RatingPlate rating={8.2} source="kinopoisk" />.
 * - IMDb — <RatingPlate rating={7.7} source="imdb" />.
 * - Large · 64 — <RatingPlate rating={9.3} size="64" />.
 * - Small · 36 — <RatingPlate rating={9.3} size="36" />.
 * @labels ivi, component
 */
const RatingPlate = ({ size: sizeProp = '48', source = 'ivi', rating, className = '' }: RatingPlateProps) => {
    const size = toRatingPlateSizeCodename(sizeProp);
    const tone =
        source === 'kinopoisk'
            ? 'bg-rating-pharaun text-text-base-primary'
            : source === 'imdb'
              ? 'bg-rating-hadnin text-text-inverse-primary'
              : (rating ?? 0) >= 7.0
                ? 'bg-rating-hadus text-text-base-primary'
                : 'bg-rating-plate-jenel text-text-base-primary';
    const formattedRating = (rating ?? 0).toFixed(1).replace('.', ',');

    return (
        <div className={`flex items-center justify-center font-sans font-features-ordn ${SIZE_CLASS[size]} ${tone} ${className}`}>
            <span className={`text-center ${RATING_TEXT_CLASS[size]}`}>{formattedRating}</span>
        </div>
    );
};

export const ratingPlateMeta = {
    rating: { label: 'Score' },
    className: { hidden: true },
} satisfies PropMeta<RatingPlateProps>;

export const ratingPlateVariants = [
    { name: 'ivi · high score', element: <RatingPlate rating={9.3} source="ivi" /> },
    { name: 'ivi · low score', element: <RatingPlate rating={6.1} source="ivi" /> },
    { name: 'Kinopoisk', element: <RatingPlate rating={8.2} source="kinopoisk" /> },
    { name: 'IMDb', element: <RatingPlate rating={7.7} source="imdb" /> },
    { name: 'Large · ash', element: <RatingPlate rating={9.3} size="ash" /> },
    { name: 'Small · rigid', element: <RatingPlate rating={9.3} size="rigid" /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-6">
        <div className="flex flex-col gap-3">
            <span className="font-sans text-callout leading-preview-label font-medium text-text-base-tertiary">Sources</span>
            <div className="flex flex-wrap items-center gap-3">
                <RatingPlate rating={9.3} source="ivi" />
                <RatingPlate rating={6.1} source="ivi" />
                <RatingPlate rating={8.2} source="kinopoisk" />
                <RatingPlate rating={7.7} source="imdb" />
            </div>
        </div>

        <div className="flex flex-col gap-3">
            <span className="font-sans text-callout leading-preview-label font-medium text-text-base-tertiary">Sizes</span>
            <div className="flex flex-wrap items-center gap-3">
                <RatingPlate rating={9.3} size="ash" />
                <RatingPlate rating={9.3} size="wyrms" />
                <RatingPlate rating={9.3} size="fiery" />
                <RatingPlate rating={9.3} size="rigid" />
            </div>
        </div>
    </div>
);

export { RatingPlate };
export { Preview as RatingPlatePreview };
