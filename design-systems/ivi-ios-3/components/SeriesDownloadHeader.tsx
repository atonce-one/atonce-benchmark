import { useState } from 'react';
import { ArrowIcon } from './ArrowIcon';
import { Cell } from './Cell';
import { Section } from './Section';
import { SimpleTile } from './SimpleTile';
import type { ComponentVariants, Multiline, PropMeta, Range, Text } from './types';

type SeasonChip = {
    id: Text;
    label: Text;
};

type SeriesDownloadHeaderProps = {
    layout?: 'compact' | 'settings';
    seriesTitle?: Text;
    settingsLabel?: Text;
    description?: Multiline;
    onSettingsClick?: () => void;
    onSeasonChange?: (index: number) => void;
    title?: Text;
    subtitle?: Text;
    showChevron?: boolean;
    seasons?: SeasonChip[];
    activeIndex?: number;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

const seriesDownloadDefaultSeasons: SeasonChip[] = [{ id: 's1', label: '1 сезон' }];

const TITLE = 'text-title-l font-bold wrap-break-word text-text-base-primary';
const CHIP_ROW = 'flex gap-2 overflow-x-auto scrollbar-none *:shrink-0';

/**
 * Section. The download header of a series: title, current quality and language, and season chips; not the episode rows.
 * The episode list comes after it. Do not replace it with EpisodeDownloadList.
 * Copy one of these:
 * - Compact · seasons — <SeriesDownloadHeader seasons={[ {id: 's1', label: '1 сезон'}, {id: 's2', label: '2 сезон'}, {id: 's3', label: '3 сезон'}, ]} />.
 * - Settings · series — <SeriesDownloadHeader layout="settings" title="Загрузка" seriesTitle="Блеск" subtitle="Full HD 1080, Русский" description="Загрузка включает в себя все доступные субтитры. Офлайн-просмотр будет доступен только с выбранным качеством видео и языком" seasons={[ {id: 's1', label: '1 сезон'}, {id: 's2', label: '2 сезон'}, {id: 's3', label: '3 сезон'}, ]} spacingBottom={6} />.
 * - Settings · film — <SeriesDownloadHeader layout="settings" seasons={[]} />.
 * - Settings · no quality line — <SeriesDownloadHeader layout="settings" subtitle="" seasons={[]} />.
 * @labels ivi, section
 */
const SeriesDownloadHeader = ({
    title = 'Зимородок',
    layout = 'compact',
    seriesTitle,
    settingsLabel = 'Качество видео и язык',
    description,
    onSettingsClick,
    onSeasonChange,
    subtitle = 'Низкое качество • русская озвучка',
    showChevron = true,
    seasons = seriesDownloadDefaultSeasons,
    activeIndex = 0,
    spacingTop = 0,
    spacingBottom = 2,
}: SeriesDownloadHeaderProps) => {
    if (layout === 'settings')
        return (
            <Section spacingTop={spacingTop} spacingBottom={spacingBottom} gap="None">
                <div className="flex flex-col gap-2 pb-6 font-sans">
                    <h1 className={TITLE}>{title}</h1>
                    {seriesTitle && <p className="text-body font-regular text-text-base-secondary">{seriesTitle}</p>}
                </div>
                {(subtitle || description) && (
                    <div className="mb-6 flex flex-col gap-3">
                        {subtitle && (
                            <Cell
                                size="medium"
                                style="primary"
                                title={subtitle}
                                subtitle={settingsLabel}
                                actionType={showChevron ? 'shevron' : 'empty'}
                                onAction={onSettingsClick}
                            />
                        )}
                        {description && <p className="font-sans text-body font-regular text-text-base-tertiary">{description}</p>}
                    </div>
                )}
                {seasons.length > 0 && (
                    <div className={CHIP_ROW} aria-label="Сезоны">
                        {seasons.map((season, index) => (
                            <button
                                key={season.id}
                                type="button"
                                data-state={index === activeIndex ? 'selected' : 'idle'}
                                className="group flex-none cursor-pointer rounded-md border-0 bg-transparent p-0 text-inherit focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-text-base-primary"
                                aria-pressed={index === activeIndex}
                                onClick={() => onSeasonChange?.(index)}
                            >
                                <SimpleTile
                                    label={season.label}
                                    showIcon={false}
                                    status={index === activeIndex ? 'selected' : 'idle'}
                                    className="group-data-[state=idle]:bg-surface-base-elevated group-data-[state=selected]:bg-series-download-season-selected"
                                />
                            </button>
                        ))}
                    </div>
                )}
            </Section>
        );

    return (
        <Section spacingTop={spacingTop} spacingBottom={spacingBottom} gap="None">
            <div className="flex w-full flex-col items-start pb-3 font-sans">
                <h1 className={TITLE}>{title}</h1>
                {subtitle && (
                    <div className="flex max-w-full cursor-pointer items-center gap-1 py-2">
                        <span className="truncate text-body-relaxed font-regular text-text-base-tertiary">{subtitle}</span>
                        {showChevron && <ArrowIcon name="right" size={12} className="shrink-0 opacity-56" />}
                    </div>
                )}
            </div>
            {seasons.length > 0 && (
                <div className={CHIP_ROW}>
                    {seasons.map((season, index) => (
                        <SimpleTile
                            key={season.id}
                            onClick={onSeasonChange ? () => onSeasonChange(index) : undefined}
                            label={season.label}
                            showIcon={false}
                            status={index === activeIndex ? 'selected' : 'idle'}
                        />
                    ))}
                </div>
            )}
        </Section>
    );
};

export const seriesDownloadHeaderMeta = {
    onSettingsClick: { hidden: true },
    onSeasonChange: { hidden: true },
    showChevron: { hidden: true },
    seriesTitle: { hideable: true },
    settingsLabel: { hideable: true },
    description: { hideable: true },
    subtitle: { hideable: true, label: 'Settings' },
    seasons: { hideable: true, label: 'Seasons' },
    activeIndex: { label: 'Active season' },
} satisfies PropMeta<SeriesDownloadHeaderProps>;

export const seriesDownloadHeaderVariants = [
    {
        name: 'Compact · seasons',
        element: (
            <SeriesDownloadHeader
                seasons={[
                    { id: 's1', label: '1 сезон' },
                    { id: 's2', label: '2 сезон' },
                    { id: 's3', label: '3 сезон' },
                ]}
            />
        ),
    },
    {
        name: 'Settings · series',
        element: (
            <SeriesDownloadHeader
                layout="settings"
                title="Загрузка"
                seriesTitle="Блеск"
                subtitle="Full HD 1080, Русский"
                description="Загрузка включает в себя все доступные субтитры. Офлайн-просмотр будет доступен только с выбранным качеством видео и языком"
                seasons={[
                    { id: 's1', label: '1 сезон' },
                    { id: 's2', label: '2 сезон' },
                    { id: 's3', label: '3 сезон' },
                ]}
                spacingBottom={6}
            />
        ),
    },
    {
        name: 'Settings · film',
        element: <SeriesDownloadHeader layout="settings" title="Загрузка" seriesTitle="Фильм" subtitle="HD 720, Русский" seasons={[]} />,
    },
    {
        name: 'Settings · no quality line',
        element: <SeriesDownloadHeader layout="settings" title="Загрузка" subtitle="" seriesTitle="Без настроек" seasons={[]} />,
    },
] satisfies ComponentVariants;

const Preview = () => {
    const [season, setSeason] = useState(0);
    return (
        <div className="grid gap-8 bg-surface-base-page py-6">
            <SeriesDownloadHeader
                layout="settings"
                title="Загрузка"
                seriesTitle="Блеск"
                subtitle="Full HD 1080, Русский"
                description="Загрузка включает в себя все доступные субтитры. Офлайн-просмотр будет доступен только с выбранным качеством видео и языком"
                seasons={[
                    { id: 's1', label: '1 сезон' },
                    { id: 's2', label: '2 сезон' },
                    { id: 's3', label: '3 сезон' },
                ]}
                activeIndex={season}
                onSeasonChange={setSeason}
                spacingBottom={6}
            />
            <SeriesDownloadHeader layout="settings" title="Загрузка" seriesTitle="Фильм" subtitle="HD 720, Русский" seasons={[]} />
            <SeriesDownloadHeader layout="settings" title="Загрузка" subtitle="" seriesTitle="Без настроек" seasons={[]} />
            <SeriesDownloadHeader
                seasons={[
                    { id: 's1', label: '1 сезон' },
                    { id: 's2', label: '2 сезон' },
                    { id: 's3', label: '3 сезон' },
                ]}
            />
        </div>
    );
};

export { SeriesDownloadHeader };
export { Preview as SeriesDownloadHeaderPreview };
