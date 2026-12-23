import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode, Ref } from 'react';
import { AgeBadge } from '@ds/components/AgeBadge';
import { Button } from '@ds/components/Button';
import { ButtonLoader } from '@ds/components/ButtonLoader';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { GradeIcon } from '@ds/components/GradeIcon';
import { PlayerIcon } from '@ds/components/PlayerIcon';
import { RatingPlate } from '@ds/components/RatingPlate';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { TextBadge } from '@ds/components/TextBadge';
import type { Color, ComponentVariants, PropMeta, Range, Text } from '@ds/components/types';

type DownloadState = 'idle' | 'downloading' | 'downloaded';

type OtherRating = {
    title: Text;
    value: Text;
};

type CandidateTitleOverviewBentoProps = {
    title?: Text;
    year?: Text;
    duration?: Text;
    ageRating?: '0+' | '6+' | '12+' | '16+' | '18+';
    genres?: Text[];
    watchLabel?: Text;
    watchSubtitle?: Text;
    playing?: boolean;
    ratingsTitle?: Text;
    rating?: number;
    ratingText?: Text;
    ratingSource?: 'ivi' | 'kinopoisk' | 'imdb';
    ratingSourceTitle?: Text;
    voteCountText?: Text;
    noRatingText?: Text;
    otherRatings?: OtherRating[];
    userScore?: Range<0, 10>;
    userScoreLabel?: Text;
    inList?: boolean;
    downloadState?: DownloadState;
    shared?: boolean;
    scorePickerOpen?: boolean;
    addToListLabel?: Text;
    inListLabel?: Text;
    downloadLabel?: Text;
    downloadingLabel?: Text;
    downloadedLabel?: Text;
    shareLabel?: Text;
    sharedLabel?: Text;
    rateLabel?: Text;
    ratedLabel?: Text;
    scorePickerTitle?: Text;
    closeAriaLabel?: Text;
    actionsAriaLabel?: Text;
    onWatch?: () => void;
    onListChange?: (inList: boolean) => void;
    onDownloadChange?: (state: DownloadState) => void;
    onShare?: () => void;
    onRate?: (score: number) => void;
    onScorePickerOpenChange?: (open: boolean) => void;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    className?: Text;
    ariaLabelledBy?: Text;
};

const SCORES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const SHARE_CONFIRMATION_MS = 2000;
const UNTRACKED_DOWNLOAD_MS = 2500;

const TILE_CLASS = 'min-w-0 rounded-lg bg-surface-base-plate p-4';
const TILE_HEADING_CLASS = 'text-body font-medium wrap-anywhere text-text-base-primary';

const ACTION_SURFACE_CLASS: Record<'idle' | 'active', string> = {
    idle: 'bg-surface-base-elevated active:bg-surface-base-plate',
    active: 'bg-surface-base-selected',
};

// Local state that follows the prop: the tile works on its own, and a value changed by the page wins.
const useSyncedState = <T,>(value: T) => {
    const [current, setCurrent] = useState(value);
    const [lastValue, setLastValue] = useState(value);
    if (lastValue !== value) {
        setLastValue(value);
        setCurrent(value);
    }
    return [current, setCurrent] as const;
};

type ActionButtonProps = {
    icon: ReactNode;
    label: Text;
    selected?: boolean;
    expanded?: boolean;
    controls?: Text;
    buttonRef?: Ref<HTMLButtonElement>;
    onClick: () => void;
};

const ActionButton = ({ icon, label, selected = false, expanded, controls, buttonRef, onClick }: ActionButtonProps) => (
    <button
        ref={buttonRef}
        type="button"
        aria-expanded={expanded}
        aria-controls={controls}
        onClick={onClick}
        className={[
            'flex min-h-18 w-full min-w-0 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md px-0.5 py-2 font-sans text-text-base-primary',
            'tap-highlight-transparent transition duration-150 active:scale-92 motion-reduce:transition-none',
            'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-border-inverse-primary',
            ACTION_SURFACE_CLASS[selected ? 'active' : 'idle'],
        ].join(' ')}
    >
        <span className="flex size-5 shrink-0 items-center justify-center" aria-hidden="true">
            {icon}
        </span>
        <span className="block w-full text-center text-micro font-medium wrap-anywhere" aria-live="polite">
            {label}
        </span>
    </button>
);

