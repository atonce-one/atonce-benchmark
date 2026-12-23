import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Button } from '@ds/components/Button';
import { ArrowIcon } from '@ds/components/ArrowIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { GradeIcon } from '@ds/components/GradeIcon';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import type { ComponentVariants, PropMeta, Range, Text } from '@ds/components/types';

type TitleActionsLayout = 'grid' | 'row';

type TitleAction = 'add' | 'download' | 'share' | 'rate';

type TitleDownloadState = 'idle' | 'downloading' | 'downloaded';

type TitleRating = 'like' | 'dislike' | null;

type TitleActionsLabels = {
    add?: Text;
    added?: Text;
    download?: Text;
    downloading?: Text;
    downloaded?: Text;
    share?: Text;
    shared?: Text;
    rate?: Text;
    like?: Text;
    liked?: Text;
    dislike?: Text;
    disliked?: Text;
    back?: Text;
    cancelDownload?: Text;
    removeDownload?: Text;
};

type CandidateTitleActionsProps = {
    layout?: TitleActionsLayout;
    added?: boolean;
    defaultAdded?: boolean;
    onAddedChange?: (added: boolean) => void;
    downloadState?: TitleDownloadState;
    defaultDownloadState?: TitleDownloadState;
    downloadProgress?: Range<0, 100>;
    onDownloadStateChange?: (state: TitleDownloadState) => void;
    shared?: boolean;
    onShareClick?: () => void;
    rating?: TitleRating;
    defaultRating?: TitleRating;
    onRatingChange?: (rating: TitleRating) => void;
    ratingOpen?: boolean;
    defaultRatingOpen?: boolean;
    onRatingOpenChange?: (open: boolean) => void;
    enabled?: boolean;
    enabledActions?: TitleAction[];
    pressedAction?: TitleAction;
    labels?: TitleActionsLabels;
    ariaLabel?: Text;
};

type CaptionTone = 'default' | 'confirm' | 'active';

type ActionCellProps = {
    id: TitleAction | 'like' | 'dislike' | 'back';
    icon: ReactNode;
    caption: Text;
    tone?: CaptionTone;
    ariaLabel: Text;
    ariaPressed?: boolean;
    enabled?: boolean;
    pressed?: boolean;
    /** Announce caption changes, used by the share confirmation. */
    live?: boolean;
    /** Expose the caption as a progress value. */
    progress?: number;
    wide?: boolean;
    onClick: () => void;
};

const DEFAULT_LABELS: Required<TitleActionsLabels> = {
    add: 'Add to list',
    added: 'Added',
    download: 'Download',
    downloading: 'Downloading',
    downloaded: 'Downloaded',
    share: 'Share',
    shared: 'Shared',
    rate: 'Rate',
    like: 'Like',
    liked: 'Liked',
    dislike: 'Dislike',
    disliked: 'Disliked',
    back: 'Back',
    cancelDownload: 'Cancel download',
    removeDownload: 'Remove download',
};

const ALL_ACTIONS: TitleAction[] = ['add', 'download', 'share', 'rate'];

const SHARE_CONFIRM_MS = 2000;
const DOWNLOAD_TICK_MS = 160;
const DOWNLOAD_STEP = 4;

const ACTIONS_LAYOUT_CLASS: Record<TitleActionsLayout, string> = {
    grid: 'grid-cols-2',
    row: 'grid-cols-4',
};

const RATING_LAYOUT_CLASS: Record<TitleActionsLayout, string> = {
    grid: 'grid-cols-2',
    row: 'grid-cols-3',
};

const CAPTION_TONE_CLASS: Record<CaptionTone, string> = {
    default: 'text-text-base-secondary',
    confirm: 'text-text-base-primary',
    active: 'text-text-brand-primary',
};

const clampProgress = (value: number) => (Number.isFinite(value) ? Math.round(Math.max(0, Math.min(100, value))) : 0);

/** The value from outside wins; without it the component keeps its own. */
const useControllable = <T,>(value: T | undefined, initial: T, onChange?: (next: T) => void): [T, (next: T) => void] => {
    const [local, setLocal] = useState<T>(initial);
    const update = (next: T) => {
        if (value === undefined) setLocal(next);
        onChange?.(next);
    };
    return [value === undefined ? local : value, update];
};

const DownloadRing = ({ progress }: { progress: number }) => (
    <span className="relative flex size-5 items-center justify-center">
        <svg className="absolute inset-0 size-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <circle className="text-icon-base-primary" cx="10" cy="10" r="9" fill="none" stroke="currentColor" strokeOpacity="0.24" strokeWidth="2" />
            <circle
                className="text-text-brand-primary"
                cx="10"
                cy="10"
                r="9"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                pathLength={100}
                strokeDasharray={`${progress} 100`}
                transform="rotate(-90 10 10)"
            />
        </svg>
        <SymbolIcon name="close" size={8} color="currentColor" className="text-icon-base-primary" />
    </span>
);

