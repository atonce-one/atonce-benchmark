import type { ReactNode } from 'react';
import { AgeBadge } from './AgeBadge';
import { DefaultIcon } from './DefaultIcon';
import type { ComponentVariants, ImagePath, Multiline, PropMeta, Text } from './types';

type StatusType = 'default' | 'success' | 'subscription' | 'error' | 'preorder';

type BroadPosterBlockProps = {
    loading?: 'eager' | 'lazy';
    posterImage?: ImagePath;
    title?: Text;
    subtitle?: Multiline;
    duration?: Text;
    status?: StatusType;
    statusText?: Text;
    showPoster?: boolean;
    showDownload?: boolean;
    showAgeBadge?: boolean;
    age?: '0+' | '6+' | '12+' | '16+' | '18+';
    className?: Text;
};

const STATUS_CLASS: Record<StatusType, string> = {
    default: 'text-text-base-tertiary',
    success: 'text-badge-beirut',
    subscription: 'text-badge-madrid',
    error: 'text-badge-hanoi',
    preorder: 'text-badge-alexandria',
};

const STATUS_TEXT: Record<StatusType, string> = {
    default: 'Free',
    success: '42 MB',
    subscription: 'By subscription',
    error: 'Something went wrong',
    preorder: 'Preorder',
};

type BroadPosterBlockLayout = 'plain' | 'download';

const ROW_CLASS: Record<BroadPosterBlockLayout, string> = {
    plain: 'items-start gap-3',
    download: 'items-center gap-2',
};

const TEXT_BLOCK_CLASS: Record<BroadPosterBlockLayout, string> = {
    plain: '',
    download: 'gap-3',
};

const SECONDARY_LINE = 'truncate text-caption font-regular text-text-base-tertiary';

/**
 * Part, not a section. One wide row: poster, title, metadata, a status line and an optional download icon; not a downloads list.
 * DownloadsList is built from these rows. Do not take the whole list, and do not use it as the continue-watching shelf.
 * Copy one of these:
 * - Free — <BroadPosterBlock posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" statusText="Бесплатно" />.
 * - By subscription — <BroadPosterBlock posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" status="subscription" statusText="По подписке" />.
 * - Downloaded — <BroadPosterBlock posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" status="success" statusText="42 МБ" showDownload />.
 * - Error — <BroadPosterBlock posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" status="error" statusText="Что-то пошло не так" />.
 * - With age badge — <BroadPosterBlock posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" showAgeBadge age="18+" />.
 * - No poster — <BroadPosterBlock showPoster={false} status="preorder" />.
 * @labels ivi, component
 */
const BroadPosterBlock = ({
    loading = 'lazy',
    posterImage = '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg',
    title = '13 клиническая',
    subtitle = '2022, Россия, Детективы, Фантастика',
    duration = '1 сезон, 16+',
    status = 'default',
    statusText,
    showPoster = true,
    showDownload = false,
    showAgeBadge = false,
    age = '6+',
    className = '',
}: BroadPosterBlockProps) => {
    const layout: BroadPosterBlockLayout = showDownload ? 'download' : 'plain';
    return (
        <div className={['flex h-broad-poster w-full font-sans', ROW_CLASS[layout], className].filter(Boolean).join(' ')}>
            {showPoster && (
                <div className="relative h-broad-poster w-broad-poster-image shrink-0 overflow-hidden rounded-md">
                    <img loading={loading} decoding="async" src={posterImage} alt={title} className="block size-full object-cover" />
                    {showAgeBadge && (
                        <div className="absolute right-1.5 bottom-1.5">
                            <AgeBadge age={age} />
                        </div>
                    )}
                </div>
            )}

            <div className={`flex h-broad-poster min-w-0 flex-1 flex-col justify-between ${TEXT_BLOCK_CLASS[layout]}`}>
                <div className="flex w-full flex-col gap-2">
                    <div className="flex w-full flex-col gap-0.5">
                        <span className="truncate text-body font-medium text-text-base-primary-strong">{title}</span>
                        <span className={SECONDARY_LINE}>{subtitle}</span>
                    </div>
                    <span className={SECONDARY_LINE}>{duration}</span>
                </div>
                <span className={`text-caption font-regular whitespace-pre-wrap ${STATUS_CLASS[status]}`}>
                    {statusText || STATUS_TEXT[status]}
                </span>
            </div>

            {showDownload && (
                <div className="flex shrink-0 items-center justify-center opacity-56">
                    <DefaultIcon name="download" size={20} />
                </div>
            )}
        </div>
    );
};

export const broadPosterBlockMeta = {
    loading: { hidden: true },
    showPoster: { hidden: true },
    showAgeBadge: { hidden: true },
    className: { hidden: true },
    posterImage: { hideable: true, label: 'Poster' },
    subtitle: { hideable: true },
    duration: { hideable: true },
    statusText: { hideable: true, label: 'Status text' },
    showDownload: { hideable: true, label: 'Download icon' },
    age: { hideable: true },
} satisfies PropMeta<BroadPosterBlockProps>;

export const broadPosterBlockVariants = [
    {
        name: 'Free',
        element: (
            <BroadPosterBlock
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                statusText="Бесплатно"
            />
        ),
    },
    {
        name: 'By subscription',
        element: (
            <BroadPosterBlock
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                status="subscription"
                statusText="По подписке"
            />
        ),
    },
    {
        name: 'Downloaded',
        element: (
            <BroadPosterBlock
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                status="success"
                statusText="42 МБ"
                showDownload
            />
        ),
    },
    {
        name: 'Error',
        element: (
            <BroadPosterBlock
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                status="error"
                statusText="Что-то пошло не так"
            />
        ),
    },
    {
        name: 'With age badge',
        element: (
            <BroadPosterBlock
                posterImage="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                showAgeBadge
                age="18+"
            />
        ),
    },
    { name: 'No poster', element: <BroadPosterBlock title="13 клиническая" showPoster={false} statusText="Предзаказ" status="preorder" /> },
] satisfies ComponentVariants;

const DEMO_POSTER = '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg';

const PreviewSection = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="text-callout font-medium text-text-base-tertiary">{title}</span>
        {children}
    </div>
);

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-6 font-sans">
        <PreviewSection title="Status">
            <BroadPosterBlock posterImage={DEMO_POSTER} title="Default" status="default" />
            <BroadPosterBlock posterImage={DEMO_POSTER} title="Success" status="success" />
            <BroadPosterBlock posterImage={DEMO_POSTER} title="Subscription" status="subscription" />
            <BroadPosterBlock posterImage={DEMO_POSTER} title="Error" status="error" />
            <BroadPosterBlock posterImage={DEMO_POSTER} title="Preorder" status="preorder" />
        </PreviewSection>
        <PreviewSection title="With Download">
            <BroadPosterBlock posterImage={DEMO_POSTER} title="Скачано" status="success" showDownload />
        </PreviewSection>
        <PreviewSection title="Age Badge">
            <BroadPosterBlock posterImage={DEMO_POSTER} title="С рейтингом" showAgeBadge age="18+" />
        </PreviewSection>
        <PreviewSection title="No Poster">
            <BroadPosterBlock title="Без постера" showPoster={false} statusText="Custom status" />
        </PreviewSection>
    </div>
);

export { BroadPosterBlock };
export { Preview as BroadPosterBlockPreview };
