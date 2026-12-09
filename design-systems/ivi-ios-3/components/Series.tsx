import type { ReactNode } from 'react';
import { Button } from './Button';
import { DefaultIcon } from './DefaultIcon';
import { PlayerIcon } from './PlayerIcon';
import { PlayerSecondaryIcon } from './PlayerSecondaryIcon';
import { TextBadge } from './TextBadge';
import { runtimeVars } from './internal/runtime';
import type { ComponentVariants, DateString, ImagePath, Multiline, PropMeta, Range, Text } from './types';

type SeriesTypeCodename = 'trailer' | 'series' | 'horizontalPoster' | 'horizontalPosterGak' | 'horizontalPosterKis' | 'horizontalPosterFeed';
type SeriesBadgeVariant = 'success' | 'brand' | 'error' | 'info' | 'kids' | 'promoText' | 'neutral' | 'dark' | 'successText' | 'beirut' | 'madrid' | 'hanoi' | 'alexandria' | 'york' | 'rome' | 'dublin' | 'osaka' | 'shendi';

type SeriesProps = {
    newLabel?: Text;
    onClick?: () => void;
    loading?: 'eager' | 'lazy';
    type?: SeriesType;
    posterUrl: ImagePath;
    title: Text;
    duration?: Text;
    description?: Multiline;
    badge?: Text;
    badgeVariant?: SeriesBadgeVariant;
    quality?: Text;
    isFree?: boolean;
    isCurrent?: boolean;
    isLocked?: boolean;
    progress?: Range<0, 100>;
    seasonInfo?: Text;
    remainingTime?: Text;
    subtitlesLang?: Text;
    hasSubtitles?: boolean;
    className?: Text;
    overlayDate?: DateString;
    overlayTime?: Text;
    subtitle?: Text;
    showTextBadge?: boolean;
    showCloseCircle?: boolean;
    showContentActions?: boolean;
    onCloseClick?: () => void;
    onContentActionsClick?: () => void;
};

const CONTAINER = 'flex w-series-card flex-col gap-3 font-sans';
const POSTER = 'relative aspect-176/104 w-full shrink-0 overflow-hidden rounded-lg';
const POSTER_IMAGE = 'pointer-events-none absolute inset-0 size-full object-cover';
const TEXT_BLOCK = 'flex w-full flex-col gap-1';
const TITLE_BOLD = 'w-full truncate text-body font-bold text-text-base-primary';
const META = 'flex h-4 w-full items-center gap-2.5 overflow-hidden';
const META_TEXT = 'whitespace-nowrap text-caption font-regular text-series-text-secondary';
const PROGRESS_TRACK = 'absolute inset-x-0 bottom-0 h-0.5 bg-text-base-primary';
const PROGRESS_CURRENT = 'absolute bottom-0 left-0 h-0.5 w-runtime bg-surface-brand-primary';
const WIDE_TITLE = 'truncate text-text-base-primary';
const WIDE_SUBTITLE = 'truncate text-caption font-regular text-text-base-secondary';
const FEED_OPEN = 'absolute inset-0 block size-full border-0 bg-transparent p-0 text-left font-sans text-text-base-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-inverse-primary';

const SERIES_TYPE_CODENAME = {
    horizontalPosterLarge: 'horizontalPosterGak',
    horizontalPosterClosable: 'horizontalPosterKis',
} as const satisfies Record<string, SeriesTypeCodename>;

type SeriesTypeName = keyof typeof SERIES_TYPE_CODENAME;
type SeriesType = SeriesTypeName | SeriesTypeCodename;

const toSeriesTypeCodename = (value: SeriesType): SeriesTypeCodename =>
    value in SERIES_TYPE_CODENAME ? SERIES_TYPE_CODENAME[value as SeriesTypeName] : (value as SeriesTypeCodename);

