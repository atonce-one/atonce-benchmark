import { Button } from './Button';
import { MatchRating } from './MatchRating';
import { Section } from './Section';
import { TextBadge } from './TextBadge';
import type { ComponentVariants, ImagePath, Multiline, PropMeta, Range, Text } from './types';

type SeriesMetadataAndCtaProps = {
    title?: Text;
    titleImageSrc?: ImagePath;
    overline?: Text;
    rating?: Text;
    matchPercent?: Range<0, 100>;
    meta?: Text[];
    genres?: Text[];
    description?: Multiline;
    ctaTitle?: Text;
    ctaSubtitle?: Text;
    onPlay?: () => void;
    layout?: 'default' | 'detail';
};

const contentTypeLabels = new Set([
    'фильм', 'сериал', 'мультфильм', 'мультсериал', 'документальный фильм', 'документальный сериал',
    'film', 'movie', 'series', 'tv series', 'cartoon', 'cartoon series', 'animated film', 'animated series',
    'documentary', 'documentary film', 'documentary series',
]);

/**
 * Section. The title-page facts: name, match, rating, genres, synopsis and the watch button; not the player above it.
 * It stands under the player, not instead of it. Do not confuse it with the languages-and-quality table.
 * Copy one of these:
 * - Series page — <SeriesMetadataAndCta />.
 * - Detail · with match — <SeriesMetadataAndCta layout="detail" matchPercent={84} overline="" />.
 * - Long title · no rating — <SeriesMetadataAndCta layout="detail" matchPercent={100} rating="" title="Длинное название сериала" meta={['2022–2024', '12 сезонов', '16+']} />.
 * - Title art — <SeriesMetadataAndCta title="Хирург" titleImageSrc="/asset-manager/ivi/ios/files/images/home/surgeon-logo.png" overline="Эксклюзив Иви" ctaSubtitle="" />.
 * @labels ivi, section
 */
const SeriesMetadataAndCta = ({
    title = '13 клиническая',
    titleImageSrc,
    overline = '',
    rating = '8.4',
    matchPercent,
    meta = ['2024', '1 сезон', '18+'],
    genres = ['драма', 'мистика', 'фэнтези', 'медицина'],
    description = 'СССР, 1970-е. Первая в мире больница для одержимых открывает свои двери. Доктор Яна возглавляет клинику, чтобы вернуть сына, похищенного силами из другого мира.',
    ctaTitle = 'Смотреть',
    ctaSubtitle = '1 сезон, 1 серия',
    onPlay,
    layout = 'default',
}: SeriesMetadataAndCtaProps) => {
    const caption = contentTypeLabels.has(overline.trim().toLowerCase()) ? '' : overline.trim();
    return (
        <Section spacingTop={layout === 'detail' ? 5 : 6} spacingBottom={layout === 'detail' ? 6 : 12} gap="Wide">
            <div className="flex flex-col items-center gap-4 font-sans">
                {titleImageSrc ? (
                    <img className="block h-series-metadata-title-art w-full object-contain" src={titleImageSrc} alt={title} />
                ) : (
                    title && <h1 className="text-center text-title-m font-bold wrap-anywhere text-text-base-primary">{title}</h1>
                )}
                {caption && <span className="text-caption tracking-series-metadata-overline text-text-base-tertiary">{caption}</span>}
                <div className="flex w-full flex-col gap-2">
                    <div className="flex flex-wrap items-center justify-center gap-2 text-body text-text-base-secondary">
                        {matchPercent !== undefined && <MatchRating percent={matchPercent} />}
                        {rating && <span className="whitespace-nowrap font-bold text-badge-beirut">{rating}</span>}
                        {meta.map((item, index) => (
                            <span className="whitespace-nowrap font-sans font-regular not-italic" key={index}>
                                {item}
                            </span>
                        ))}
                    </div>
                    <div className="flex flex-wrap justify-center gap-2">
                        {genres.map((genre, index) => (
                            <TextBadge key={index} variant="rolin" size="medium" paddingX="narrow" rounding="square">
                                {genre}
                            </TextBadge>
                        ))}
                    </div>
                </div>
                {description && (
                    <p className="text-center font-sans text-body font-regular not-italic text-text-base-primary">{description}</p>
                )}
            </div>
            <Button style="primary" size={48} textAlign="center" secondaryText={ctaSubtitle} fullWidth onClick={onPlay} label={ctaTitle} />
        </Section>
    );
};

export const seriesMetadataAndCtaMeta = {
    onPlay: { hidden: true },
    titleImageSrc: { hideable: true, label: 'Title art' },
    overline: { hideable: true },
    rating: { hideable: true },
    matchPercent: { hideable: true, label: 'Match, %' },
    description: { hideable: true },
    ctaTitle: { label: 'Button' },
    ctaSubtitle: { hideable: true, label: 'Button subtitle' },
    meta: { label: 'Facts' },
    genres: { label: 'Genres' },
} satisfies PropMeta<SeriesMetadataAndCtaProps>;

export const seriesMetadataAndCtaVariants = [
    { name: 'Series page', element: <SeriesMetadataAndCta /> },
    { name: 'Detail · with match', element: <SeriesMetadataAndCta layout="detail" matchPercent={84} overline="" /> },
    {
        name: 'Long title · no rating',
        element: (
            <SeriesMetadataAndCta
                layout="detail"
                matchPercent={100}
                rating=""
                title="Длинное название сериала"
                meta={['2022–2024', '12 сезонов', '16+']}
            />
        ),
    },
    {
        name: 'Title art',
        element: (
            <SeriesMetadataAndCta
                title="Хирург"
                titleImageSrc="/asset-manager/ivi/ios/files/images/home/surgeon-logo.png"
                overline="Эксклюзив Иви"
                ctaSubtitle=""
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <Section background="Primary" sidePadding="None" gap="Wide">
        <SeriesMetadataAndCta />
        <SeriesMetadataAndCta layout="detail" matchPercent={84} overline="" />
        <SeriesMetadataAndCta
            layout="detail"
            matchPercent={100}
            rating=""
            title="Длинное название сериала"
            meta={['2022–2024', '12 сезонов', '16+']}
        />
    </Section>
);

export { SeriesMetadataAndCta };
export { Preview as SeriesMetadataAndCtaPreview };
