import { useState } from 'react';
import { DefaultIcon } from './DefaultIcon';
import { Section } from './Section';
import { SymbolIcon } from './SymbolIcon';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type EpisodeDownloadState = 'idle' | 'downloading' | 'paused' | 'completed' | 'error' | 'disabled';

type EpisodeDownloadItem = {
    loading?: 'eager' | 'lazy';
    posterUrl?: ImagePath;
    id?: Text;
    state?: EpisodeDownloadState;
    progress?: Range<0, 100>;
    title: Text;
    duration: Text;
    showDownload?: boolean;
};

type EpisodeDownloadListProps = {
    onAction?: (item: EpisodeDownloadItem, index: number) => void;
    items?: EpisodeDownloadItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

const episodeDownloadDefaultItems: EpisodeDownloadItem[] = [
    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg', title: 'Серия 1', duration: '43 мин' },
    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg', title: 'Серия 2', duration: '43 мин' },
    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: 'Серия 3', duration: '54 мин' },
];

const ACTION = 'relative flex size-5 shrink-0 items-center justify-center border-0 bg-transparent p-0 text-text-base-primary';

/**
 * Section. A vertical list of episodes to download, each with a still, title, status and a download action; not the list of finished downloads.
 * Episodes offered for download. Do not confuse it with DownloadsList or with ChapterCard.
 * Copy one of these:
 * - Ready to download — <EpisodeDownloadList />.
 * - Download states — <EpisodeDownloadList items={[ {id: 'downloading', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg', title: 'Серия 1', duration: '43 мин', state: 'downloading', progress: 25}, {id: 'paused', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg', title: 'Серия 2', duration: '43 мин', state: 'paused', progress: 60}, {id: 'completed', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: 'Серия 3', duration: '54 мин', state: 'completed'}, ]} /> (state downloading or paused or completed).
 * - Error and unavailable — <EpisodeDownloadList items={[ {id: 'error', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg', title: 'Серия 4', duration: '44 мин', state: 'error'}, {id: 'disabled', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg', title: 'Серия 5', duration: '46 мин', state: 'disabled'}, ]} /> (state error or disabled).
 * - Without action or still — <EpisodeDownloadList items={[ {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep6.jpg', title: 'Без действия', duration: '43 мин', showDownload: false}, {title: 'Без обложки', duration: '43 мин', showDownload: false}, ]} />.
 * @labels ivi, section
 */
const EpisodeDownloadList = ({ items = episodeDownloadDefaultItems, onAction, spacingTop = 0, spacingBottom = 6 }: EpisodeDownloadListProps) => (
    <Section spacingTop={spacingTop} spacingBottom={spacingBottom} gap="None">
        <div className="flex w-full flex-col gap-3 font-sans">
            {items.map((item, index) => {
                const state = item.state || 'idle';
                const progress = Number.isFinite(item.progress) ? Math.round(Math.max(0, Math.min(100, item.progress ?? 0))) : 0;
                const status =
                    state === 'downloading' ? `загружено... ${progress}%`
                    : state === 'paused' ? `Приостановлено · ${progress}%`
                    : state === 'completed' ? 'Загружено'
                    : state === 'error' ? 'Не удалось загрузить'
                    : item.duration;
                const actionLabel =
                    state === 'downloading' ? 'Остановить загрузку'
                    : state === 'paused' ? 'Продолжить загрузку'
                    : state === 'error' ? 'Повторить загрузку'
                    : 'Загрузить';
                return (
                    <div className="flex h-episode-download-still-height w-full items-center gap-4" key={item.id || index} data-download-state={state}>
                        <div className="relative h-episode-download-still-height w-episode-download-still-width shrink-0 overflow-hidden rounded-md bg-surface-base-plate tablet:rounded-lg">
                            {item.posterUrl && (
                                <img
                                    src={item.posterUrl}
                                    alt=""
                                    className="block size-full object-cover"
                                    loading={item.loading ?? (index === 0 ? 'eager' : 'lazy')}
                                    decoding="async"
                                />
                            )}
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col gap-1">
                            <span className="truncate text-body font-medium text-text-base-primary">{item.title}</span>
                            <span className="truncate text-caption font-regular text-text-base-tertiary">{status}</span>
                        </div>
                        {item.showDownload !== false &&
                            (state === 'completed' ? (
                                <span className={ACTION} aria-label={`${item.title}: загружено`}>
                                    <SymbolIcon name="success" size={20} color="currentColor" className="text-text-success-primary" />
                                </span>
                            ) : (
                                <button
                                    type="button"
                                    className={`${ACTION} cursor-pointer before:absolute before:-inset-3 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-5 focus-visible:outline-text-base-primary disabled:cursor-default disabled:opacity-32`}
                                    disabled={state === 'disabled'}
                                    aria-label={`${actionLabel}: ${item.title}`}
                                    onClick={() => onAction?.(item, index)}
                                >
                                    {state === 'downloading' ? (
                                        <span
                                            className="relative grid size-5 place-items-center"
                                            role="progressbar"
                                            aria-label={`Загрузка: ${item.title}`}
                                            aria-valuemin={0}
                                            aria-valuemax={100}
                                            aria-valuenow={progress}
                                        >
                                            <img
                                                src="/asset-manager/ivi/ios/files/images/episode-loader.svg"
                                                alt=""
                                                aria-hidden="true"
                                                className="block size-5 object-contain"
                                                width={20}
                                                height={20}
                                                draggable={false}
                                            />
                                        </span>
                                    ) : (
                                        <DefaultIcon name="download" size={20} />
                                    )}
                                </button>
                            ))}
                    </div>
                );
            })}
        </div>
    </Section>
);