const ActionCell = ({
    id,
    icon,
    caption,
    tone = 'default',
    ariaLabel,
    ariaPressed,
    enabled = true,
    pressed = false,
    live = false,
    progress,
    wide = false,
    onClick,
}: ActionCellProps) => {
    const captionClass = [
        '-mx-1 block truncate text-center text-caption font-regular',
        CAPTION_TONE_CLASS[tone],
        enabled ? '' : 'opacity-32',
    ].join(' ');

    return (
        <div data-action={id} className={['flex min-w-0 flex-col gap-1', wide ? 'col-span-2' : ''].join(' ')}>
            <div className="flex w-full tap-highlight-transparent *:w-full">
                <Button
                    style="secondaryOverlay"
                    size={48}
                    iconMode="onlyIcon"
                    paddingX="empty"
                    assetSize="medium"
                    fullWidth
                    state={pressed ? 'pressed' : 'idle'}
                    disabled={!enabled}
                    ariaLabel={ariaLabel}
                    ariaPressed={ariaPressed}
                    onClick={onClick}
                    icon={icon}
                />
            </div>
            {progress !== undefined ? (
                <span
                    className={captionClass}
                    role="progressbar"
                    aria-label={ariaLabel}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progress}
                >
                    {caption}
                </span>
            ) : live ? (
                <span className={captionClass} role="status">
                    {caption}
                </span>
            ) : (
                <span className={captionClass} aria-hidden="true">
                    {caption}
                </span>
            )}
        </div>
    );
};

/**
 * Part, not a section. A pad of four captioned icon buttons for a title: add to list, download, share and rate; not the poster bar CardActions and not one Button.
 * Place it inside a tile or card that already owns the plate and padding. It draws no plate and no heading, and keeps its size in every state.
 * The download ring is drawn from raw SVG because the design system has no determinate progress ring.
 * Copy one of these:
 * - Two by two — <CandidateTitleActions />.
 * - One row — <CandidateTitleActions layout="row" />.
 * - Added and liked — <CandidateTitleActions defaultAdded defaultRating="like" />.
 * - Downloading · 40% — <CandidateTitleActions downloadState="downloading" downloadProgress={40} />.
 * - Downloaded — <CandidateTitleActions defaultDownloadState="downloaded" />.
 * - Rating choice — <CandidateTitleActions defaultRatingOpen />.
 * - Download unavailable — <CandidateTitleActions enabledActions={['add', 'share', 'rate']} />.
 * - Disabled — <CandidateTitleActions enabled={false} />.
 * @labels ivi, component, candidate
 */
