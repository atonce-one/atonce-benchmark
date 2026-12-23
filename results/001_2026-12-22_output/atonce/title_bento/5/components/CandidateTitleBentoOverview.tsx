import { useId, useRef, useState } from 'react';
import type { ReactNode, Ref } from 'react';
import { AgeBadge } from '@ds/components/AgeBadge';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { GradeIcon } from '@ds/components/GradeIcon';
import { PlayerIcon } from '@ds/components/PlayerIcon';
import { RatingPlate } from '@ds/components/RatingPlate';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import type { Color, ComponentVariants, PropMeta, Range, Text } from '@ds/components/types';

type OverviewAge = '0+' | '6+' | '12+' | '16+' | '18+';
type OverviewSidePadding = 'Default' | 'None' | 'Escape';
type OverviewBackground = 'Transparent' | 'Primary' | 'Secondary';
type OverviewGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';

type OverviewRating = {
    source: 'ivi' | 'kinopoisk' | 'imdb';
    rating: number;
    caption: string;
    votes?: string;
};

type CandidateTitleBentoOverviewProps = {
    title?: Text;
    meta?: Text[];
    age?: OverviewAge;
    genres?: Text[];
    watchLabel?: Text;
    watchSubtitle?: Text;
    ratingsTitle?: Text;
    ratings?: OverviewRating[];
    listLabel?: Text;
    listActiveLabel?: Text;
    downloadLabel?: Text;
    downloadActiveLabel?: Text;
    shareLabel?: Text;
    rateLabel?: Text;
    ratedLabel?: Text;
    ratePickerTitle?: Text;
    inList?: boolean;
    defaultInList?: boolean;
    downloaded?: boolean;
    defaultDownloaded?: boolean;
    score?: Range<0, 10>;
    defaultScore?: Range<0, 10>;
    defaultRateOpen?: boolean;
    onWatch?: () => void;
    onListChange?: (value: boolean) => void;
    onDownloadChange?: (value: boolean) => void;
    onShare?: () => void;
    onRateOpenChange?: (value: boolean) => void;
    onScoreChange?: (value: number) => void;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: OverviewSidePadding;
    background?: OverviewBackground;
    backgroundColor?: Color;
    gap?: OverviewGap;
    className?: Text;
    ariaLabelledBy?: Text;
};

type OverviewActionProps = {
    label: string;
    icon: ReactNode;
    active?: boolean;
    expanded?: boolean;
    controls?: string;
    buttonRef?: Ref<HTMLButtonElement>;
    onClick: () => void;
};

const SCORES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const DEFAULT_RATINGS: OverviewRating[] = [
    { source: 'ivi', rating: 8.4, caption: 'Ivi', votes: '120K\u00A0votes' },
    { source: 'kinopoisk', rating: 7.6, caption: 'Kinopoisk', votes: '54K\u00A0votes' },
    { source: 'imdb', rating: 7.1, caption: 'IMDb', votes: '2K\u00A0votes' },
];

const TILE_CLASS = 'min-w-0 rounded-lg bg-surface-base-plate p-3';
const HEADING_CLASS = 'text-body-l font-medium text-text-base-primary-strong';

const ACTION_LABEL_CLASS: Record<'idle' | 'active', string> = {
    idle: 'text-text-base-secondary',
    active: 'text-text-base-primary',
};

const OverviewAction = ({ label, icon, active = false, expanded, controls, buttonRef, onClick }: OverviewActionProps) => (
    <button
        ref={buttonRef}
        type="button"
        className="flex min-h-14 min-w-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-md font-sans tap-highlight-transparent transition duration-150 active:scale-92 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-border-inverse-primary"
        aria-expanded={expanded}
        aria-controls={controls}
        onClick={onClick}
    >
        <span className="flex h-6 items-center justify-center text-text-base-primary">{icon}</span>
        <span className={`max-w-full text-center text-caption font-regular ${ACTION_LABEL_CLASS[active ? 'active' : 'idle']}`}>{label}</span>
    </button>
);

