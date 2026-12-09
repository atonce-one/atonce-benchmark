import type { ReactNode } from 'react';
import { GenreIcon } from './GenreIcon';
import { RatingPlate } from './RatingPlate';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type MedallionSizeCodename = 'cobra' | 'zion' | 'falcon' | 'hefty';

type MedallionIcon =
    | 'genre'
    | 'country'
    | 'match'
    | 'rating-ivi'
    | 'rating-kinopoisk'
    | 'rating-imdb'
    | 'avatar'
    | 'award'
    | 'top-10'
    | 'popular';

type MedallionStyleCodename = 'daen' | 'senan';

type GenreName =
    | 'action'
    | 'adult'
    | 'adventure'
    | 'american'
    | 'anime'
    | 'arthouse'
    | 'biography'
    | 'classic'
    | 'comedy'
    | 'comics'
    | 'criminal'
    | 'detective'
    | 'disaster'
    | 'documentary'
    | 'dorama'
    | 'drama'
    | 'erotica'
    | 'family'
    | 'fantastic'
    | 'fantasy'
    | 'feature_length'
    | 'foreign'
    | 'historical'
    | 'horror'
    | 'interview'
    | 'kids'
    | 'latino'
    | 'learning'
    | 'medicine'
    | 'melodrama'
    | 'military'
    | 'minidrama'
    | 'multiseries'
    | 'music'
    | 'musical'
    | 'mute'
    | 'mystic'
    | 'noir'
    | 'russian'
    | 'screening'
    | 'short_length'
    | 'soviet'
    | 'spectacle'
    | 'sport'
    | 'thriller'
    | 'turkish'
    | 'tv_show'
    | 'western';

type CountryCode =
    | 'can'
    | 'deu'
    | 'esp'
    | 'fra'
    | 'gbr'
    | 'ita'
    | 'kaz'
    | 'rus'
    | 'turk'
    | 'ukr'
    | 'usa'
    | 'usr'
    | 'uzb'
    | 'aze'
    | 'arm'
    | 'bel'
    | 'geo'
    | 'kyr'
    | 'mol'
    | 'taj'
    | 'tur';

type AwardType =
    | 'berlin'
    | 'british-afta'
    | 'cannes'
    | 'cesar'
    | 'default'
    | 'emmy'
    | 'golden-globe'
    | 'malina'
    | 'mtv'
    | 'nika'
    | 'oscar'
    | 'saguild'
    | 'saturn'
    | 'venecia';

type RatingSource = 'ivi' | 'kinopoisk' | 'imdb';

type MedallionProps = {
    size?: MedallionSize;
    icon?: MedallionIcon;
    variant?: MedallionStyle;
    genre?: GenreName;
    genreLabel?: Text;
    country?: CountryCode;
    countryLabel?: Text;
    matchPercent?: Range<0, 100>;
    matchLabel?: Text;
    rating?: Range<0, 10>;
    ratingSource?: RatingSource;
    ratingLabel?: Text;
    avatarSrc?: ImagePath;
    avatarLabel?: Text;
    awardType?: AwardType;
    awardVariant?: 'gold' | 'silver';
    awardLabel?: Text;
    topNumber?: Range<1, 10>;
    topLabel?: Text;
    popularLabel?: Text;
    className?: Text;
};

const medallionCountryNames: Record<CountryCode, string> = {
    can: 'Канада',
    deu: 'Германия',
    esp: 'Испания',
    fra: 'Франция',
    gbr: 'Великобритания',
    ita: 'Италия',
    kaz: 'Казахстан',
    rus: 'Россия',
    turk: 'Туркменистан',
    ukr: 'Украина',
    usa: 'США',
    usr: 'СССР',
    uzb: 'Узбекистан',
    aze: 'Азербайджан',
    arm: 'Армения',
    bel: 'Беларусь',
    geo: 'Грузия',
    kyr: 'Кыргызстан',
    mol: 'Молдова',
    taj: 'Таджикистан',
    tur: 'Турция',
};