/**
 * Part, not a section. One episode, trailer or continue-watching card; not the shelf and not the full-width player.
 * The layout depends on its type. It sits in a shelf or in seasons. Do not confuse it with the whole ContinueWatching shelf or with Player.
 * Types: trailer, series, horizontalPoster, horizontalPosterLarge, horizontalPosterClosable, horizontalPosterFeed. Older codenames still work: horizontalPosterGak = horizontalPosterLarge, horizontalPosterKis = horizontalPosterClosable.
 * Copy one of these:
 * - Trailer — <Series type="trailer" posterUrl quality="4K" isFree />.
 * - Episode · current with badge — <Series type="series" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg" title="1 серия" description="Краткое описание серии в несколько строк." duration="48 мин" isCurrent badge="Новинка" />.
 * - Episode · locked premiere — <Series type="series" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg" title="2 серия" description="Премьера скоро." isLocked overlayDate="12 июня" overlayTime="20:00" />.
 * - Horizontal · with progress — <Series type="horizontalPoster" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg" title="Продолжить просмотр" seasonInfo="Сезон 2" remainingTime="осталось 12 мин" progress={45} />.
 * - Horizontal · no subtitles — <Series type="horizontalPoster" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg" title="Без субтитров" seasonInfo="Сезон 1" hasSubtitles={false} subtitlesLang="EN" progress={10} />.
 * - Wide · large — <Series type="horizontalPosterLarge" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg" title="Большой фильм" subtitle="2024, Боевик" remainingTime="12 мин" progress={70} />.
 * - Wide · closable with actions — <Series type="horizontalPosterClosable" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep6.jpg" title="Сериал" seasonInfo="3 серия" remainingTime="25 мин" progress={30} />.
 * - Feed · new episode — <Series type="horizontalPosterFeed" posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" subtitle="Сезон 1, серия 2" progress={35} newLabel="New" />.
 * @labels ivi, component
 */
