import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowIcon } from '@ds/components/ArrowIcon';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Input } from '@ds/components/Input';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import type { Color, ComponentVariants, PropMeta, Range, Text } from '@ds/components/types';

type CandidateSearchBarGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';

type CandidateSearchBarProps = {
    value?: Text;
    defaultValue?: Text;
    onChange?: (value: string) => void;
    onSearch?: (value: string) => void;
    placeholder?: Text;
    enabled?: boolean;
    autoFocus?: boolean;
    showBackButton?: boolean;
    showFilterButton?: boolean;
    hasActiveFilters?: boolean;
    onBackClick?: () => void;
    onFilterClick?: () => void;
    onVoiceClick?: () => void;
    ariaLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: CandidateSearchBarGap;
    className?: Text;
    ariaLabelledBy?: Text;
};

const SIDE_SLOT_CLASS = 'relative flex size-12 flex-none items-center justify-center';

/**
 * Section. The search field row: a pill search field with clear and voice buttons, plus optional round back and filter buttons; not the search intro with prompt cards.
 * Pin it with Sticky at the top of a search screen: its page-coloured surface is opaque. Do not confuse it with SearchPanel or with a single Input.
 * Copy one of these:
 * - Empty — <CandidateSearchBar />.
 * - Filled — <CandidateSearchBar defaultValue="Interstellar" />.
 * - Results · back and filter — <CandidateSearchBar defaultValue="Interstellar" showBackButton showFilterButton />.
 * - Results · filters active — <CandidateSearchBar defaultValue="Interstellar" showBackButton showFilterButton hasActiveFilters />.
 * - Focused on open — <CandidateSearchBar autoFocus />.
 * - Disabled — <CandidateSearchBar enabled={false} />.
 * @labels ivi, section, candidate
 */
const CandidateSearchBar = ({
    value,
    defaultValue = '',
    onChange,
    onSearch,
    placeholder = 'Titles and people',
    enabled = true,
    autoFocus = false,
    showBackButton = false,
    showFilterButton = false,
    hasActiveFilters = false,
    onBackClick,
    onFilterClick,
    onVoiceClick,
    ariaLabel = 'Search',
    spacingTop = 2,
    spacingBottom = 2,
    sidePadding = 'Default',
    background = 'Primary',
    backgroundColor,
    gap = 'None',
    className = '',
    ariaLabelledBy,
}: CandidateSearchBarProps) => {
    const [localValue, setLocalValue] = useState(defaultValue);
    const formRef = useRef<HTMLFormElement>(null);
    const query = value !== undefined ? value : localValue;
    const canClear = enabled && query.length > 0;

    const updateQuery = (next: string) => {
        if (!enabled) return;
        if (value === undefined) setLocalValue(next);
        onChange?.(next);
    };
    const clearQuery = () => {
        updateQuery('');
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
            <div className="flex w-full min-w-0 items-center gap-2">
                {showBackButton && (
                    <span className={SIDE_SLOT_CLASS}>
                        <Button
                            style="lightBlur"
                            size={48}
                            rounding="pill"
                            paddingX="empty"
                            assetOnly
                            assetSize="small"
                            ariaLabel="Back"
                            onClick={onBackClick}
                            leftSide={<ArrowIcon name="left" size={16} color="currentColor" className="text-text-base-primary" />}
                        />
                    </span>
                )}
                <div className="relative min-w-0 flex-1">
                    <form
                        ref={formRef}
                        className="m-0 w-full"
                        role="search"
                        aria-label={ariaLabel}
                        onSubmit={(event) => {
                            event.preventDefault();
                            const text = query.trim();
                            if (!enabled || !text) return;
                            // Closes the on-screen keyboard so the results are visible.
                            event.currentTarget.querySelector('input')?.blur();
                            onSearch?.(text);
                        }}
                    >
                        {/* The empty right slot reserves 48px for the voice button; the wider padding adds 40px for clear. */}
                        <Input
                            rounding="pill"
                            floatingLabel={false}
                            type="search"
                            value={query}
                            onChange={updateQuery}
                            placeholder={placeholder}
                            disabled={!enabled}
                            leftSide={<DefaultIcon name="search" size={16} color="currentColor" />}
                            hasRightSide
                            rightSide={<span aria-hidden="true" />}
                            ariaLabel={ariaLabel}
                            className={canClear ? '*:pr-14' : ''}
                            inputProps={{ autoComplete: 'off', autoCorrect: 'off', spellCheck: false, enterKeyHint: 'search', autoFocus }}
                        />
                    </form>
                    <div className="absolute inset-y-0 right-0 flex items-center">
                        {canClear && (
                            // Cancelling mousedown keeps the caret in the field while clear is tapped.
                            <span
                                className="flex size-10 flex-none items-center justify-center"
                                onMouseDown={(event) => event.preventDefault()}
                            >
                                <Button
                                    style="tertiary"
                                    size={40}
                                    rounding="pill"
                                    paddingX="empty"
                                    assetOnly
                                    assetSize="small"
                                    ariaLabel="Clear"
                                    onClick={clearQuery}
                                    leftSide={<SymbolIcon name="close" size={16} color="currentColor" className="text-text-base-tertiary" />}
                                />
                            </span>
                        )}
                        <span className="flex size-12 flex-none items-center justify-center">
                            <Button
                                style="tertiary"
                                size={48}
                                rounding="pill"
                                paddingX="empty"
                                assetOnly
                                assetSize="small"
                                ariaLabel="Search by voice"
                                disabled={!enabled}
                                onClick={onVoiceClick}
                                leftSide={<DefaultIcon name="voice_search" size={16} color="currentColor" className="text-text-base-primary" />}
                            />
                        </span>
                    </div>
                </div>
                {showFilterButton && (
                    <span className={SIDE_SLOT_CLASS}>
                        <Button
                            style="lightBlur"
                            size={48}
                            rounding="pill"
                            paddingX="empty"
                            assetOnly
                            assetSize="small"
                            ariaLabel={hasActiveFilters ? 'Filters, active' : 'Filters'}
                            disabled={!enabled}
                            onClick={onFilterClick}
                            leftSide={<DefaultIcon name="filter" size={16} color="currentColor" className="text-text-base-primary" />}
                        />
                        {hasActiveFilters && (
                            <span
                                className="pointer-events-none absolute top-3 right-3 size-2 rounded-full bg-surface-brand-primary"
                                aria-hidden="true"
                            />
                        )}
                    </span>
                )}
            </div>
        </Section>
    );
};