const medallionAwardLabels: Record<AwardType, string> = {
    berlin: 'Берлинале',
    'british-afta': 'BAFTA',
    cannes: 'Канны',
    cesar: 'Сезар',
    default: 'Награда',
    emmy: 'Эмми',
    'golden-globe': 'Золотой глобус',
    malina: 'Золотая малина',
    mtv: 'MTV',
    nika: 'Ника',
    oscar: 'Оскар',
    saguild: 'Гильдия актёров',
    saturn: 'Сатурн',
    venecia: 'Венеция',
};

const genreLabels: Partial<Record<GenreName, string>> = {
    adventure: 'Приключения',
    melodrama: 'Мелодрама',
    comedy: 'Комедия',
    action: 'Боевик',
    thriller: 'Триллер',
    horror: 'Ужасы',
    drama: 'Драма',
    fantasy: 'Фэнтези',
    fantastic: 'Фантастика',
    detective: 'Детектив',
};

const getGenreLabel = (genre: GenreName): string => genreLabels[genre] || genre;

const ROOT_SIZE_CLASS: Record<MedallionSizeCodename, string> = {
    cobra: 'w-14',
    zion: 'w-medallion-wide',
    falcon: 'w-medallion-compact',
    hefty: 'w-medallion-compact',
};

const BACKGROUND_SIZE_CLASS: Record<MedallionSizeCodename, string> = {
    cobra: 'size-14',
    zion: 'size-14',
    falcon: 'size-11',
    hefty: 'size-11',
};

const LABEL_SIZE_CLASS: Record<MedallionSizeCodename, string> = {
    cobra: 'mt-2 h-8 w-medallion-wide text-caption',
    zion: 'mt-2 h-8 w-medallion-wide text-caption',
    falcon: 'mt-1 h-6 w-medallion-compact text-micro',
    hefty: 'mt-1 h-6 w-medallion-compact text-micro',
};

const FLAG_CLASS: Record<MedallionSizeCodename, string> = {
    cobra: 'size-10 rounded-md',
    zion: 'rounded-md',
    falcon: 'size-8 rounded-medallion-compact',
    hefty: 'rounded-md',
};

const MATCH_CLASS: Record<MedallionSizeCodename, string> = {
    cobra: 'text-body',
    zion: '',
    falcon: 'text-caption',
    hefty: '',
};

const PHOTO_CLASS: Record<MedallionSizeCodename, string> = {
    cobra: 'size-12 rounded-md',
    zion: 'size-12 rounded-md',
    falcon: 'size-10 rounded-medallion-compact',
    hefty: 'size-12 rounded-md',
};

const AVATAR_BADGE_CLASS: Record<MedallionSizeCodename, string> = {
    cobra: 'top-1.5 size-11 rounded-md',
    zion: 'rounded-md',
    falcon: 'top-1 size-9 rounded-medallion-compact',
    hefty: 'rounded-md',
};

const AWARD_CLASS: Record<MedallionSizeCodename, string> = {
    cobra: 'size-10',
    zion: '',
    falcon: 'size-9',
    hefty: '',
};

const TOP_GAP_CLASS: Record<MedallionSizeCodename, string> = {
    cobra: 'gap-0.5',
    zion: 'gap-0.5',
    falcon: 'gap-0.5',
    hefty: 'gap-px',
};

const LAUREL_CLASS: Record<MedallionSizeCodename, string> = {
    cobra: '',
    zion: 'h-6 w-medallion-laurel',
    falcon: '',
    hefty: 'h-5 w-2',
};

const TOP_NUMBER_CLASS: Record<MedallionSizeCodename, string> = {
    cobra: '',
    zion: 'text-body',
    falcon: '',
    hefty: 'text-caption',
};

const LIGHTNING_CLASS: Record<MedallionSizeCodename, string> = {
    cobra: '',
    zion: 'size-5',
    falcon: '',
    hefty: 'size-4',
};

