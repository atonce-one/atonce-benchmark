import { BlockHeader } from './BlockHeader';
import { runtimeVars } from './internal/runtime';
import type { ComponentVariants, PropMeta, Text } from './types';

type StorageTone = 'occupied' | 'ivi' | 'free';

type StorageSegment = {
    label: Text;
    value: number;
    tone?: StorageTone;
};

type StorageUsageBarProps = {
    segments?: StorageSegment[];
    occupied?: number;
    ivi?: number;
    free?: number;
    showLegend?: boolean;
    occupiedLabel?: Text;
    iviLabel?: Text;
    freeLabel?: Text;
    className?: Text;
};

const SEGMENT_TONE_CLASS: Record<StorageTone, string> = {
    occupied: 'bg-surface-base-selected',
    ivi: 'bg-surface-brand-primary shadow-storage-usage-bar-ivi',
    free: 'bg-surface-success-primary',
};

const DOT_TONE_CLASS: Record<StorageTone, string> = {
    occupied: 'bg-surface-base-selected',
    ivi: 'bg-surface-brand-primary',
    free: 'bg-surface-success-primary',
};

const defaultSegments: StorageSegment[] = [
    { label: 'Занято', value: 229, tone: 'occupied' },
    { label: 'Занято Иви', value: 38, tone: 'ivi' },
    { label: 'Свободно', value: 93, tone: 'free' },
];

/**
 * Part, not a section. A storage meter split into other files, ivi downloads and free space; not the downloads list.
 * An optional legend can sit with the meter, above the downloads list. Do not replace DownloadsList with it.
 * Copy one of these:
 * - Regular usage — <StorageUsageBar />.
 * - Almost full — <StorageUsageBar segments={[ {label: 'Занято', value: 75, tone: 'occupied'}, {label: 'Занято Иви', value: 23, tone: 'ivi'}, {label: 'Свободно', value: 2, tone: 'free'}, ]} /> (tone occupied or ivi or free).
 * - Without ivi downloads — <StorageUsageBar segments={[ {label: 'Занято', value: 75, tone: 'occupied'}, {label: 'Свободно', value: 25, tone: 'free'}, ]} /> (tone occupied or free).
 * - Without legend — <StorageUsageBar showLegend={false} />.
 * @labels ivi, component
 */
