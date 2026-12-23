import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode, Ref } from 'react';
import { Button } from '@ds/components/Button';
import { ButtonLoader } from '@ds/components/ButtonLoader';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { GradeIcon } from '@ds/components/GradeIcon';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import type { ComponentVariants, PropMeta, Range, Text } from '@ds/components/types';

type TitleActionType = 'favorite' | 'download' | 'share' | 'rate';

type TitleDownloadStatus = 'idle' | 'downloading' | 'downloaded';

type CandidateTitleActionsProps = {
    addText?: Text;
    addedText?: Text;
    downloadText?: Text;
    downloadingText?: Text;
    downloadedText?: Text;
    shareText?: Text;
    sharedText?: Text;
    rateText?: Text;
    ratedText?: Text;
    scaleTitle?: Text;
    isFavorite?: boolean;
    downloadStatus?: TitleDownloadStatus;
    rating?: Range<0, 10>;
    defaultScaleOpen?: boolean;
    enabledActions?: TitleActionType[];
    onFavoriteChange?: (isFavorite: boolean) => void;
    onDownloadStatusChange?: (status: TitleDownloadStatus) => void;
    onShareClick?: () => void;
    onRatingChange?: (rating: number) => void;
    ariaLabel?: Text;
    closeAriaLabel?: Text;
};

type ActionButtonProps = {
    icon: ReactNode;
    text: Text;
    active?: boolean;
    enabled: boolean;
    pressed?: boolean;
    expanded?: boolean;
    busy?: boolean;
    controls?: string;
    buttonRef?: Ref<HTMLButtonElement>;
    onClick: () => void;
};

type Timer = ReturnType<typeof setTimeout>;

const SCORES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const ALL_ACTIONS: TitleActionType[] = ['favorite', 'download', 'share', 'rate'];

const NEXT_DOWNLOAD_STATUS: Record<TitleDownloadStatus, TitleDownloadStatus> = {
    idle: 'downloading',
    downloading: 'idle',
    downloaded: 'idle',
};

const SHARE_CONFIRM_MS = 2000;
const DOWNLOAD_MS = 2400;
// Long enough to see the chosen score light up before the scale closes.
const SCALE_CLOSE_MS = 240;

const ActionButton = ({ icon, text, active = false, enabled, pressed, expanded, busy, controls, buttonRef, onClick }: ActionButtonProps) => (
    <button
        ref={buttonRef}
        type="button"
        disabled={!enabled}
        aria-pressed={pressed}
        aria-expanded={expanded}
        aria-controls={controls}
        aria-busy={busy}
        onClick={onClick}
        className={[
            'flex min-w-0 flex-1 cursor-pointer flex-col items-center gap-2 tap-highlight-transparent',
            'transition-opacity duration-200 active:opacity-72 motion-reduce:transition-none',
            'focus-visible:rounded-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-inverse-primary',
            'disabled:cursor-default disabled:opacity-32',
        ].join(' ')}
    >
        <span aria-hidden="true" className="flex size-5 shrink-0 items-center justify-center text-icon-base-primary">
            {icon}
        </span>
        <span
            aria-live="polite"
            className={`w-full truncate text-center font-sans text-caption font-regular ${active ? 'text-text-base-primary' : 'text-text-base-secondary'}`}
        >
            {text}
        </span>
    </button>
);

/**
 * Part, not a section. A row of four equal title actions, icon over caption: add to list, download, share and rate; not the poster bar and not the Watch button.
 * Place it inside a full-width tile: it has no background, radius or outer padding. Rate opens a 1–10 scale under the row. Do not confuse it with CardActions, which has no captions.
 * Copy one of these:
 * - Default — <CandidateTitleActions />.
 * - Added and downloaded — <CandidateTitleActions isFavorite downloadStatus="downloaded" />.
 * - Downloading — <CandidateTitleActions downloadStatus="downloading" />.
 * - Rated — <CandidateTitleActions rating={8} />.
 * - Scale open — <CandidateTitleActions defaultScaleOpen />.
 * - Download unavailable — <CandidateTitleActions enabledActions={['favorite', 'share', 'rate']} />.
 * @labels ivi, component, candidate
 */