export const episodeDownloadListMeta = {
    onAction: { hidden: true },
    items: { label: 'Episodes' },
} satisfies PropMeta<EpisodeDownloadListProps>;

export const episodeDownloadListVariants = [
    { name: 'Ready to download', element: <EpisodeDownloadList /> },
    {
        name: 'Download states',
        element: (
            <EpisodeDownloadList
                items={[
                    { id: 'downloading', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg', title: 'Серия 1', duration: '43 мин', state: 'downloading', progress: 25 },
                    { id: 'paused', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg', title: 'Серия 2', duration: '43 мин', state: 'paused', progress: 60 },
                    { id: 'completed', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: 'Серия 3', duration: '54 мин', state: 'completed' },
                ]}
            />
        ),
    },
    {
        name: 'Error and unavailable',
        element: (
            <EpisodeDownloadList
                items={[
                    { id: 'error', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg', title: 'Серия 4', duration: '44 мин', state: 'error' },
                    { id: 'disabled', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg', title: 'Серия 5', duration: '46 мин', state: 'disabled' },
                ]}
            />
        ),
    },
    {
        name: 'Without action or still',
        element: (
            <EpisodeDownloadList
                items={[
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep6.jpg', title: 'Без действия', duration: '43 мин', showDownload: false },
                    { title: 'Без обложки', duration: '43 мин', showDownload: false },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => {
    const [demo, setDemo] = useState<EpisodeDownloadItem>({ ...episodeDownloadDefaultItems[0], state: 'downloading', progress: 25 });
    return (
        <div className="grid gap-6 bg-surface-base-page py-6">
            <EpisodeDownloadList />
            <EpisodeDownloadList
                items={(['idle', 'downloading', 'paused', 'completed', 'error', 'disabled'] as const).map((state, index) => ({
                    ...episodeDownloadDefaultItems[index % 3],
                    id: state,
                    title: state,
                    state,
                    progress: 25,
                }))}
            />
            <EpisodeDownloadList
                items={[
                    { ...episodeDownloadDefaultItems[0], title: 'Без действия', showDownload: false },
                    { title: 'Без обложки', duration: '43 мин', showDownload: false },
                ]}
            />
            <EpisodeDownloadList
                items={[demo]}
                onAction={() => setDemo({ ...demo, state: demo.state === 'downloading' ? 'paused' : 'downloading' })}
            />
        </div>
    );
};

export { EpisodeDownloadList };
export { Preview as EpisodeDownloadListPreview };