export const candidateSearchBarMeta = {
    value: { hidden: true },
    defaultValue: { hideable: true, label: 'Query' },
    onChange: { hidden: true },
    onSearch: { hidden: true },
    autoFocus: { hidden: true },
    showBackButton: { label: 'Back button' },
    showFilterButton: { label: 'Filter button' },
    hasActiveFilters: { label: 'Filters active' },
    onBackClick: { hidden: true },
    onFilterClick: { hidden: true },
    onVoiceClick: { hidden: true },
    ariaLabel: { hidden: true },
    gap: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateSearchBarProps>;

export const candidateSearchBarVariants = [
    { name: 'Empty', element: <CandidateSearchBar /> },
    { name: 'Filled', element: <CandidateSearchBar defaultValue="Interstellar" /> },
    {
        name: 'Results · back and filter',
        element: <CandidateSearchBar defaultValue="Interstellar" showBackButton showFilterButton />,
    },
    {
        name: 'Results · filters active',
        element: <CandidateSearchBar defaultValue="Interstellar" showBackButton showFilterButton hasActiveFilters />,
    },
    {
        name: 'Long query',
        element: <CandidateSearchBar defaultValue="A light comedy to watch with friends tonight" showBackButton showFilterButton />,
    },
    { name: 'Disabled', element: <CandidateSearchBar enabled={false} /> },
] satisfies ComponentVariants;

const PreviewGroup = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="flex min-w-0 flex-col gap-2">
        <p className="m-0 px-4 text-caption font-regular text-text-base-tertiary">{title}</p>
        {children}
    </div>
);

const Preview = () => {
    const [query, setQuery] = useState('');
    const [filtersActive, setFiltersActive] = useState(false);
    const [action, setAction] = useState('');
    return (
        <div className="flex w-full min-w-0 flex-col gap-6 bg-surface-base-page py-6 font-sans text-text-base-primary">
            <PreviewGroup title="Interactive · focused on open">
                <CandidateSearchBar
                    autoFocus
                    value={query}
                    onChange={setQuery}
                    onSearch={(text) => setAction(`Search: ${text}`)}
                    showBackButton
                    showFilterButton
                    hasActiveFilters={filtersActive}
                    onBackClick={() => setAction('Back tapped')}
                    onVoiceClick={() => setAction('Voice search tapped')}
                    onFilterClick={() => {
                        setFiltersActive(!filtersActive);
                        setAction('Filters tapped');
                    }}
                />
                <p role="status" className="m-0 px-4 text-caption font-regular text-text-base-secondary wrap-anywhere">
                    {action || `Query: ${query || '—'}`}
                </p>
            </PreviewGroup>
            <PreviewGroup title="Empty">
                <CandidateSearchBar />
            </PreviewGroup>
            <PreviewGroup title="Filled">
                <CandidateSearchBar defaultValue="Interstellar" />
            </PreviewGroup>
            <PreviewGroup title="Filled · back and filter">
                <CandidateSearchBar defaultValue="Interstellar" showBackButton showFilterButton />
            </PreviewGroup>
            <PreviewGroup title="Filled · filters active">
                <CandidateSearchBar defaultValue="Interstellar" showBackButton showFilterButton hasActiveFilters />
            </PreviewGroup>
            <PreviewGroup title="Long query">
                <CandidateSearchBar defaultValue="A light comedy to watch with friends tonight" showBackButton showFilterButton />
            </PreviewGroup>
            <PreviewGroup title="Disabled">
                <CandidateSearchBar enabled={false} />
                <CandidateSearchBar enabled={false} defaultValue="Interstellar" showBackButton showFilterButton />
            </PreviewGroup>
        </div>
    );
};

export { CandidateSearchBar };
export { Preview as CandidateSearchBarPreview };
