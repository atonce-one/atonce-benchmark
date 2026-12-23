import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Button } from '@ds/components/Button';
import { ButtonLoader } from '@ds/components/ButtonLoader';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import type { Color, ComponentVariants, PropMeta, Range, Text } from '@ds/components/types';

type CandidateSearchBarGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';

type CandidateSearchBarProps = {
    value?: Text;
    defaultValue?: Text;
    placeholder?: Text;
    onChange?: (value: string) => void;
    onSearch?: (value: string) => void;
    onClear?: () => void;
    onMicrophoneClick?: () => void;
    onFiltersClick?: () => void;
    showMicrophone?: boolean;
    showFilters?: boolean;
    filtersActive?: boolean;
    enabled?: boolean;
    inProgress?: boolean;
    autoFocus?: boolean;
    ariaLabel?: Text;
    clearAriaLabel?: Text;
    microphoneAriaLabel?: Text;
    filtersAriaLabel?: Text;
    filtersActiveAriaLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: CandidateSearchBarGap;
    className?: Text;
    ariaLabelledBy?: Text;
};

// The row repeats the section gap between the field and the filters button.
const GAP_CLASS: Record<CandidateSearchBarGap, string> = {
    None: 'gap-0',
    Joined: 'gap-0.5',
    Tight: 'gap-2',
    Small: 'gap-3',
    Medium: 'gap-4',
    Wide: 'gap-5',
};

// Room kept on the right of the query, so a long one ends before the first button.
// The field is drawn here with the classes of Input: Input reserves room for one action only.
const QUERY_INSET_CLASS: Record<'none' | 'single' | 'double', string> = {
    none: '',
    single: 'mr-8',
    double: 'mr-18',
};

/**
 * Section. The search query row: a pill field with clear and microphone inside and an optional round filters button; not the search intro with prompt cards.
 * Pin it with Sticky or place it above the results. Do not confuse it with SearchPanel, which adds a heading and prompts, or with a bare Input.
 * Copy one of these:
 * - Empty — <CandidateSearchBar />.
 * - Focused with filters — <CandidateSearchBar defaultValue="Interst" showFilters autoFocus />.
 * - Active filters — <CandidateSearchBar defaultValue="Interstellar" showFilters filtersActive />.
 * - Loading — <CandidateSearchBar defaultValue="Interstellar" showFilters inProgress />.
 * - Without microphone — <CandidateSearchBar showMicrophone={false} />.
 * - Disabled — <CandidateSearchBar showFilters enabled={false} />.
 * @labels ivi, section, candidate
 */
const CandidateSearchBar = ({
    value,
    defaultValue = '',
    placeholder = 'Films, series, people',
    onChange,
    onSearch,
    onClear,
    onMicrophoneClick,
    onFiltersClick,
    showMicrophone = true,
    showFilters = false,
    filtersActive = false,
    enabled = true,
    inProgress = false,
    autoFocus = false,
    ariaLabel = 'Search films, series and people',
    clearAriaLabel = 'Clear search',
    microphoneAriaLabel = 'Search by voice',
    filtersAriaLabel = 'Filters',
    filtersActiveAriaLabel = 'Filters, some are on',
    spacingTop = 2,
    spacingBottom = 4,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Tight',
    className = '',
    ariaLabelledBy,
}: CandidateSearchBarProps) => {
    const [localValue, setLocalValue] = useState(defaultValue);
    const formRef = useRef<HTMLFormElement>(null);
    const query = value !== undefined ? value : localValue;
    const showClear = enabled && query.length > 0;
    const hasTrailing = showClear || showMicrophone;
    const queryInset = showClear && showMicrophone ? 'double' : hasTrailing ? 'single' : 'none';

    const updateQuery = (next: string) => {
        if (!enabled) return;
        if (value === undefined) setLocalValue(next);
        onChange?.(next);
    };
    const clearQuery = () => {
        updateQuery('');
        onClear?.();
        formRef.current?.querySelector('input')?.focus();
    };

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            ariaLabelledBy={ariaLabelledBy}
            className={`font-sans text-text-base-primary ${className}`}
        >
            <form
                ref={formRef}
                className={`m-0 flex w-full items-start ${GAP_CLASS[gap]}`}
                role="search"
                aria-label={ariaLabel}
                aria-busy={inProgress || undefined}
                onSubmit={(event) => {
                    event.preventDefault();
                    if (enabled && query.trim()) onSearch?.(query.trim());
                }}
            >
                <div className="relative min-w-0 flex-1">
                    <div
                        className={`box-border flex h-12 min-h-12 w-full items-center rounded-full bg-surface-base-elevated px-4 py-1.5 focus-within:inset-ring focus-within:inset-ring-border-overlay-primary ${enabled ? '' : 'field-disabled'}`}
                    >
                        <span className="mr-4 flex w-4 flex-none items-center justify-center text-text-base-tertiary">
                            {inProgress ? (
                                <ButtonLoader size={16} />
                            ) : (
                                <DefaultIcon name="search" size={16} color="currentColor" />
                            )}
                        </span>
                        <div className={`relative flex min-h-5 min-w-0 flex-1 flex-col justify-center ${QUERY_INSET_CLASS[queryInset]}`}>
                            <input
                                className="m-0 box-border block h-5 w-full min-w-0 appearance-none rounded-none border-0 bg-transparent p-0 font-sans text-body font-medium text-text-base-primary caret-current outline-none placeholder:text-input-search-placeholder placeholder:opacity-100 search-cancel-none disabled:text-fill-current disabled:opacity-100"
                                type="search"
                                value={query}
                                onChange={(event) => updateQuery(event.currentTarget.value)}
                                placeholder={placeholder}
                                disabled={!enabled}
                                aria-label={ariaLabel}
                                autoFocus={autoFocus}
                                autoComplete="off"
                                spellCheck={false}
                                enterKeyHint="search"
                            />
                        </div>
                    </div>
                    {hasTrailing && (
                        <div className="absolute inset-y-0 right-1 flex items-center">
                            {showClear && (
                                <span className="grid size-10 flex-none *:w-full">
                                    <Button
                                        style="tertiary"
                                        size={40}
                                        rounding="pill"
                                        paddingX="empty"
                                        assetOnly
                                        assetSize="small"
                                        ariaLabel={clearAriaLabel}
                                        onClick={clearQuery}
                                        leftSide={<SymbolIcon name="close" size={16} color="currentColor" className="text-text-base-secondary" />}
                                    />
                                </span>
                            )}
                            {showMicrophone && (
                                <span className="grid size-10 flex-none *:w-full">
                                    <Button
                                        style="tertiary"
                                        size={40}
                                        rounding="pill"
                                        paddingX="empty"
                                        assetOnly
                                        assetSize="small"
                                        ariaLabel={microphoneAriaLabel}
                                        disabled={!enabled}
                                        onClick={onMicrophoneClick}
                                        leftSide={<DefaultIcon name="voice_search" size={16} color="currentColor" className="text-text-base-secondary" />}
                                    />
                                </span>
                            )}
                        </div>
                    )}
                </div>
                {showFilters && (
                    <div className="relative grid size-12 flex-none *:w-full">
                        <Button
                            style="lightBlur"
                            size={48}
                            rounding="pill"
                            paddingX="empty"
                            assetOnly
                            assetSize="small"
                            ariaLabel={filtersActive ? filtersActiveAriaLabel : filtersAriaLabel}
                            disabled={!enabled}
                            onClick={onFiltersClick}
                            leftSide={<DefaultIcon name="filter" size={16} color="currentColor" className="text-text-base-secondary" />}
                        />
                        {filtersActive && (
                            <div className="pointer-events-none absolute inset-0 flex items-start justify-end p-3" aria-hidden="true">
                                <span className="block size-2 flex-none rounded-full bg-surface-brand-primary" />
                            </div>
                        )}
                    </div>
                )}
            </form>
        </Section>
    );
};