const Series = ({
    loading = 'lazy',
    newLabel,
    onClick,
    type: typeProp = 'trailer',
    posterUrl,
    title,
    duration,
    description,
    badge,
    badgeVariant = 'success',
    quality,
    isFree = false,
    isCurrent = false,
    isLocked = false,
    progress = 0,
    seasonInfo,
    remainingTime,
    subtitlesLang,
    hasSubtitles = true,
    className = '',
    overlayDate,
    overlayTime,
    subtitle,
    showTextBadge = true,
    showCloseCircle = true,
    showContentActions = true,
    onCloseClick,
    onContentActionsClick,
}: SeriesProps) => {
    const type = toSeriesTypeCodename(typeProp);
    const containerClasses = [CONTAINER, className].filter(Boolean).join(' ');

    if (type === 'horizontalPosterFeed') {
        const content = (
            <>
                {posterUrl && <img loading={loading} decoding="async" src={posterUrl} alt="" className="size-full object-cover" />}
                <span className="absolute inset-x-0 top-2/5 bottom-0 bg-series-overlay" />
                <span className="absolute right-10 bottom-3 left-3 flex flex-col gap-0.5">
                    <span className="truncate text-body font-medium">{title}</span>
                    {(newLabel || subtitle) && (
                        <span className="flex min-w-0 items-baseline gap-1 *:first:shrink-0">
                            {newLabel && (
                                <TextBadge appearance="text" variant="beirut" size="medium">
                                    {newLabel}
                                    {subtitle && <span aria-hidden="true"> •</span>}
                                </TextBadge>
                            )}
                            {subtitle && <span className={`min-w-0 flex-1 ${WIDE_SUBTITLE}`}>{subtitle}</span>}
                        </span>
                    )}
                </span>
                {progress > 0 && (
                    <progress
                        className="progress-native absolute inset-x-0 bottom-0 h-0.5 w-full"
                        aria-label="Просмотрено"
                        max={100}
                        value={Math.min(100, progress)}
                    />
                )}
            </>
        );
        return (
            <div className={['relative aspect-259/145 w-series-feed flex-none overflow-hidden rounded-md bg-surface-base-weak-plate', className].filter(Boolean).join(' ')}>
                {onClick ? (
                    <button type="button" className={`${FEED_OPEN} tap-highlight-transparent cursor-pointer`} onClick={onClick} aria-label={title}>
                        {content}
                    </button>
                ) : (
                    <div className={FEED_OPEN}>{content}</div>
                )}
                {showContentActions && (
                    <div className="absolute right-1 bottom-3">
                        <Button
                            style="tertiary"
                            size={32}
                            iconMode="onlyIcon"
                            paddingX="empty"
                            ariaLabel={`Действия: ${title}`}
                            onClick={onContentActionsClick}
                            icon={<DefaultIcon name="content_actions" size={20} />}
                        />
                    </div>
                )}
            </div>
        );
    }

    if (type === 'trailer') {
        return (
            <div className={containerClasses}>
                <div className={POSTER}>
                    <img loading={loading} decoding="async" src={posterUrl} alt={title} className={POSTER_IMAGE} />
                </div>
                <div className={TEXT_BLOCK}>
                    <p className={TITLE_BOLD}>{title}</p>
                    <div className={META}>
                        {duration && <span className={META_TEXT}>{duration}</span>}
                        {quality && <span className={META_TEXT}>{quality}</span>}
                        {isFree && <span className={META_TEXT}>Бесплатно</span>}
                    </div>
                </div>
            </div>
        );
    }

    if (type === 'series') {
        return (
            <div className={containerClasses}>
                <div className={POSTER}>
                    <img loading={loading} decoding="async" src={posterUrl} alt={title} className={POSTER_IMAGE} />
                    {(overlayDate || overlayTime) && (
                        <div className="absolute inset-0 z-1 flex flex-col items-center justify-center bg-series-poster-scrim text-text-base-primary">
                            {overlayDate && <p className="text-body-l leading-series-overlay-date font-bold">{overlayDate}</p>}
                            {overlayTime && <p className="text-caption font-bold">{overlayTime}</p>}
                        </div>
                    )}
                    {badge && (
                        <TextBadge size="small" variant={badgeVariant} className="absolute bottom-1.5 left-1.5 z-2">
                            {badge}
                        </TextBadge>
                    )}
                </div>
                <div className={TEXT_BLOCK}>
                    <div className="flex w-full items-center gap-1">
                        {isCurrent && (
                            <div className="flex shrink-0 items-center pr-0.5">
                                <PlayerIcon name="play" size={16} />
                            </div>
                        )}
                        <p className="shrink truncate text-body font-medium text-text-base-primary">{title}</p>
                        {isLocked && <DefaultIcon name="lock" size={12} />}
                    </div>
                    <div className="flex w-full flex-col gap-1.5">
                        {description && (
                            <p className="line-clamp-5 text-caption font-regular text-series-text-secondary">{description}</p>
                        )}
                        {duration && (
                            <div className={META}>
                                <span className={META_TEXT}>{duration}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    if (type === 'horizontalPoster') {
        return (
            <div className={containerClasses}>
                <div className={TEXT_BLOCK}>
                    <div className={META}>
                        {seasonInfo && <span className={META_TEXT}>{seasonInfo}</span>}
                        {remainingTime && <span className={META_TEXT}>{remainingTime}</span>}
                        {!hasSubtitles && subtitlesLang && (
                            <div className="flex items-center gap-1 opacity-32">
                                <PlayerSecondaryIcon name="no_subtitles" size={16} />
                                <span className={META_TEXT}>{subtitlesLang}</span>
                            </div>
                        )}
                    </div>
                    <div className="flex w-full flex-col">
                        <p className={TITLE_BOLD}>{title}</p>
                    </div>
                </div>
                <div className={POSTER}>
                    <img loading={loading} decoding="async" src={posterUrl} alt={title} className={POSTER_IMAGE} />
                    {progress > 0 && (
                        <div className="pointer-events-none absolute bottom-0 left-1/2 h-series-progress-overlay w-full -translate-x-1/2 overflow-hidden">
                            <div className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden">
                                <div className={PROGRESS_TRACK} />
                                <div className={PROGRESS_CURRENT} style={runtimeVars({ width: `${Math.min(progress, 100)}%` })} />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    if (type === 'horizontalPosterGak') {
        return (
            <div className={['relative h-series-gak-height w-series-gak-width overflow-hidden rounded-lg font-sans', className].filter(Boolean).join(' ')}>
                <img loading={loading} decoding="async" src={posterUrl} alt={title} className={POSTER_IMAGE} />
                {showTextBadge && remainingTime && (
                    <TextBadge size="medium" variant="osaka" className="absolute top-3 left-3 z-2">
                        {remainingTime}
                    </TextBadge>
                )}
                <div className="absolute inset-x-0 bottom-0 flex h-series-gak-overlay flex-col justify-end gap-0.5 bg-series-overlay px-3 py-4">
                    <div className="flex w-full flex-col gap-0.5">
                        <p className={`${WIDE_TITLE} text-body-l font-bold`}>{title}</p>
                        {subtitle && <p className={WIDE_SUBTITLE}>{subtitle}</p>}
                    </div>
                </div>
                {progress > 0 && (
                    <div className="absolute inset-x-0 bottom-0 h-0.5">
                        <div className={`${PROGRESS_TRACK} rounded-full`} />
                        <div className={`${PROGRESS_CURRENT} rounded-full`} style={runtimeVars({ width: `${Math.min(progress, 100)}%` })} />
                    </div>
                )}
            </div>
        );
    }

    if (type === 'horizontalPosterKis') {
        return (
            <div className={['relative h-series-kis-height w-series-kis-width overflow-hidden rounded-lg font-sans', className].filter(Boolean).join(' ')}>
                <img loading={loading} decoding="async" src={posterUrl} alt={title} className={POSTER_IMAGE} />
                {showTextBadge && remainingTime && (
                    <TextBadge size="medium" variant="osaka" className="absolute top-2 left-2 z-2">
                        {remainingTime}
                    </TextBadge>
                )}
                {showCloseCircle && (
                    <div className="absolute top-0 right-0 z-3 flex items-center justify-center p-2">
                        <Button
                            style="tertiary"
                            size={24}
                            iconMode="onlyIcon"
                            paddingX="empty"
                            ariaLabel="Убрать из просмотра"
                            onClick={onCloseClick}
                            icon={<DefaultIcon name="close_circle" size={12} bg="dark" />}
                        />
                    </div>
                )}
                <div className="absolute inset-x-0 top-series-kis-overlay-top bottom-0 flex items-end gap-4 bg-series-overlay py-3 pr-2 pl-3">
                    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <p className={`${WIDE_TITLE} text-body font-medium`}>{title}</p>
                        {seasonInfo && <p className={WIDE_SUBTITLE}>{seasonInfo}</p>}
                    </div>
                    {showContentActions && (
                        <div className="flex shrink-0 items-center justify-center pb-1.5">
                            <Button
                                style="tertiary"
                                size={24}
                                iconMode="onlyIcon"
                                paddingX="empty"
                                ariaLabel="Действия с серией"
                                onClick={onContentActionsClick}
                                icon={<DefaultIcon name="content_actions" size={16} />}
                            />
                        </div>
                    )}
                </div>
                {progress > 0 && (
                    <div className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden">
                        <div className={PROGRESS_TRACK} />
                        <div className={PROGRESS_CURRENT} style={runtimeVars({ width: `${Math.min(progress, 100)}%` })} />
                    </div>
                )}
            </div>
        );
    }

    return null;
};

export const seriesMeta = {
    newLabel: { label: 'New label', hideable: true },
    onClick: { hidden: true },
    loading: { hidden: true },
    posterUrl: { label: 'Poster' },
    duration: { hideable: true },
    description: { hideable: true },
    badge: { hideable: true },
    badgeVariant: { label: 'Badge colour' },
    quality: { hideable: true },
    progress: { label: 'Watched, %' },
    seasonInfo: { label: 'Season', hideable: true },
    remainingTime: { label: 'Time left', hideable: true },
    subtitlesLang: { label: 'Subtitles language', hideable: true },
    hasSubtitles: { hidden: true },
    className: { hidden: true },
    overlayDate: { label: 'Release date', hideable: true },
    overlayTime: { label: 'Release time', hideable: true },
    subtitle: { hideable: true },
    showTextBadge: { hidden: true },
    showCloseCircle: { hidden: true },
    showContentActions: { hidden: true },
    onCloseClick: { hidden: true },
    onContentActionsClick: { hidden: true },
} satisfies PropMeta<SeriesProps>;

export const seriesVariants = [
    {
        name: 'Trailer',
        element: (
            <Series
                type="trailer"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/trailer1.jpg"
                title="Официальный трейлер"
                duration="2 мин"
                quality="4K"
                isFree
            />
        ),
    },
    {
        name: 'Episode · current with badge',
        element: (
            <Series
                type="series"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg"
                title="1 серия"
                description="Краткое описание серии в несколько строк."
                duration="48 мин"
                isCurrent
                badge="Новинка"
            />
        ),
    },
    {
        name: 'Episode · locked premiere',
        element: (
            <Series
                type="series"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg"
                title="2 серия"
                description="Премьера скоро."
                isLocked
                overlayDate="12 июня"
                overlayTime="20:00"
            />
        ),
    },
    {
        name: 'Horizontal · with progress',
        element: (
            <Series
                type="horizontalPoster"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg"
                title="Продолжить просмотр"
                seasonInfo="Сезон 2"
                remainingTime="осталось 12 мин"
                progress={45}
            />
        ),
    },
    {
        name: 'Horizontal · no subtitles',
        element: (
            <Series
                type="horizontalPoster"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg"
                title="Без субтитров"
                seasonInfo="Сезон 1"
                hasSubtitles={false}
                subtitlesLang="EN"
                progress={10}
            />
        ),
    },
    {
        name: 'Wide · Gak',
        element: (
            <Series
                type="horizontalPosterGak"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg"
                title="Большой фильм"
                subtitle="2024, Боевик"
                remainingTime="12 мин"
                progress={70}
            />
        ),
    },
    {
        name: 'Wide · Kis with actions',
        element: (
            <Series
                type="horizontalPosterKis"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep6.jpg"
                title="Сериал"
                seasonInfo="3 серия"
                remainingTime="25 мин"
                progress={30}
            />
        ),
    },
    {
        name: 'Feed · new episode',
        element: (
            <Series
                type="horizontalPosterFeed"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                subtitle="Сезон 1, серия 2"
                progress={35}
                newLabel="New"
            />
        ),
    },
] satisfies ComponentVariants;

const DEMO_STILL = '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg';

const PreviewGroup = ({ label, children }: { label: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="text-callout leading-preview-label font-medium text-text-base-tertiary">{label}</span>
        <div className="flex flex-wrap items-start gap-6">{children}</div>
    </div>
);

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-6 font-sans">
        <PreviewGroup label="Trailer">
            <Series
                type="trailer"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/trailer1.jpg"
                title="Официальный трейлер"
                duration="2 мин"
                quality="4K"
                isFree
            />
        </PreviewGroup>
        <PreviewGroup label="Series">
            <Series type="series" posterUrl={DEMO_STILL} title="1 серия" description="Краткое описание серии в несколько строк." duration="48 мин" isCurrent badge="Новинка" />
            <Series
                type="series"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg"
                title="2 серия"
                description="Премьера скоро."
                isLocked
                overlayDate="12 июня"
                overlayTime="20:00"
            />
        </PreviewGroup>
        <PreviewGroup label="HorizontalPoster">
            <Series type="horizontalPoster" posterUrl={DEMO_STILL} title="Продолжить просмотр" seasonInfo="Сезон 2" remainingTime="осталось 12 мин" progress={45} />
            <Series type="horizontalPoster" posterUrl={DEMO_STILL} title="Без субтитров" seasonInfo="Сезон 1" hasSubtitles={false} subtitlesLang="EN" progress={10} />
        </PreviewGroup>
        <PreviewGroup label="HorizontalPosterGak">
            <Series type="horizontalPosterGak" posterUrl={DEMO_STILL} title="Большой фильм" subtitle="2024, Боевик" remainingTime="12 мин" progress={70} />
        </PreviewGroup>
        <PreviewGroup label="HorizontalPosterKis">
            <Series type="horizontalPosterKis" posterUrl={DEMO_STILL} title="Сериал" seasonInfo="3 серия" remainingTime="25 мин" progress={30} />
        </PreviewGroup>
        <div className="flex flex-wrap gap-3">
            <Series
                type="horizontalPosterFeed"
                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                subtitle="Сезон 1, серия 2"
                progress={35}
                newLabel="New"
            />
            <Series
                type="horizontalPosterFeed"
                posterUrl=""
                title="Длинное название сериала в компактной карточке"
                subtitle="Сезон 1, серия 11"
                showContentActions={false}
            />
        </div>
    </div>
);

export { Series };
export { Preview as SeriesPreview };