const CandidateTitleActions = ({
    layout = 'grid',
    added,
    defaultAdded = false,
    onAddedChange,
    downloadState,
    defaultDownloadState = 'idle',
    downloadProgress,
    onDownloadStateChange,
    shared,
    onShareClick,
    rating,
    defaultRating = null,
    onRatingChange,
    ratingOpen,
    defaultRatingOpen = false,
    onRatingOpenChange,
    enabled = true,
    enabledActions = ALL_ACTIONS,
    pressedAction,
    labels,
    ariaLabel = 'Title actions',
}: CandidateTitleActionsProps) => {
    const text = { ...DEFAULT_LABELS, ...labels };

    const [isAdded, setAdded] = useControllable(added, defaultAdded, onAddedChange);
    const [download, setDownload] = useControllable(downloadState, defaultDownloadState, onDownloadStateChange);
    const [currentRating, setRating] = useControllable<TitleRating>(rating, defaultRating, onRatingChange);
    const [isRatingOpen, setRatingOpen] = useControllable(ratingOpen, defaultRatingOpen, onRatingOpenChange);

    const [localProgress, setLocalProgress] = useState(0);
    const [shareCount, setShareCount] = useState(0);
    const [shareConfirmed, setShareConfirmed] = useState(false);

    const rootRef = useRef<HTMLDivElement>(null);
    const moveFocus = useRef(false);

    // Without download props the pad runs the progress itself, so it works on its own.
    const runsOwnDownload = downloadState === undefined && downloadProgress === undefined;
    const progress = clampProgress(downloadProgress ?? localProgress);

    useEffect(() => {
        if (!runsOwnDownload || download !== 'downloading') return undefined;
        const timer = setTimeout(() => {
            if (localProgress >= 100) setDownload('downloaded');
            else setLocalProgress(Math.min(100, localProgress + DOWNLOAD_STEP));
        }, DOWNLOAD_TICK_MS);
        return () => clearTimeout(timer);
    }, [runsOwnDownload, download, localProgress]);

    useEffect(() => {
        if (shareCount === 0) return undefined;
        const timer = setTimeout(() => setShareConfirmed(false), SHARE_CONFIRM_MS);
        return () => clearTimeout(timer);
    }, [shareCount]);

    // The pressed button leaves the page when the pad swaps, so focus follows the swap.
    useEffect(() => {
        if (!moveFocus.current) return;
        moveFocus.current = false;
        const target = isRatingOpen ? (currentRating ?? 'like') : 'rate';
        rootRef.current?.querySelector<HTMLElement>(`[data-action="${target}"] button`)?.focus({ preventScroll: true });
    }, [isRatingOpen]);

    const isEnabled = (action: TitleAction) => enabled && enabledActions.includes(action);

    const handleDownload = () => {
        if (download === 'idle') {
            setLocalProgress(0);
            setDownload('downloading');
        } else {
            setDownload('idle');
        }
    };

    const handleShare = () => {
        setShareConfirmed(true);
        setShareCount((count) => count + 1);
        onShareClick?.();
    };

    const toggleRatingOpen = (open: boolean) => {
        moveFocus.current = true;
        setRatingOpen(open);
    };

    const handleRate = (value: 'like' | 'dislike') => {
        setRating(currentRating === value ? null : value);
        toggleRatingOpen(false);
    };

    const isShared = shared ?? shareConfirmed;
    const isDownloading = download === 'downloading';
    const isDownloaded = download === 'downloaded';

    if (isRatingOpen) {
        return (
            <div
                ref={rootRef}
                role="group"
                aria-label={text.rate}
                className={['grid w-full gap-x-2 gap-y-3 font-sans', RATING_LAYOUT_CLASS[layout]].join(' ')}
            >
                <ActionCell
                    id="like"
                    icon={<GradeIcon name={currentRating === 'like' ? 'thumb_up_solid' : 'thumb_up'} size={20} />}
                    caption={text.like}
                    tone={currentRating === 'like' ? 'active' : 'default'}
                    ariaLabel={text.like}
                    ariaPressed={currentRating === 'like'}
                    enabled={isEnabled('rate')}
                    onClick={() => handleRate('like')}
                />
                <ActionCell
                    id="dislike"
                    icon={<GradeIcon name={currentRating === 'dislike' ? 'thumb_down_solid' : 'thumb_down'} size={20} />}
                    caption={text.dislike}
                    tone={currentRating === 'dislike' ? 'active' : 'default'}
                    ariaLabel={text.dislike}
                    ariaPressed={currentRating === 'dislike'}
                    enabled={isEnabled('rate')}
                    onClick={() => handleRate('dislike')}
                />
                <ActionCell
                    id="back"
                    icon={<ArrowIcon name="left" size={20} color="currentColor" className="text-icon-base-primary" />}
                    caption={text.back}
                    ariaLabel={text.back}
                    enabled={enabled}
                    wide={layout === 'grid'}
                    onClick={() => toggleRatingOpen(false)}
                />
            </div>
        );
    }

    return (
        <div
            ref={rootRef}
            role="group"
            aria-label={ariaLabel}
            className={['grid w-full gap-x-2 gap-y-3 font-sans', ACTIONS_LAYOUT_CLASS[layout]].join(' ')}
        >
            <ActionCell
                id="add"
                icon={
                    <DefaultIcon
                        name={isAdded ? 'favorite_remove' : 'favorite'}
                        size={20}
                        color="currentColor"
                        className="text-icon-base-primary"
                    />
                }
                caption={isAdded ? text.added : text.add}
                tone={isAdded ? 'active' : 'default'}
                ariaLabel={text.add}
                ariaPressed={isAdded}
                enabled={isEnabled('add')}
                pressed={pressedAction === 'add'}
                onClick={() => setAdded(!isAdded)}
            />
            <ActionCell
                id="download"
                icon={
                    isDownloading ? (
                        <DownloadRing progress={progress} />
                    ) : isDownloaded ? (
                        <SymbolIcon name="success" size={20} color="currentColor" className="text-icon-base-primary" />
                    ) : (
                        <DefaultIcon name="download" size={20} color="currentColor" className="text-icon-base-primary" />
                    )
                }
                caption={isDownloading ? text.downloading : isDownloaded ? text.downloaded : text.download}
                tone={isDownloaded ? 'active' : 'default'}
                ariaLabel={isDownloading ? text.cancelDownload : isDownloaded ? `${text.downloaded}. ${text.removeDownload}` : text.download}
                enabled={isEnabled('download')}
                pressed={pressedAction === 'download'}
                progress={isDownloading ? progress : undefined}
                onClick={handleDownload}
            />
            <ActionCell
                id="share"
                icon={<DefaultIcon name="share" size={20} color="currentColor" className="text-icon-base-primary" />}
                caption={isShared ? text.shared : text.share}
                tone={isShared ? 'confirm' : 'default'}
                ariaLabel={text.share}
                enabled={isEnabled('share')}
                pressed={pressedAction === 'share'}
                live
                onClick={handleShare}
            />
            <ActionCell
                id="rate"
                icon={
                    <GradeIcon
                        name={currentRating === 'like' ? 'thumb_up_solid' : currentRating === 'dislike' ? 'thumb_down_solid' : 'thumb_up'}
                        size={20}
                    />
                }
                caption={currentRating === 'like' ? text.liked : currentRating === 'dislike' ? text.disliked : text.rate}
                tone={currentRating ? 'active' : 'default'}
                ariaLabel={currentRating ? `${text.rate}: ${currentRating === 'like' ? text.liked : text.disliked}` : text.rate}
                ariaPressed={currentRating !== null}
                enabled={isEnabled('rate')}
                pressed={pressedAction === 'rate'}
                onClick={() => toggleRatingOpen(true)}
            />
        </div>
    );
};