const CandidateTitleActions = ({
    addText = 'Add to list',
    addedText = 'Added',
    downloadText = 'Download',
    downloadingText = 'Downloading',
    downloadedText = 'Downloaded',
    shareText = 'Share',
    sharedText = 'Shared',
    rateText = 'Rate',
    ratedText = 'Rated',
    scaleTitle = 'Your rating',
    isFavorite,
    downloadStatus,
    rating,
    defaultScaleOpen = false,
    enabledActions = ALL_ACTIONS,
    onFavoriteChange,
    onDownloadStatusChange,
    onShareClick,
    onRatingChange,
    ariaLabel = 'Title actions',
    closeAriaLabel = 'Close rating',
}: CandidateTitleActionsProps) => {
    const scaleId = useId();
    const rateRef = useRef<HTMLButtonElement>(null);
    const scoresRef = useRef<HTMLDivElement>(null);
    const downloadTimer = useRef<Timer | undefined>(undefined);
    const shareTimer = useRef<Timer | undefined>(undefined);
    const closeTimer = useRef<Timer | undefined>(undefined);

    const [localFavorite, setLocalFavorite] = useState(false);
    const [localDownload, setLocalDownload] = useState<TitleDownloadStatus>('idle');
    const [localRating, setLocalRating] = useState(0);
    const [shared, setShared] = useState(false);
    const [scaleOpen, setScaleOpen] = useState(defaultScaleOpen);

    const favorite = isFavorite ?? localFavorite;
    const download = downloadStatus ?? localDownload;
    const score = rating ?? localRating;
    const rated = score > 0;
    const isEnabled = (action: TitleActionType) => enabledActions.includes(action);
    const scaleVisible = scaleOpen && isEnabled('rate');

    useEffect(
        () => () => {
            clearTimeout(downloadTimer.current);
            clearTimeout(shareTimer.current);
            clearTimeout(closeTimer.current);
        },
        [],
    );

    // Bring the chosen score into view on opening. Only this row scrolls, never the page.
    useEffect(() => {
        const row = scoresRef.current;
        const chosen = row?.children[score - 1] as HTMLElement | undefined;
        if (!scaleVisible || !row || !chosen) return;
        row.scrollLeft = chosen.offsetLeft - (row.clientWidth - chosen.offsetWidth) / 2;
    }, [scaleVisible]);

    const handleFavorite = () => {
        setLocalFavorite(!favorite);
        onFavoriteChange?.(!favorite);
    };

    const commitDownload = (status: TitleDownloadStatus) => {
        setLocalDownload(status);
        onDownloadStatusChange?.(status);
    };

    const handleDownload = () => {
        const next = NEXT_DOWNLOAD_STATUS[download];
        clearTimeout(downloadTimer.current);
        commitDownload(next);
        // Without a status from outside the row completes the download by itself.
        if (downloadStatus === undefined && next === 'downloading') {
            downloadTimer.current = setTimeout(() => commitDownload('downloaded'), DOWNLOAD_MS);
        }
    };

    const handleShare = () => {
        clearTimeout(shareTimer.current);
        setShared(true);
        shareTimer.current = setTimeout(() => setShared(false), SHARE_CONFIRM_MS);
        onShareClick?.();
    };

    const toggleScale = () => {
        clearTimeout(closeTimer.current);
        setScaleOpen(!scaleOpen);
    };

    // The focused control leaves the page with the scale, so focus goes back to Rate.
    const closeScale = () => {
        clearTimeout(closeTimer.current);
        setScaleOpen(false);
        rateRef.current?.focus({ preventScroll: true });
    };

    const handleScore = (value: number) => {
        setLocalRating(value);
        onRatingChange?.(value);
        clearTimeout(closeTimer.current);
        closeTimer.current = setTimeout(closeScale, SCALE_CLOSE_MS);
    };

    const handleScaleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== 'Escape') return;
        event.stopPropagation();
        closeScale();
    };

    const downloadView: Record<TitleDownloadStatus, { text: Text; icon: ReactNode }> = {
        idle: {
            text: downloadText,
            icon: <DefaultIcon name="download" size={20} color="currentColor" className="text-icon-base-primary" />,
        },
        downloading: { text: downloadingText, icon: <ButtonLoader size={20} /> },
        downloaded: {
            text: downloadedText,
            icon: <SymbolIcon name="success" size={20} color="currentColor" className="text-text-success-primary" />,
        },
    };

    return (
        <div className="flex w-full min-w-0 flex-col gap-2">
            <div role="group" aria-label={ariaLabel} className="flex w-full items-stretch">
                <ActionButton
                    icon={
                        <DefaultIcon
                            name={favorite ? 'favorite_remove' : 'favorite'}
                            size={20}
                            color="currentColor"
                            className={favorite ? 'text-surface-brand-primary' : 'text-icon-base-primary'}
                        />
                    }
                    text={favorite ? addedText : addText}
                    active={favorite}
                    pressed={favorite}
                    enabled={isEnabled('favorite')}
                    onClick={handleFavorite}
                />
                <ActionButton
                    icon={downloadView[download].icon}
                    text={downloadView[download].text}
                    active={download !== 'idle'}
                    pressed={download === 'downloaded'}
                    busy={download === 'downloading'}
                    enabled={isEnabled('download')}
                    onClick={handleDownload}
                />
                <ActionButton
                    icon={<DefaultIcon name="share" size={20} color="currentColor" className="text-icon-base-primary" />}
                    text={shared ? sharedText : shareText}
                    active={shared}
                    enabled={isEnabled('share')}
                    onClick={handleShare}
                />
                <ActionButton
                    buttonRef={rateRef}
                    icon={<GradeIcon name={rated ? 'rating_solid' : 'rating'} size={20} />}
                    text={rated ? `${ratedText}\u00a0${score}` : rateText}
                    active={rated || scaleVisible}
                    expanded={scaleVisible}
                    controls={scaleVisible ? scaleId : undefined}
                    enabled={isEnabled('rate')}
                    onClick={toggleScale}
                />
            </div>
            {scaleVisible && (
                <div id={scaleId} role="group" aria-label={scaleTitle} onKeyDown={handleScaleKeyDown} className="flex w-full min-w-0 flex-col">
                    <div className="flex items-center justify-between gap-2">
                        <span className="min-w-0 truncate font-sans text-body font-medium text-text-base-primary">{scaleTitle}</span>
                        <div className="-mr-3.5 shrink-0">
                            <Button
                                style="tertiary"
                                size={48}
                                iconMode="onlyIcon"
                                paddingX="empty"
                                assetSize="medium"
                                ariaLabel={closeAriaLabel}
                                onClick={closeScale}
                                icon={<SymbolIcon name="close" size={20} color="currentColor" className="text-icon-base-tertiary" />}
                            />
                        </div>
                    </div>
                    <div ref={scoresRef} className="relative -m-1 flex gap-1 overflow-x-auto overscroll-x-contain p-1 scrollbar-none">
                        {SCORES.map((value) => (
                            <div key={value} className="w-12 shrink-0">
                                <Button
                                    style={value === score ? 'selected' : 'secondaryOverlay'}
                                    size={48}
                                    iconMode="noIcon"
                                    paddingX="empty"
                                    fullWidth
                                    label={String(value)}
                                    ariaPressed={value === score}
                                    onClick={() => handleScore(value)}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export const candidateTitleActionsMeta = {
    isFavorite: { label: 'Added to list' },
    rating: { label: 'Chosen score' },
    scaleTitle: { label: 'Scale title' },
    defaultScaleOpen: { label: 'Scale open at start' },
    enabledActions: { label: 'Enabled actions' },
    onFavoriteChange: { hidden: true },
    onDownloadStatusChange: { hidden: true },
    onShareClick: { hidden: true },
    onRatingChange: { hidden: true },
    ariaLabel: { hidden: true },
    closeAriaLabel: { hidden: true },
} satisfies PropMeta<CandidateTitleActionsProps>;

export const candidateTitleActionsVariants = [
    { name: 'Default', element: <CandidateTitleActions /> },
    { name: 'Added and downloaded', element: <CandidateTitleActions isFavorite downloadStatus="downloaded" /> },
    { name: 'Downloading', element: <CandidateTitleActions downloadStatus="downloading" /> },
    { name: 'Rated', element: <CandidateTitleActions rating={8} /> },
    { name: 'Scale open', element: <CandidateTitleActions defaultScaleOpen /> },
    { name: 'Download unavailable', element: <CandidateTitleActions enabledActions={['favorite', 'share', 'rate']} /> },
] satisfies ComponentVariants;

const PreviewTile = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="font-sans text-callout leading-normal font-medium text-text-base-tertiary">{title}</span>
        <div className="rounded-lg bg-surface-base-plate p-4">{children}</div>
    </div>
);

const Preview = () => {
    const [favorite, setFavorite] = useState(true);
    const [score, setScore] = useState(8);
    return (
        <div className="flex flex-col gap-8 bg-surface-base-page p-4">
            <PreviewTile title="Interactive">
                <CandidateTitleActions />
            </PreviewTile>
            <PreviewTile title="Scale open">
                <CandidateTitleActions defaultScaleOpen />
            </PreviewTile>
            <PreviewTile title="Scale open · score chosen">
                <CandidateTitleActions defaultScaleOpen rating={score} onRatingChange={setScore} />
            </PreviewTile>
            <PreviewTile title="List state shared with another control">
                <div className="flex flex-col gap-3">
                    <CandidateTitleActions isFavorite={favorite} onFavoriteChange={setFavorite} />
                    <Button
                        style="secondaryOverlay"
                        size={48}
                        fullWidth
                        label={favorite ? 'Remove from list' : 'Add to list'}
                        onClick={() => setFavorite(!favorite)}
                    />
                </div>
            </PreviewTile>
            <PreviewTile title="Downloading">
                <CandidateTitleActions downloadStatus="downloading" />
            </PreviewTile>
            <PreviewTile title="Added, downloaded and rated">
                <CandidateTitleActions isFavorite downloadStatus="downloaded" rating={9} />
            </PreviewTile>
            <PreviewTile title="Download unavailable">
                <CandidateTitleActions enabledActions={['favorite', 'share', 'rate']} />
            </PreviewTile>
            <PreviewTile title="All disabled">
                <CandidateTitleActions enabledActions={[]} />
            </PreviewTile>
        </div>
    );
};

export { CandidateTitleActions };
export { Preview as CandidateTitleActionsPreview };