const MEDALLION_SIZE_CODENAME = {
    large: 'cobra',
    wide: 'zion',
    compact: 'falcon',
    'compact-laurel': 'hefty',
} as const satisfies Record<string, MedallionSizeCodename>;

type MedallionSizeName = keyof typeof MEDALLION_SIZE_CODENAME;
type MedallionSize = MedallionSizeName | MedallionSizeCodename;

const toMedallionSizeCodename = (value: MedallionSize): MedallionSizeCodename =>
    value in MEDALLION_SIZE_CODENAME ? MEDALLION_SIZE_CODENAME[value as MedallionSizeName] : (value as MedallionSizeCodename);

const MEDALLION_STYLE_CODENAME = {
    plate: 'daen',
    transparent: 'senan',
} as const satisfies Record<string, MedallionStyleCodename>;

type MedallionStyleName = keyof typeof MEDALLION_STYLE_CODENAME;
type MedallionStyle = MedallionStyleName | MedallionStyleCodename;

const toMedallionStyleCodename = (value: MedallionStyle): MedallionStyleCodename =>
    value in MEDALLION_STYLE_CODENAME ? MEDALLION_STYLE_CODENAME[value as MedallionStyleName] : (value as MedallionStyleCodename);

/**
 * Part, not a section. A small rounded facet for a genre, country, match, rating, person, award or top mark; not the square score chip alone.
 * These sit in a row on a card. Do not replace one with RatingPlate when the screen needs a fact facet.
 * Sizes: large, wide, compact, compact-laurel. Older codenames still work: cobra = large, zion = wide, falcon = compact, hefty = compact-laurel.
 * Variants: plate, transparent. Older codenames still work: daen = plate, senan = transparent.
 * Copy one of these:
 * - Genre — <Medallion icon="genre" genre="comedy" />.
 * - Country — <Medallion icon="country" country="usa" />.
 * - Match — <Medallion icon="match" matchPercent={95} />.
 * - Rating · Kinopoisk — <Medallion icon="rating-kinopoisk" rating={7.9} ratingSource="kinopoisk" />.
 * - Award — <Medallion icon="award" awardType="oscar" />.
 * - Top-10 · wide — <Medallion icon="top-10" topNumber={3} size="wide" />.
 * - Compact — <Medallion icon="rating-ivi" rating={8.4} size="compact" />.
 * - Transparent — <Medallion icon="genre" genre="thriller" variant="transparent" />.
 * @labels ivi, component
 */
