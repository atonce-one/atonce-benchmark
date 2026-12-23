import { useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowIcon } from '@ds/components/ArrowIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import type { ComponentVariants, PropMeta, Range, Text } from '@ds/components/types';

type SearchQueryRowVariant = 'recent' | 'trending';
type SearchQueryRowState = 'idle' | 'pressed' | 'focused';

type CandidateSearchQueryRowProps = {
    title: Text;
    variant?: SearchQueryRowVariant;
    subtitle?: Text;
    rank?: Range<1, 99>;
    rising?: boolean;
    removable?: boolean;
    hasDivider?: boolean;
    state?: SearchQueryRowState;
    enabled?: boolean;
    onClick?: (query: Text) => void;
    onRemove?: (query: Text) => void;
    ariaLabel?: Text;
    risingAriaLabel?: Text;
    removeAriaLabel?: Text;
    className?: Text;
};

const TOP_PLACES = 3;

const HIGHLIGHT_CLASS: Record<SearchQueryRowState, string> = {
    idle: '',
    pressed: 'bg-surface-base-selected',
    focused: 'outline-2 -outline-offset-2 outline-border-inverse-primary',
};

const RANK_CLASS: Record<'top' | 'regular', string> = {
    top: 'font-bold text-text-brand-primary',
    regular: 'font-medium text-text-base-secondary',
};

/**
 * Part, not a section. One full-width search query row, recent with a clock and a remove button or trending with a rank; the whole row is the button, not a settings Cell or a title result.
 * Stack several rows inside a section that owns the side padding. The row has no side padding and no plate: its pressed highlight extends 12px past the text on both sides.
 * Every row in one list uses the same variant. Set hasDivider on all rows but the last.
 * Copy one of these:
 * - Recent — <CandidateSearchQueryRow variant="recent" title="Interstellar" />.
 * - Recent · with note — <CandidateSearchQueryRow variant="recent" title="Films with Tom Hanks" subtitle="Yesterday" hasDivider />.
 * - Trending · top place, rising — <CandidateSearchQueryRow variant="trending" rank={1} title="Dune: Part Two" rising />.
 * - Trending · regular place — <CandidateSearchQueryRow variant="trending" rank={4} title="The Green Mile" />.
 * - Disabled — <CandidateSearchQueryRow variant="recent" title="Interstellar" enabled={false} />.
 * @labels ivi, component, candidate
 */
const CandidateSearchQueryRow = ({
    title,
    variant = 'recent',
    subtitle,
    rank = 1,
    rising = false,
    removable = true,
    hasDivider = false,
    state = 'idle',
    enabled = true,
    onClick,
    onRemove,
    ariaLabel,
    risingAriaLabel = 'Rising',
    removeAriaLabel = 'Remove',
    className = '',
}: CandidateSearchQueryRowProps) => {
    const isTrending = variant === 'trending';
    const isRising = isTrending && rising;
    const hasRemove = !isTrending && removable;
    const rowLabel = [isTrending ? String(rank) : '', title, subtitle ?? '', isRising ? risingAriaLabel : ''].filter(Boolean).join(', ');

    return (
        <div className={['w-full font-sans', className].join(' ')}>
            <div className="relative flex w-full items-stretch">
                <button
                    type="button"
                    disabled={!enabled}
                    onClick={() => onClick?.(title)}
                    aria-label={ariaLabel ?? rowLabel}
                    title={title}
                    className="group flex min-h-12 min-w-0 flex-1 cursor-pointer items-center gap-3 border-0 bg-transparent px-0 py-3 text-left outline-none tap-highlight-transparent disabled:cursor-default disabled:opacity-48"
                >
                    {/* Belongs to the button but spans the whole row, so the tap area and the highlight reach under the remove control. */}
                    <span
                        aria-hidden="true"
                        className={[
                            'absolute -inset-x-3 inset-y-0 rounded-md transition-colors duration-150 motion-reduce:transition-none',
                            'group-focus-visible:outline-2 group-focus-visible:-outline-offset-2 group-focus-visible:outline-border-inverse-primary',
                            enabled ? 'group-hover:bg-surface-base-elevated group-active:bg-surface-base-selected' : '',
                            enabled ? HIGHLIGHT_CLASS[state] : '',
                        ].join(' ')}
                    />
                    <span aria-hidden="true" className="relative flex w-6 flex-none items-center justify-start">
                        {isTrending ? (
                            <span className={`text-body tabular-nums ${RANK_CLASS[rank <= TOP_PLACES ? 'top' : 'regular']}`}>{rank}</span>
                        ) : (
                            <DefaultIcon name="clock" size={20} color="currentColor" className="text-icon-base-tertiary" />
                        )}
                    </span>
                    <span className="relative flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="block truncate text-body font-medium text-text-base-primary">{title}</span>
                        {subtitle && <span className="block truncate text-caption font-regular text-text-base-secondary">{subtitle}</span>}
                    </span>
                    {isRising && (
                        <span aria-hidden="true" className="relative flex flex-none items-center">
                            <ArrowIcon name="tail_up_right" size={16} color="currentColor" className="text-text-base-secondary" />
                        </span>
                    )}
                </button>
                {hasRemove && (
                    <button
                        type="button"
                        disabled={!enabled}
                        onClick={() => onRemove?.(title)}
                        aria-label={`${removeAriaLabel} ${title}`}
                        className={[
                            'relative z-1 flex w-12 flex-none cursor-pointer items-center justify-end border-0 bg-transparent p-0 text-icon-base-tertiary tap-highlight-transparent',
                            'hover:text-text-base-primary active:text-text-base-primary disabled:cursor-default disabled:text-icon-base-tertiary disabled:opacity-48',
                            'focus-visible:rounded-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-inverse-primary',
                        ].join(' ')}
                    >
                        <SymbolIcon name="close" size={16} color="currentColor" />
                    </button>
                )}
            </div>
            {hasDivider && (
                <div aria-hidden="true" className="flex gap-3">
                    <span className="w-6 flex-none" />
                    <span className="h-px flex-1 bg-surface-base-selected" />
                </div>
            )}
        </div>
    );
};