/**
 * Section. The first bento tiles of a title page: title and Watch, ratings, quick actions; not the player above and not the synopsis.
 * It stands directly under the player and replaces SeriesMetadataAndCta and RatingSection on a bento page. Do not use it together with them.
 * A page may pass inList, downloadState and userScore; without them the tiles keep their own state.
 * Copy one of these:
 * - Series page — <CandidateTitleOverviewBento />.
 * - Film · no second line — <CandidateTitleOverviewBento title="The Challenge" year="2023" duration="2 h 44 min" ageRating="12+" genres={['Drama', 'Adventure']} watchSubtitle="" rating={9.1} />.
 * - In list, downloaded, rated — <CandidateTitleOverviewBento inList downloadState="downloaded" userScore={9} />.
 * - Score picker open — <CandidateTitleOverviewBento scorePickerOpen />.
 * @labels ivi, section, candidate
 */
const CandidateTitleOverviewBento = ({
    title = 'Clinic No. 13',
    year = '2024',
    duration = '52\u00a0min',
    ageRating = '18+',
    genres = ['Drama', 'Mystery', 'Fantasy'],
    watchLabel = 'Watch',
    watchSubtitle = 'Season 1, episode 1',
    playing = false,
    ratingsTitle = 'Ratings',
    rating = 8.4,
    ratingText,
    ratingSource = 'ivi',
    ratingSourceTitle = 'ivi',
    voteCountText = '54,231 votes',
    noRatingText = 'No ratings yet',
    otherRatings = [
        { title: 'Kinopoisk', value: '8.2' },
        { title: 'IMDb', value: '7.7' },
    ],
    userScore = 0,
    userScoreLabel = 'Your score',
    inList = false,
    downloadState = 'idle',
    shared: sharedByPage,
    scorePickerOpen = false,
    addToListLabel = 'Add to list',
    inListLabel = 'In list',
    downloadLabel = 'Download',
    downloadingLabel = 'Loading',
    downloadedLabel = 'On device',
    shareLabel = 'Share',
    sharedLabel = 'Link copied',
    rateLabel = 'Rate',
    ratedLabel = 'Rated',
    scorePickerTitle = 'Your score',
    closeAriaLabel = 'Close',
    actionsAriaLabel = 'Actions',
    onWatch,
    onListChange,
    onDownloadChange,
    onShare,
    onRate,
    onScorePickerOpenChange,
    spacingTop = 2,
    spacingBottom = 2,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    className,
    ariaLabelledBy,
}: CandidateTitleOverviewBentoProps) => {
    const [listed, setListed] = useSyncedState(inList);
    const [download, setDownload] = useSyncedState<DownloadState>(downloadState);
    const [score, setScore] = useSyncedState<number>(userScore);
    const [pickerOpen, setPickerOpen] = useSyncedState(scorePickerOpen);
    const [sharedHere, setShared] = useState(false);
    const shared = sharedByPage ?? sharedHere;

    const pickerId = useId();
    const pickerRef = useRef<HTMLDivElement>(null);
    const rateButtonRef = useRef<HTMLButtonElement>(null);
    const openedByTap = useRef(false);

    useEffect(() => {
        if (!shared) return undefined;
        const timer = setTimeout(() => setShared(false), SHARE_CONFIRMATION_MS);
        return () => clearTimeout(timer);
    }, [shared]);

    // Finishes a download started here only when the page does not track it through downloadState.
    useEffect(() => {
        if (download !== 'downloading' || downloadState === 'downloading') return undefined;
        const timer = setTimeout(() => {
            setDownload('downloaded');
            onDownloadChange?.('downloaded');
        }, UNTRACKED_DOWNLOAD_MS);
        return () => clearTimeout(timer);
    }, [download, downloadState, onDownloadChange, setDownload]);

    useEffect(() => {
        if (!pickerOpen || !openedByTap.current) return;
        openedByTap.current = false;
        pickerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, [pickerOpen]);

    const changePickerOpen = (open: boolean) => {
        openedByTap.current = open;
        setPickerOpen(open);
        onScorePickerOpenChange?.(open);
        if (!open) rateButtonRef.current?.focus({ preventScroll: true });
    };

    const toggleList = () => {
        const next = !listed;
        setListed(next);
        onListChange?.(next);
    };

    const toggleDownload = () => {
        const next: DownloadState = download === 'idle' ? 'downloading' : 'idle';
        setDownload(next);
        onDownloadChange?.(next);
    };

    const share = () => {
        if (sharedByPage === undefined) setShared(true);
        onShare?.();
    };

    const chooseScore = (value: number) => {
        setScore(value);
        onRate?.(value);
        changePickerOpen(false);
    };

    const rated = score > 0;

    const downloadIcon: Record<DownloadState, ReactNode> = {
        idle: <DefaultIcon name="download" size={20} color="currentColor" />,
        downloading: <ButtonLoader size={20} />,
        downloaded: <SymbolIcon name="success" size={20} color="currentColor" />,
    };
    const downloadText: Record<DownloadState, Text> = {
        idle: downloadLabel,
        downloading: downloadingLabel,
        downloaded: downloadedLabel,
    };

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap="None"
            className={className}
            ariaLabelledBy={ariaLabelledBy}
        >
            <div className="grid grid-cols-2 gap-2 font-sans">
                <div className={`${TILE_CLASS} col-span-2 flex flex-col gap-4`}>
                    <div className="flex flex-col gap-2">
                        {title && <h1 className="text-left text-title-m font-bold wrap-anywhere text-text-base-primary">{title}</h1>}
                        <div className="flex flex-wrap items-center gap-2 text-body text-text-base-secondary">
                            {(year || duration) && <span>{[year, duration].filter(Boolean).join(' · ')}</span>}
                            {ageRating && <AgeBadge age={ageRating} />}
                        </div>
                    </div>
                    {genres.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {genres.map((genre, index) => (
                                <TextBadge key={index} variant="selected" size="medium" label={genre} />
                            ))}
                        </div>
                    )}
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        leftSide={<PlayerIcon name={playing ? 'pause' : 'play'} size={20} />}
                        label={watchLabel}
                        secondaryText={watchSubtitle}
                        onClick={onWatch}
                    />
                </div>

                <div className={`${TILE_CLASS} flex flex-col gap-3`}>
                    {ratingsTitle && <h2 className={TILE_HEADING_CLASS}>{ratingsTitle}</h2>}
                    {rating > 0 ? (
                        <div className="flex items-center gap-3">
                            {ratingText ? (
                                // RatingPlate always writes a decimal comma, so a page with another format passes the score as text.
                                <span
                                    className={[
                                        'flex size-16 shrink-0 items-center justify-center rounded-lg text-title-s font-bold text-text-base-primary',
                                        rating >= 7 ? 'bg-surface-success-primary' : 'bg-surface-base-selected',
                                    ].join(' ')}
                                >
                                    {ratingText}
                                </span>
                            ) : (
                                <RatingPlate rating={rating} source={ratingSource} size="64" className="shrink-0" />
                            )}
                            <div className="flex min-w-0 flex-col gap-0.5">
                                <span className="text-body font-medium wrap-anywhere text-text-base-primary">{ratingSourceTitle}</span>
                                {voteCountText && (
                                    <span className="text-caption wrap-anywhere text-text-base-secondary">{voteCountText}</span>
                                )}
                            </div>
                        </div>
                    ) : (
                        <p className="text-caption text-text-base-secondary">{noRatingText}</p>
                    )}
                    {(otherRatings.length > 0 || rated) && (
                        <dl className="mt-auto flex flex-col gap-1">
                            {otherRatings.map((item, index) => (
                                <div className="flex items-baseline justify-between gap-2" key={index}>
                                    <dt className="min-w-0 text-caption wrap-anywhere text-text-base-secondary">{item.title}</dt>
                                    <dd className="shrink-0 text-body font-medium text-text-base-primary">{item.value}</dd>
                                </div>
                            ))}
                            {rated && (
                                <div className="flex items-center justify-between gap-2">
                                    <dt className="min-w-0 text-caption font-medium wrap-anywhere text-text-base-primary">{userScoreLabel}</dt>
                                    <dd className="flex shrink-0 items-center gap-1 text-body font-medium text-text-base-primary">
                                        <GradeIcon name="rating_solid" size={12} />
                                        {score}
                                    </dd>
                                </div>
                            )}
                        </dl>
                    )}
                </div>

                <div className={`${TILE_CLASS} grid grid-cols-2 grid-rows-2 gap-1`} role="group" aria-label={actionsAriaLabel}>
                    <ActionButton
                        icon={<DefaultIcon name={listed ? 'favorite_remove' : 'favorite'} size={20} color="currentColor" />}
                        label={listed ? inListLabel : addToListLabel}
                        selected={listed}
                        onClick={toggleList}
                    />
                    <ActionButton
                        icon={downloadIcon[download]}
                        label={downloadText[download]}
                        selected={download === 'downloaded'}
                        onClick={toggleDownload}
                    />
                    <ActionButton
                        icon={
                            shared ? (
                                <SymbolIcon name="success" size={20} color="currentColor" />
                            ) : (
                                <DefaultIcon name="share" size={20} color="currentColor" />
                            )
                        }
                        label={shared ? sharedLabel : shareLabel}
                        selected={shared}
                        onClick={share}
                    />
                    <ActionButton
                        buttonRef={rateButtonRef}
                        icon={<GradeIcon name={rated ? 'rating_solid' : 'rating'} size={20} />}
                        label={rated ? ratedLabel : rateLabel}
                        selected={rated || pickerOpen}
                        expanded={pickerOpen}
                        controls={pickerOpen ? pickerId : undefined}
                        onClick={() => changePickerOpen(!pickerOpen)}
                    />
                </div>

                {pickerOpen && (
                    <div
                        ref={pickerRef}
                        id={pickerId}
                        className={`${TILE_CLASS} col-span-2 flex flex-col gap-3`}
                        role="group"
                        aria-label={scorePickerTitle}
                    >
                        <div className="flex items-center justify-between gap-2">
                            <h2 className={`min-w-0 ${TILE_HEADING_CLASS}`}>{scorePickerTitle}</h2>
                            <Button
                                style="lightOverlay"
                                size={40}
                                rounding="pill"
                                iconMode="onlyIcon"
                                icon={<SymbolIcon name="close" size={16} color="currentColor" />}
                                ariaLabel={closeAriaLabel}
                                onClick={() => changePickerOpen(false)}
                            />
                        </div>
                        <div className="grid grid-cols-5 gap-2">
                            {SCORES.map((value) => (
                                <Button
                                    key={value}
                                    style={value === score ? 'white' : 'lightOverlay'}
                                    size={48}
                                    fullWidth
                                    paddingX="empty"
                                    label={String(value)}
                                    ariaPressed={value === score}
                                    onClick={() => chooseScore(value)}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </Section>
    );
};

export const candidateTitleOverviewBentoMeta = {
    year: { hideable: true },
    duration: { hideable: true },
    ageRating: { hideable: true },
    genres: { hideable: true },
    watchLabel: { label: 'Watch button' },
    watchSubtitle: { hideable: true, label: 'Watch button subtitle' },
    ratingsTitle: { hideable: true },
    voteCountText: { hideable: true, label: 'Vote count' },
    otherRatings: { hideable: true },
    userScore: { label: 'Viewer score, 0 = not rated' },
    closeAriaLabel: { hidden: true },
    actionsAriaLabel: { hidden: true },
    onWatch: { hidden: true },
    onListChange: { hidden: true },
    onDownloadChange: { hidden: true },
    onShare: { hidden: true },
    onRate: { hidden: true },
    onScorePickerOpenChange: { hidden: true },
    backgroundColor: { hideable: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateTitleOverviewBentoProps>;

export const candidateTitleOverviewBentoVariants = [
    { name: 'Series page', element: <CandidateTitleOverviewBento /> },
    {
        name: 'Film · no second line',
        element: (
            <CandidateTitleOverviewBento
                title="The Challenge"
                year="2023"
                duration="2 h 44 min"
                ageRating="12+"
                genres={['Drama', 'Adventure']}
                watchSubtitle=""
                rating={9.1}
            />
        ),
    },
    {
        name: 'In list, downloaded, rated',
        element: <CandidateTitleOverviewBento inList downloadState="downloaded" userScore={9} />,
    },
    { name: 'Downloading', element: <CandidateTitleOverviewBento downloadState="downloading" /> },
    { name: 'Score picker open', element: <CandidateTitleOverviewBento scorePickerOpen /> },
    {
        name: 'Long title · no ratings yet',
        element: (
            <CandidateTitleOverviewBento
                title="The Extraordinary Adventures of the Travelling Theatre Company"
                rating={0}
                otherRatings={[]}
                genres={['Family', 'Adventure', 'Comedy', 'Musical', 'Fantasy']}
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => {
    const [inList, setInList] = useState(false);
    return (
        <div className="flex flex-col gap-6 bg-surface-base-page py-6 font-sans text-text-base-primary">
            <h3 className="px-4 text-body-l font-bold">Interactive · list state held by the page</h3>
            <CandidateTitleOverviewBento inList={inList} onListChange={setInList} />
            <h3 className="px-4 text-body-l font-bold">In list, downloaded, rated</h3>
            <CandidateTitleOverviewBento inList downloadState="downloaded" userScore={9} />
            <h3 className="px-4 text-body-l font-bold">Downloading, score picker open</h3>
            <CandidateTitleOverviewBento downloadState="downloading" userScore={7} scorePickerOpen />
            <h3 className="px-4 text-body-l font-bold">Film · long title, no ratings yet</h3>
            <CandidateTitleOverviewBento
                title="The Extraordinary Adventures of the Travelling Theatre Company"
                duration="1 h 47 min"
                ageRating="6+"
                watchSubtitle=""
                rating={0}
                otherRatings={[]}
                genres={['Family', 'Adventure', 'Comedy', 'Musical', 'Fantasy']}
            />
        </div>
    );
};

export { CandidateTitleOverviewBento };
export { Preview as CandidateTitleOverviewBentoPreview };