export const candidateTitleActionsMeta = {
    added: { label: 'Added to list' },
    defaultAdded: { hidden: true },
    onAddedChange: { hidden: true },
    downloadState: { label: 'Download' },
    defaultDownloadState: { hidden: true },
    onDownloadStateChange: { hidden: true },
    shared: { label: 'Share confirmed' },
    onShareClick: { hidden: true },
    defaultRating: { hidden: true },
    onRatingChange: { hidden: true },
    ratingOpen: { label: 'Rating choice open' },
    defaultRatingOpen: { hidden: true },
    onRatingOpenChange: { hidden: true },
    ariaLabel: { hidden: true },
} satisfies PropMeta<CandidateTitleActionsProps>;

export const candidateTitleActionsVariants = [
    { name: 'Two by two', element: <CandidateTitleActions /> },
    { name: 'One row', element: <CandidateTitleActions layout="row" /> },
    { name: 'Added and liked', element: <CandidateTitleActions defaultAdded defaultRating="like" /> },
    { name: 'Downloading · 40%', element: <CandidateTitleActions downloadState="downloading" downloadProgress={40} /> },
    { name: 'Downloaded', element: <CandidateTitleActions defaultDownloadState="downloaded" /> },
    { name: 'Rating choice', element: <CandidateTitleActions defaultRatingOpen /> },
    { name: 'Download unavailable', element: <CandidateTitleActions enabledActions={['add', 'share', 'rate']} /> },
    { name: 'Disabled', element: <CandidateTitleActions enabled={false} /> },
] satisfies ComponentVariants;

const PreviewTile = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="flex min-w-0 flex-col gap-2">
        <span className="font-sans text-caption font-regular text-text-base-tertiary">{title}</span>
        <div className="rounded-lg bg-surface-base-plate p-3">{children}</div>
    </div>
);

const Preview = () => {
    const [added, setAdded] = useState(true);
    return (
        <div className="flex flex-col gap-6 bg-surface-base-page p-4">
            <div className="grid grid-cols-2 gap-3">
                <PreviewTile title="Interactive">
                    <CandidateTitleActions />
                </PreviewTile>
                <PreviewTile title="Rating choice">
                    <CandidateTitleActions defaultRatingOpen />
                </PreviewTile>
                <PreviewTile title="Downloading">
                    <CandidateTitleActions downloadState="downloading" downloadProgress={40} />
                </PreviewTile>
                <PreviewTile title="Active">
                    <CandidateTitleActions defaultAdded defaultDownloadState="downloaded" defaultRating="like" />
                </PreviewTile>
                <PreviewTile title="Shared, add pressed">
                    <CandidateTitleActions shared pressedAction="add" />
                </PreviewTile>
                <PreviewTile title="Disliked, controlled">
                    <CandidateTitleActions added={added} onAddedChange={setAdded} defaultRating="dislike" />
                </PreviewTile>
                <PreviewTile title="Download unavailable">
                    <CandidateTitleActions enabledActions={['add', 'share', 'rate']} />
                </PreviewTile>
                <PreviewTile title="Disabled">
                    <CandidateTitleActions enabled={false} />
                </PreviewTile>
            </div>
            <PreviewTile title="One row">
                <CandidateTitleActions layout="row" />
            </PreviewTile>
            <PreviewTile title="One row, rating choice">
                <CandidateTitleActions layout="row" defaultRatingOpen defaultRating="like" />
            </PreviewTile>
        </div>
    );
};

export { CandidateTitleActions };
export { Preview as CandidateTitleActionsPreview };