export const candidateSearchQueryRowMeta = {
    title: { label: 'Query' },
    subtitle: { label: 'Note', hideable: true },
    hasDivider: { label: 'Divider', hideable: true },
    onClick: { hidden: true },
    onRemove: { hidden: true },
    ariaLabel: { hidden: true },
    risingAriaLabel: { hidden: true },
    removeAriaLabel: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<CandidateSearchQueryRowProps>;

export const candidateSearchQueryRowVariants = [
    { name: 'Recent', element: <CandidateSearchQueryRow variant="recent" title="Interstellar" /> },
    { name: 'Recent · with note', element: <CandidateSearchQueryRow variant="recent" title="Films with Tom Hanks" subtitle="Yesterday" hasDivider /> },
    { name: 'Trending · top place, rising', element: <CandidateSearchQueryRow variant="trending" rank={1} title="Dune: Part Two" rising /> },
    { name: 'Trending · regular place', element: <CandidateSearchQueryRow variant="trending" rank={4} title="The Green Mile" /> },
    {
        name: 'Long query truncated',
        element: <CandidateSearchQueryRow variant="recent" title="Detective series set in a small northern town with an unexpected ending" />,
    },
    { name: 'Pressed', element: <CandidateSearchQueryRow variant="recent" title="Interstellar" state="pressed" /> },
    { name: 'Focused', element: <CandidateSearchQueryRow variant="trending" rank={2} title="Your Name" state="focused" /> },
    { name: 'Disabled', element: <CandidateSearchQueryRow variant="recent" title="Interstellar" enabled={false} /> },
] satisfies ComponentVariants;

type PreviewQuery = { title: Text; subtitle?: Text; rising?: boolean };

const PREVIEW_RECENT: PreviewQuery[] = [
    { title: 'Interstellar' },
    { title: 'Films with Tom Hanks', subtitle: 'Yesterday' },
    { title: 'Detective series set in a small northern town with an unexpected ending' },
    { title: 'Family comedies' },
];

const PREVIEW_TRENDING: PreviewQuery[] = [
    { title: 'Dune: Part Two', rising: true },
    { title: 'Your Name', subtitle: 'Anime' },
    { title: 'Ronin' },
    { title: 'The Green Mile' },
    { title: 'Turkish series', rising: true },
];

const Heading = ({ children }: { children: ReactNode }) => <h3 className="m-0 text-body-l font-medium text-text-base-primary">{children}</h3>;

const Preview = () => {
    const [recent, setRecent] = useState(PREVIEW_RECENT);
    const [message, setMessage] = useState('Tap a row to run the query');
    const run = (query: string) => setMessage(`Searching: ${query}`);
    const remove = (query: string) => {
        setRecent((items) => items.filter((item) => item.title !== query));
        setMessage(`Removed: ${query}`);
    };
    return (
        <div className="grid gap-6 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <section className="grid min-w-0 gap-3">
                <Heading>Recent searches</Heading>
                <div>
                    {recent.map((item, index) => (
                        <CandidateSearchQueryRow
                            key={item.title}
                            variant="recent"
                            title={item.title}
                            subtitle={item.subtitle}
                            hasDivider={index < recent.length - 1}
                            onClick={run}
                            onRemove={remove}
                        />
                    ))}
                </div>
            </section>
            <section className="grid min-w-0 gap-3">
                <Heading>Trending searches</Heading>
                <div>
                    {PREVIEW_TRENDING.map((item, index) => (
                        <CandidateSearchQueryRow
                            key={item.title}
                            variant="trending"
                            rank={index + 1}
                            title={item.title}
                            subtitle={item.subtitle}
                            rising={item.rising}
                            hasDivider={index < PREVIEW_TRENDING.length - 1}
                            onClick={run}
                        />
                    ))}
                </div>
            </section>
            <p role="status" className="m-0 text-caption font-regular text-text-base-secondary wrap-anywhere">
                {message}
            </p>
            <section className="grid min-w-0 gap-3">
                <Heading>Pressed</Heading>
                <CandidateSearchQueryRow variant="recent" title="Interstellar" state="pressed" />
                <CandidateSearchQueryRow variant="trending" rank={1} title="Dune: Part Two" rising state="pressed" />
            </section>
            <section className="grid min-w-0 gap-3">
                <Heading>Focused</Heading>
                <CandidateSearchQueryRow variant="recent" title="Interstellar" state="focused" />
                <CandidateSearchQueryRow variant="trending" rank={10} title="Family comedies" state="focused" />
            </section>
            <section className="grid min-w-0 gap-3">
                <Heading>Disabled</Heading>
                <CandidateSearchQueryRow variant="recent" title="Interstellar" enabled={false} />
                <CandidateSearchQueryRow variant="trending" rank={1} title="Dune: Part Two" rising enabled={false} />
            </section>
            <section className="grid min-w-0 gap-3">
                <Heading>Without the remove button</Heading>
                <CandidateSearchQueryRow variant="recent" title="Films with Tom Hanks" removable={false} />
            </section>
        </div>
    );
};

export { CandidateSearchQueryRow };
export { Preview as CandidateSearchQueryRowPreview };