export const candidateSearchBarMeta = {
    value: { hidden: true },
    defaultValue: { hideable: true, label: 'Query' },
    onChange: { hidden: true },
    onSearch: { hidden: true },
    onClear: { hidden: true },
    onMicrophoneClick: { hidden: true },
    onFiltersClick: { hidden: true },
    showMicrophone: { label: 'Microphone' },
    showFilters: { label: 'Filters button' },
    filtersActive: { label: 'Filters dot' },
    autoFocus: { hidden: true },
    ariaLabel: { hidden: true },
    clearAriaLabel: { hidden: true },
    microphoneAriaLabel: { hidden: true },
    filtersAriaLabel: { hidden: true },
    filtersActiveAriaLabel: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateSearchBarProps>;

export const candidateSearchBarVariants = [
    { name: 'Empty', element: <CandidateSearchBar /> },
    { name: 'Focused with filters', element: <CandidateSearchBar defaultValue="Interst" showFilters autoFocus /> },
    { name: 'Active filters', element: <CandidateSearchBar defaultValue="Interstellar" showFilters filtersActive /> },
    { name: 'Loading', element: <CandidateSearchBar defaultValue="Interstellar" showFilters inProgress /> },
    { name: 'Without microphone', element: <CandidateSearchBar showMicrophone={false} /> },
    { name: 'Disabled', element: <CandidateSearchBar showFilters enabled={false} /> },
] satisfies ComponentVariants;

const PreviewLabel = ({ children }: { children: ReactNode }) => (
    <p className="m-0 px-4 text-body font-medium text-text-base-secondary">{children}</p>
);

const Preview = () => {
    const [query, setQuery] = useState('Interst');
    const [filtersActive, setFiltersActive] = useState(true);
    const [action, setAction] = useState('');
    return (
        <div className="grid gap-4 bg-surface-base-page py-6 font-sans text-text-base-primary">
            <PreviewLabel>Live query, focused</PreviewLabel>
            <CandidateSearchBar
                value={query}
                onChange={setQuery}
                onSearch={(text) => setAction(`Submitted: ${text}`)}
                onClear={() => setAction('Query cleared')}
                onMicrophoneClick={() => setAction('Microphone tapped')}
                onFiltersClick={() => {
                    setFiltersActive(!filtersActive);
                    setAction('Filters tapped');
                }}
                showFilters
                filtersActive={filtersActive}
                autoFocus
            />
            <p role="status" className="m-0 px-4 text-caption font-regular text-text-base-tertiary wrap-anywhere">
                {action || `Query: ${query || 'empty'}`}
            </p>
            <PreviewLabel>Empty</PreviewLabel>
            <CandidateSearchBar />
            <PreviewLabel>Filled, long query</PreviewLabel>
            <CandidateSearchBar defaultValue="A light comedy to watch with the family tonight" showFilters />
            <PreviewLabel>Loading</PreviewLabel>
            <CandidateSearchBar defaultValue="Interstellar" showFilters inProgress />
            <PreviewLabel>Without microphone</PreviewLabel>
            <CandidateSearchBar defaultValue="Interstellar" showMicrophone={false} />
            <PreviewLabel>Disabled</PreviewLabel>
            <CandidateSearchBar showFilters enabled={false} />
        </div>
    );
};

export { CandidateSearchBar };
export { Preview as CandidateSearchBarPreview };