const ACTIVE_ICON = <SymbolIcon name="check" size={20} color="currentColor" className="text-text-brand-primary" />;

/**
 * Section. The opening bento tiles of a title page: title facts with Watch, a ratings tile and a two-by-two actions tile; not the player above it and not a centred hero.
 * It stands directly under the player and replaces SeriesMetadataAndCta and RatingSection on a bento page. Do not place it together with them.
 * The first rating is the lead score, the next two are small. Rate opens a 1 to 10 picker tile under the pair. A score of 0 means not rated.
 * Copy one of these:
 * - Series page — <CandidateTitleBentoOverview />.
 * - In list · downloaded — <CandidateTitleBentoOverview defaultInList defaultDownloaded />.
 * - Rate picker open — <CandidateTitleBentoOverview defaultRateOpen />.
 * - Rated — <CandidateTitleBentoOverview defaultScore={8} />.
 * - No ratings yet — <CandidateTitleBentoOverview ratings={[]} />.
 * @labels ivi, section, candidate
 */
const CandidateTitleBentoOverview = ({
    title = 'Clinic 13',
    meta = ['2024', '1\u00A0season', '50\u00A0min'],
    age = '18+',
    genres = ['Drama', 'mystery', 'fantasy', 'medical'],
    watchLabel = 'Watch',
    watchSubtitle = 'Season\u00A01, episode\u00A01',
    ratingsTitle = 'Ratings',
    ratings = DEFAULT_RATINGS,
    listLabel = 'Add to list',
    listActiveLabel = 'In my list',
    downloadLabel = 'Download',
    downloadActiveLabel = 'Downloaded',
    shareLabel = 'Share',
    rateLabel = 'Rate',
    ratedLabel = 'Your score',
    ratePickerTitle = 'Rate this title',
    inList,
    defaultInList = false,
    downloaded,
    defaultDownloaded = false,
    score,
    defaultScore = 0,
    defaultRateOpen = false,
    onWatch,
    onListChange,
    onDownloadChange,
    onShare,
    onRateOpenChange,
    onScoreChange,
    spacingTop = 2,
    spacingBottom = 2,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className,
    ariaLabelledBy,
}: CandidateTitleBentoOverviewProps) => {
    const id = useId();
    const titleId = `${id}-title`;
    const pickerId = `${id}-picker`;
    const pickerTitleId = `${id}-picker-title`;
    const rateButtonRef = useRef<HTMLButtonElement>(null);

    const [inListState, setInListState] = useState(defaultInList);
    const [downloadedState, setDownloadedState] = useState(defaultDownloaded);
    const [scoreState, setScoreState] = useState<number>(defaultScore);
    const [rateOpen, setRateOpen] = useState(defaultRateOpen);

    const isInList = inList ?? inListState;
    const isDownloaded = downloaded ?? downloadedState;
    const ownScore: number = score ?? scoreState;
    const isRated = ownScore > 0;

    const [leadRating, ...otherRatings] = ratings.slice(0, 3);

    const toggleList = () => {
        setInListState(!isInList);
        onListChange?.(!isInList);
    };
    const toggleDownload = () => {
        setDownloadedState(!isDownloaded);
        onDownloadChange?.(!isDownloaded);
    };
    const changeRateOpen = (value: boolean) => {
        setRateOpen(value);
        onRateOpenChange?.(value);
    };
    const chooseScore = (value: number) => {
        setScoreState(value);
        onScoreChange?.(value);
        changeRateOpen(false);
        // The picker unmounts with the focused score, so focus goes back to the action that opened it.
        rateButtonRef.current?.focus({ preventScroll: true });
    };

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            className={className}
            ariaLabelledBy={ariaLabelledBy ?? titleId}
        >
            <div className="grid grid-cols-2 gap-2 font-sans">
                <div className={`col-span-2 flex flex-col gap-4 ${TILE_CLASS}`}>
                    <div className="flex flex-col gap-2">
                        <h1 id={titleId} className="text-title-m font-bold wrap-anywhere text-text-base-primary-strong">
                            {title}
                        </h1>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-body text-text-base-primary">
                            {meta.map((item, index) => (
                                <span className="whitespace-nowrap" key={index}>
                                    {item}
                                </span>
                            ))}
                            {age && <AgeBadge age={age} />}
                        </div>
                        {genres.length > 0 && <p className="text-body text-text-base-secondary">{genres.join(', ')}</p>}
                    </div>
                    <Button
                        style="primary"
                        size={56}
                        fullWidth
                        leftSide={<PlayerIcon name="play" size={20} />}
                        label={watchLabel}
                        secondaryText={watchSubtitle}
                        onClick={onWatch}
                    />
                </div>

                {leadRating && (
                    <div className={`flex flex-col gap-3 ${TILE_CLASS}`}>
                        <h2 className={HEADING_CLASS}>{ratingsTitle}</h2>
                        <div className="flex items-center gap-3">
                            <RatingPlate rating={leadRating.rating} source={leadRating.source} size="64" className="shrink-0" />
                            <div className="flex min-w-0 flex-col">
                                <span className="text-body font-medium text-text-base-primary">{leadRating.caption}</span>
                                {leadRating.votes && <span className="text-caption text-text-base-secondary">{leadRating.votes}</span>}
                            </div>
                        </div>
                        {otherRatings.length > 0 && (
                            <div className="grid grid-cols-2 gap-2">
                                {otherRatings.map((item, index) => (
                                    <div className="flex min-w-0 flex-col items-start gap-1" key={index}>
                                        <RatingPlate rating={item.rating} source={item.source} size="36" />
                                        <div className="flex max-w-full flex-col text-caption">
                                            <span className="text-text-base-primary">{item.caption}</span>
                                            {item.votes && <span className="text-text-base-secondary">{item.votes}</span>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                <div className={`grid ${leadRating ? 'grid-cols-2 grid-rows-2 gap-y-2' : 'col-span-2 grid-cols-4'} ${TILE_CLASS}`}>
                    <OverviewAction
                        label={isInList ? listActiveLabel : listLabel}
                        icon={isInList ? ACTIVE_ICON : <SymbolIcon name="add" size={20} color="currentColor" />}
                        active={isInList}
                        onClick={toggleList}
                    />
                    <OverviewAction
                        label={isDownloaded ? downloadActiveLabel : downloadLabel}
                        icon={isDownloaded ? ACTIVE_ICON : <DefaultIcon name="download" size={20} color="currentColor" />}
                        active={isDownloaded}
                        onClick={toggleDownload}
                    />
                    <OverviewAction
                        label={shareLabel}
                        icon={<DefaultIcon name="share" size={20} color="currentColor" />}
                        onClick={() => onShare?.()}
                    />
                    <OverviewAction
                        buttonRef={rateButtonRef}
                        label={isRated ? ratedLabel : rateLabel}
                        icon={
                            isRated ? (
                                <span className="text-body-l font-bold text-text-base-primary-strong">{ownScore}</span>
                            ) : (
                                <GradeIcon name={rateOpen ? 'rating_solid' : 'rating'} size={20} />
                            )
                        }
                        active={isRated || rateOpen}
                        expanded={rateOpen}
                        controls={rateOpen ? pickerId : undefined}
                        onClick={() => changeRateOpen(!rateOpen)}
                    />
                </div>

                {rateOpen && (
                    <div id={pickerId} className={`col-span-2 flex flex-col gap-3 ${TILE_CLASS}`}>
                        <h2 id={pickerTitleId} className={HEADING_CLASS}>
                            {ratePickerTitle}
                        </h2>
                        <div className="grid grid-cols-5 gap-2" role="group" aria-labelledby={pickerTitleId}>
                            {SCORES.map((value) => (
                                <Button
                                    key={value}
                                    style={value === ownScore ? 'white' : 'lightOverlay'}
                                    size={48}
                                    fullWidth
                                    paddingX="empty"
                                    label={String(value)}
                                    ariaPressed={value === ownScore}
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

export const candidateTitleBentoOverviewMeta = {
    meta: { label: 'Facts', hideable: true },
    age: { label: 'Age rating', hideable: true },
    genres: { hideable: true },
    watchLabel: { label: 'Button' },
    watchSubtitle: { label: 'Button subtitle', hideable: true },
    ratingsTitle: { label: 'Ratings heading' },
    ratings: { hideable: true },
    listLabel: { label: 'List · idle' },
    listActiveLabel: { label: 'List · active' },
    downloadLabel: { label: 'Download · idle' },
    downloadActiveLabel: { label: 'Download · active' },
    shareLabel: { label: 'Share' },
    rateLabel: { label: 'Rate · idle' },
    ratedLabel: { label: 'Rate · rated' },
    ratePickerTitle: { label: 'Picker heading' },
    inList: { label: 'In list' },
    score: { label: 'Own score' },
    defaultInList: { hidden: true },
    defaultDownloaded: { hidden: true },
    defaultScore: { hidden: true },
    defaultRateOpen: { hidden: true },
    onWatch: { hidden: true },
    onListChange: { hidden: true },
    onDownloadChange: { hidden: true },
    onShare: { hidden: true },
    onRateOpenChange: { hidden: true },
    onScoreChange: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateTitleBentoOverviewProps>;

export const candidateTitleBentoOverviewVariants = [
    { name: 'Series page', element: <CandidateTitleBentoOverview /> },
    { name: 'In list · downloaded', element: <CandidateTitleBentoOverview defaultInList defaultDownloaded /> },
    { name: 'Rate picker open', element: <CandidateTitleBentoOverview defaultRateOpen /> },
    { name: 'Rated', element: <CandidateTitleBentoOverview defaultScore={8} /> },
    {
        name: 'Long title · film',
        element: (
            <CandidateTitleBentoOverview
                title="The Lord of the Rings: The Fellowship of the Ring"
                meta={['2001', '2 h 58 min']}
                age="12+"
                genres={['Fantasy', 'adventure', 'drama']}
                watchSubtitle=""
                ratings={[
                    { source: 'ivi', rating: 9.2, caption: 'Ivi', votes: '310K votes' },
                    { source: 'imdb', rating: 8.9, caption: 'IMDb' },
                ]}
            />
        ),
    },
    { name: 'No ratings yet', element: <CandidateTitleBentoOverview ratings={[]} /> },
] satisfies ComponentVariants;

const Preview = () => {
    const [inList, setInList] = useState(true);
    const headingClass = 'px-4 text-body-l font-bold';
    return (
        <div className="flex flex-col gap-4 bg-surface-base-page py-6 font-sans text-text-base-primary">
            <h3 className={headingClass}>Idle</h3>
            <CandidateTitleBentoOverview />
            <h3 className={headingClass}>List state controlled by the page</h3>
            <CandidateTitleBentoOverview inList={inList} onListChange={setInList} defaultDownloaded />
            <h3 className={headingClass}>Rate picker open, changing a score</h3>
            <CandidateTitleBentoOverview defaultRateOpen defaultScore={7} />
            <h3 className={headingClass}>Rated</h3>
            <CandidateTitleBentoOverview defaultScore={8} />
            <h3 className={headingClass}>Long title, film, two sources</h3>
            <CandidateTitleBentoOverview
                title="The Lord of the Rings: The Fellowship of the Ring"
                meta={['2001', '2\u00A0h 58\u00A0min']}
                age="12+"
                genres={['Fantasy', 'adventure', 'drama']}
                watchSubtitle=""
                ratings={[
                    { source: 'ivi', rating: 9.2, caption: 'Ivi', votes: '310K\u00A0votes' },
                    { source: 'imdb', rating: 8.9, caption: 'IMDb' },
                ]}
            />
            <h3 className={headingClass}>No ratings yet</h3>
            <CandidateTitleBentoOverview ratings={[]} />
        </div>
    );
};

export { CandidateTitleBentoOverview };
export { Preview as CandidateTitleBentoOverviewPreview };