const Medallion = ({
    size: sizeProp = 'large',
    icon = 'genre',
    variant: variantProp = 'plate',
    genre = 'adventure',
    genreLabel,
    country = 'gbr',
    countryLabel,
    matchPercent = 98,
    matchLabel,
    rating = 9.3,
    // Accepted for API parity with hosts that pass it; the plate source follows `icon`.
    ratingSource: _ratingSource = 'ivi',
    ratingLabel,
    avatarSrc,
    avatarLabel,
    awardType = 'golden-globe',
    awardVariant = 'gold',
    awardLabel,
    topNumber = 8,
    topLabel,
    popularLabel,
    className = '',
}: MedallionProps) => {
    const variant = toMedallionStyleCodename(variantProp);
    const size = toMedallionSizeCodename(sizeProp);
    const isTop10OrPopular = icon === 'top-10' || icon === 'popular';
    const showLabel = variant === 'daen' || (variant === 'senan' && isTop10OrPopular);
    const hasPlate = variant === 'daen' || isTop10OrPopular;

    const getLabel = (): string => {
        switch (icon) {
            case 'genre':
                return genreLabel || getGenreLabel(genre);
            case 'country':
                return countryLabel || medallionCountryNames[country];
            case 'match':
                return matchLabel || 'Вам подходит';
            case 'rating-ivi':
                return ratingLabel || 'Рейтинг Иви';
            case 'rating-kinopoisk':
                return ratingLabel || 'Рейтинг Кинопоиск';
            case 'rating-imdb':
                return ratingLabel || 'Рейтинг Imdb';
            case 'avatar':
                return avatarLabel || '';
            case 'award':
                return awardLabel || medallionAwardLabels[awardType];
            case 'top-10':
                return topLabel || 'Входит в ТОП-10';
            case 'popular':
                return popularLabel || 'Популярно';
            default:
                return '';
        }
    };

    const renderIconContent = () => {
        switch (icon) {
            case 'genre':
                return (
                    <div className="flex items-center justify-center opacity-72">
                        <GenreIcon name={genre} size={size === 'falcon' ? 24 : 32} className="brightness-0 invert" />
                    </div>
                );

            case 'country':
                return (
                    <div className={`overflow-hidden ${FLAG_CLASS[size]}`}>
                        <img
                            src={`/asset-manager/ivi/ios/files/flags/flag_${country}.svg`}
                            alt={medallionCountryNames[country]}
                            className="size-full object-cover"
                        />
                    </div>
                );

            case 'match':
                return (
                    <span className={`text-center font-sans font-medium text-text-base-secondary ${MATCH_CLASS[size]}`}>
                        {matchPercent}%
                    </span>
                );

            case 'rating-ivi':
            case 'rating-kinopoisk':
            case 'rating-imdb':
                return (
                    <RatingPlate
                        rating={rating}
                        source={icon === 'rating-kinopoisk' ? 'kinopoisk' : icon === 'rating-imdb' ? 'imdb' : 'ivi'}
                        size={size === 'falcon' || size === 'hefty' ? 'rigid' : 'fiery'}
                    />
                );

            case 'avatar':
                return avatarSrc ? (
                    <div className={`overflow-hidden ${PHOTO_CLASS[size]}`}>
                        <img src={avatarSrc} alt="" className="size-full object-cover" />
                    </div>
                ) : (
                    <>
                        <div className={`absolute bg-badge-dublin ${AVATAR_BADGE_CLASS[size]}`} />
                        <div className="relative z-1 flex items-center justify-center">
                            <img src="/asset-manager/ivi/ios/files/images/icons/medallion_person_20.svg" alt="" className="size-5" />
                        </div>
                    </>
                );

            case 'award':
                return (
                    <div className={`flex items-center justify-center overflow-hidden ${AWARD_CLASS[size]}`}>
                        <img
                            src={`/asset-manager/ivi/ios/files/images/awards/${awardType}-${awardVariant}.png`}
                            alt={medallionAwardLabels[awardType]}
                            className="size-full object-contain"
                        />
                    </div>
                );

            case 'top-10':
                return (
                    <div className={`flex items-center justify-center ${TOP_GAP_CLASS[size]}`}>
                        <img
                            src={
                                size === 'hefty'
                                    ? '/asset-manager/ivi/ios/files/images/icons/medallion_laurel_left_hefty.svg'
                                    : '/asset-manager/ivi/ios/files/images/icons/medallion_laurel_left_zion.svg'
                            }
                            alt=""
                            className={`shrink-0 -scale-x-100 ${LAUREL_CLASS[size]}`}
                        />
                        <span className={`text-center font-sans font-medium text-text-base-secondary ${TOP_NUMBER_CLASS[size]}`}>
                            {topNumber}
                        </span>
                        <img
                            src={
                                size === 'hefty'
                                    ? '/asset-manager/ivi/ios/files/images/icons/medallion_laurel_right_hefty.svg'
                                    : '/asset-manager/ivi/ios/files/images/icons/medallion_laurel_right_zion.svg'
                            }
                            alt=""
                            className={`shrink-0 ${LAUREL_CLASS[size]}`}
                        />
                    </div>
                );

            case 'popular':
                return (
                    <div className="flex items-center justify-center">
                        <img
                            src={
                                size === 'hefty'
                                    ? '/asset-manager/ivi/ios/files/images/icons/medallion_lightning_16.svg'
                                    : '/asset-manager/ivi/ios/files/images/icons/medallion_lightning_20.svg'
                            }
                            alt=""
                            className={`shrink-0 ${LIGHTNING_CLASS[size]}`}
                        />
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className={`flex shrink-0 flex-col items-center gap-0 ${ROOT_SIZE_CLASS[size]} ${className}`}>
            <div
                className={`relative flex shrink-0 items-center justify-center rounded-md ${BACKGROUND_SIZE_CLASS[size]} ${hasPlate ? 'bg-surface-base-selected backdrop-blur-medallion' : 'bg-transparent'}`}
            >
                {renderIconContent()}
            </div>
            {showLabel && (
                <span
                    className={`line-clamp-2 text-center font-sans font-regular text-text-base-tertiary hyphens-auto break-words ${LABEL_SIZE_CLASS[size]}`}
                >
                    {getLabel()}
                </span>
            )}
        </div>
    );
};

export const medallionMeta = {
    className: { hidden: true },
    genreLabel: { hideable: true },
    countryLabel: { hideable: true },
    matchLabel: { hideable: true },
    ratingLabel: { hideable: true },
    avatarSrc: { hideable: true, label: 'Photo' },
    avatarLabel: { hideable: true },
    awardLabel: { hideable: true },
    topLabel: { hideable: true },
    popularLabel: { hideable: true },
} satisfies PropMeta<MedallionProps>;

export const medallionVariants = [
    { name: 'Genre', element: <Medallion icon="genre" genre="comedy" /> },
    { name: 'Country', element: <Medallion icon="country" country="usa" /> },
    { name: 'Match', element: <Medallion icon="match" matchPercent={95} /> },
    { name: 'Rating · Kinopoisk', element: <Medallion icon="rating-kinopoisk" rating={7.9} ratingSource="kinopoisk" /> },
    { name: 'Award', element: <Medallion icon="award" awardType="oscar" /> },
    { name: 'Top-10 · zion', element: <Medallion icon="top-10" topNumber={3} size="zion" /> },
    { name: 'Compact · falcon', element: <Medallion icon="rating-ivi" rating={8.4} size="falcon" /> },
    { name: 'Transparent · senan', element: <Medallion icon="genre" genre="thriller" variant="senan" /> },
] satisfies ComponentVariants;

const PreviewGroup = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="font-sans text-callout leading-preview-label font-medium text-text-base-tertiary">{title}</span>
        <div className="flex flex-wrap items-start gap-x-12 gap-y-6">{children}</div>
    </div>
);

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-6">
        <PreviewGroup title="Facets (daen)">
            <Medallion icon="genre" genre="comedy" />
            <Medallion icon="country" country="usa" />
            <Medallion icon="match" matchPercent={95} />
            <Medallion icon="rating-ivi" rating={8.4} />
            <Medallion icon="rating-kinopoisk" rating={7.9} />
            <Medallion icon="rating-imdb" rating={8.1} />
            <Medallion icon="avatar" />
            <Medallion icon="award" awardType="oscar" />
        </PreviewGroup>
        <PreviewGroup title="Low rating (muted)">
            <Medallion icon="rating-ivi" rating={9.1} />
            <Medallion icon="rating-ivi" rating={5.3} />
        </PreviewGroup>
        <PreviewGroup title="Top-10 & Popular">
            <Medallion icon="top-10" topNumber={3} size="zion" />
            <Medallion icon="popular" size="zion" />
            <Medallion icon="top-10" topNumber={7} size="hefty" />
            <Medallion icon="popular" size="hefty" />
        </PreviewGroup>
        <PreviewGroup title="Compact size (falcon)">
            <Medallion icon="genre" genre="drama" size="falcon" />
            <Medallion icon="country" country="fra" size="falcon" />
            <Medallion icon="rating-ivi" rating={8.4} size="falcon" />
        </PreviewGroup>
        <PreviewGroup title="Transparent icon (senan)">
            <Medallion icon="genre" genre="thriller" variant="senan" />
            <Medallion icon="match" matchPercent={88} variant="senan" />
            <Medallion icon="top-10" topNumber={1} variant="senan" size="zion" />
        </PreviewGroup>
    </div>
);

export { Medallion };
export { Preview as MedallionPreview };