const StorageUsageBar = ({
    segments,
    occupied,
    ivi,
    free,
    showLegend = true,
    occupiedLabel = 'Занято',
    iviLabel = 'Занято Иви',
    freeLabel = 'Свободно',
    className = '',
}: StorageUsageBarProps) => {
    const items =
        segments ??
        (occupied !== undefined || ivi !== undefined || free !== undefined
            ? [
                  { label: occupiedLabel, value: occupied ?? 0, tone: 'occupied' as const },
                  { label: iviLabel, value: ivi ?? 0, tone: 'ivi' as const },
                  { label: freeLabel, value: free ?? 0, tone: 'free' as const },
              ]
            : defaultSegments);
    const values = items.map((item) => (Number.isFinite(item.value) ? Math.max(0, item.value) : 0));
    const maximum = Math.max(...values, 0);
    const scaled = maximum > 0 ? values.map((value) => value / maximum) : values.map(() => 0);
    const total = scaled.reduce((sum, value) => sum + value, 0);
    const shares = scaled.map((value) => (total > 0 ? (value / total) * 100 : 0));
    const description =
        total > 0
            ? items.map((item, index) => item.label + ' ' + Math.round(shares[index] ?? 0) + '%').join(', ')
            : 'Данные о памяти недоступны';
    return (
        <div className={`flex w-full min-w-0 flex-col gap-3 font-sans text-text-base-primary ${className}`}>
            <div className="flex h-1 w-full rounded-storage-usage-bar bg-surface-base-selected" role="img" aria-label={description}>
                {shares.map((share, index) => (
                    <span
                        key={index}
                        className={`block h-full w-runtime shrink-0 first:rounded-l-storage-usage-bar last:rounded-l-none last:rounded-r-storage-usage-bar ${SEGMENT_TONE_CLASS[items[index]?.tone ?? 'occupied']}`}
                        style={runtimeVars({ width: `${share}%` })}
                        data-storage-share={share}
                        aria-hidden="true"
                    />
                ))}
            </div>
            {showLegend && (
                <div className="flex flex-wrap justify-between gap-x-2 gap-y-1" aria-hidden="true">
                    {items.map((item, index) => (
                        <span key={index} className="inline-flex items-center gap-1.5 text-caption font-regular whitespace-nowrap">
                            <span className={`size-2.5 shrink-0 rounded-full ${DOT_TONE_CLASS[item.tone ?? 'occupied']}`} />
                            {item.label}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
};

export const storageUsageBarMeta = {
    occupied: { hidden: true },
    ivi: { hidden: true },
    free: { hidden: true },
    occupiedLabel: { hidden: true },
    iviLabel: { hidden: true },
    freeLabel: { hidden: true },
    className: { hidden: true },
    segments: { label: 'Parts' },
    showLegend: { label: 'Legend' },
} satisfies PropMeta<StorageUsageBarProps>;

export const storageUsageBarVariants = [
    { name: 'Regular usage', element: <StorageUsageBar /> },
    {
        name: 'Almost full',
        element: (
            <StorageUsageBar
                segments={[
                    { label: 'Занято', value: 75, tone: 'occupied' },
                    { label: 'Занято Иви', value: 23, tone: 'ivi' },
                    { label: 'Свободно', value: 2, tone: 'free' },
                ]}
            />
        ),
    },
    {
        name: 'Without ivi downloads',
        element: (
            <StorageUsageBar
                segments={[
                    { label: 'Занято', value: 75, tone: 'occupied' },
                    { label: 'Свободно', value: 25, tone: 'free' },
                ]}
            />
        ),
    },
    {
        name: 'No data',
        element: (
            <StorageUsageBar
                segments={[
                    { label: 'Занято', value: 0, tone: 'occupied' },
                    { label: 'Занято Иви', value: 0, tone: 'ivi' },
                    { label: 'Свободно', value: 0, tone: 'free' },
                ]}
            />
        ),
    },
    { name: 'Without legend', element: <StorageUsageBar showLegend={false} /> },
] satisfies ComponentVariants;

const PREVIEW_CASES: { title: Text; segments: StorageSegment[] }[] = [
    { title: 'Обычное заполнение', segments: defaultSegments },
    {
        title: 'Почти заполнено',
        segments: [
            { label: 'Занято', value: 75, tone: 'occupied' },
            { label: 'Занято Иви', value: 23, tone: 'ivi' },
            { label: 'Свободно', value: 2, tone: 'free' },
        ],
    },
    {
        title: 'Память заполнена',
        segments: [
            { label: 'Занято', value: 75, tone: 'occupied' },
            { label: 'Занято Иви', value: 25, tone: 'ivi' },
            { label: 'Свободно', value: 0, tone: 'free' },
        ],
    },
    {
        title: 'Без загрузок Иви',
        segments: [
            { label: 'Занято', value: 75, tone: 'occupied' },
            { label: 'Свободно', value: 25, tone: 'free' },
        ],
    },
    { title: 'Пустое устройство', segments: [{ label: 'Свободно', value: 100, tone: 'free' }] },
    {
        title: 'Нет данных',
        segments: [
            { label: 'Занято', value: 0, tone: 'occupied' },
            { label: 'Занято Иви', value: 0, tone: 'ivi' },
            { label: 'Свободно', value: 0, tone: 'free' },
        ],
    },
];

const Preview = () => (
    <div className="flex w-storage-usage-bar-preview max-w-full flex-col gap-8 bg-surface-base-page px-4 py-6">
        {PREVIEW_CASES.map((item) => (
            <div key={item.title} className="flex flex-col gap-4">
                <BlockHeader header={item.title} size="section" />
                <StorageUsageBar segments={item.segments} />
            </div>
        ))}
        <div className="flex flex-col gap-4">
            <BlockHeader header="Без легенды" size="section" />
            <StorageUsageBar segments={defaultSegments} showLegend={false} />
        </div>
    </div>
);

export { StorageUsageBar };
export { Preview as StorageUsageBarPreview };
