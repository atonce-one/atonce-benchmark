import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowIcon } from '@ds/components/ArrowIcon';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Input } from '@ds/components/Input';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { TextBadge } from '@ds/components/TextBadge';
import type { Color, ComponentVariants, PropMeta, Range, Text } from '@ds/components/types';

type CandidateSearchBarGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';

type CandidateSearchBarProps = {
    value?: Text;
    defaultValue?: Text;
    placeholder?: Text;
    filterCount?: Range<0, 99>;
    enabled?: boolean;
    autoFocus?: boolean;
    onChange?: (value: string) => void;
    onSearch?: (value: string) => void;
    onBackClick?: () => void;
    onVoiceClick?: () => void;
    onFiltersClick?: () => void;
    ariaLabel?: Text;
    backAriaLabel?: Text;
    clearAriaLabel?: Text;
    voiceAriaLabel?: Text;
    filtersAriaLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: CandidateSearchBarGap;
    className?: Text;
    ariaLabelledBy?: Text;
};

// Input reserves 16px for a trailing icon. The slot grows to hold two 48px buttons flush with the pill edge.
const FIELD_CLASS = 'min-w-0 flex-1 *:*:last:-mr-4 *:*:last:ml-0 *:*:last:w-auto';

/**
 * Section, top of the screen only. The search row: a pill query field with clear and microphone, and a round filters button with a count; not the search intro and not a title bar.
 * A query swaps the leading search icon for a back control and shows clear. Do not confuse it with SearchPanel, which adds prompt cards, or with Navbar.
 * Copy one of these:
 * - Empty — <CandidateSearchBar />.
 * - Query and filters — <CandidateSearchBar defaultValue="Interstellar" filterCount={3} />.
 * - Focused — <CandidateSearchBar autoFocus />.
 * - Long query — <CandidateSearchBar defaultValue="A slow-burning detective series set in a small northern town" filterCount={12} />.
 * - Disabled — <CandidateSearchBar enabled={false} />.
 * @labels ivi, section, candidate
 */
const CandidateSearchBar = ({
    value,
    defaultValue = '',
    placeholder = 'Films, series, people',
    filterCount = 0,
    enabled = true,
    autoFocus = false,
    onChange,
    onSearch,
    onBackClick,
    onVoiceClick,
    onFiltersClick,
    ariaLabel = 'Search',
    backAriaLabel = 'Back',
    clearAriaLabel = 'Clear search',
    voiceAriaLabel = 'Search by voice',
    filtersAriaLabel,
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
    const hasQuery = query.length > 0;
    const hasFilters = filterCount > 0;
    const filtersName = filtersAriaLabel ?? (hasFilters ? `Filters, ${filterCount} active` : 'Filters');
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
            className={className}
            ariaLabelledBy={ariaLabelledBy}
        >
            <form
                ref={formRef}
                className="m-0 flex w-full items-center gap-2 font-sans"
                role="search"
                aria-label={ariaLabel}
                onSubmit={(event) => {
                    event.preventDefault();
                    if (enabled && query.trim()) onSearch?.(query.trim());
                }}
            >
                <Input
                    className={FIELD_CLASS}
                    rounding="pill"
                    floatingLabel={false}
                    type="search"
                    value={query}
                    onChange={updateQuery}
                    placeholder={placeholder}
                    disabled={!enabled}
                    ariaLabel={ariaLabel}
                    inputProps={{ autoComplete: 'off', enterKeyHint: 'search', autoFocus }}
                    hasLeftSide
                    leftSideType={hasQuery ? 'button' : 'icon'}
                    leftSide={
                        hasQuery ? (
                            <ArrowIcon name="left" size={16} color="currentColor" className="text-text-base-primary" />
                        ) : (
                            <DefaultIcon name="search" size={16} color="currentColor" />
                        )
                    }
                    leftAriaLabel={backAriaLabel}
                    onLeftClick={onBackClick}
                    hasRightSide
                    rightSideType="icon"
                    rightSide={
                        <>
                            {hasQuery && (
                                <Button
                                    style="tertiary"
                                    size={48}
                                    rounding="pill"
                                    paddingX="empty"
                                    assetOnly
                                    assetSize="small"
                                    ariaLabel={clearAriaLabel}
                                    disabled={!enabled}
                                    onClick={clearQuery}
                                    leftSide={
                                        <SymbolIcon name="close" size={16} color="currentColor" className="text-text-base-secondary" />
                                    }
                                />
                            )}
                            <Button
                                style="tertiary"
                                size={48}
                                rounding="pill"
                                paddingX="empty"
                                assetOnly
                                assetSize="small"
                                ariaLabel={voiceAriaLabel}
                                disabled={!enabled}
                                onClick={onVoiceClick}
                                leftSide={
                                    <DefaultIcon name="voice_search" size={16} color="currentColor" className="text-text-base-secondary" />
                                }
                            />
                        </>
                    }
                />
                <div className="relative flex size-12 flex-none">
                    <Button
                        style="lightBlur"
                        size={48}
                        rounding="pill"
                        paddingX="empty"
                        assetOnly
                        assetSize="small"
                        ariaLabel={filtersName}
                        disabled={!enabled}
                        onClick={onFiltersClick}
                        leftSide={<DefaultIcon name="filter" size={16} color="currentColor" className="text-text-base-secondary" />}
                    />
                    {hasFilters && (
                        <span className="pointer-events-none absolute top-0 right-0 flex" aria-hidden="true">
                            <TextBadge variant={enabled ? 'brand' : 'neutral'} size="small" label={String(filterCount)} />
                        </span>
                    )}
                </div>
            </form>
        </Section>
    );
};

export const candidateSearchBarMeta = {
    value: { hidden: true },
    defaultValue: { hideable: true, label: 'Query' },
    filterCount: { hideable: true, label: 'Active filters' },
    autoFocus: { hidden: true },
    onChange: { hidden: true },
    onSearch: { hidden: true },
    onBackClick: { hidden: true },
    onVoiceClick: { hidden: true },
    onFiltersClick: { hidden: true },
    ariaLabel: { hidden: true },
    backAriaLabel: { hidden: true },
    clearAriaLabel: { hidden: true },
    voiceAriaLabel: { hidden: true },
    filtersAriaLabel: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateSearchBarProps>;

export const candidateSearchBarVariants = [
    { name: 'Empty', element: <CandidateSearchBar /> },
    { name: 'Query and filters', element: <CandidateSearchBar defaultValue="Interstellar" filterCount={3} /> },
    { name: 'Focused', element: <CandidateSearchBar autoFocus /> },
    {
        name: 'Long query',
        element: (
            <CandidateSearchBar defaultValue="A slow-burning detective series set in a small northern town" filterCount={12} />
        ),
    },
    { name: 'Disabled', element: <CandidateSearchBar enabled={false} /> },
] satisfies ComponentVariants;

const PreviewGroup = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="grid min-w-0 gap-2">
        <p className="m-0 px-4 text-body font-medium text-text-base-secondary">{title}</p>
        {children}
    </div>
);

const Preview = () => {
    const [query, setQuery] = useState('Interstellar');
    const [action, setAction] = useState('');
    return (
        <div className="grid gap-6 bg-surface-base-page py-6 font-sans text-text-base-primary">
            <PreviewGroup title="Interactive">
                <CandidateSearchBar
                    value={query}
                    filterCount={3}
                    onChange={setQuery}
                    onSearch={(text) => setAction(`Searched for “${text}”`)}
                    onBackClick={() => setAction('Back tapped')}
                    onVoiceClick={() => setAction('Microphone tapped')}
                    onFiltersClick={() => setAction('Filters tapped')}
                />
                <p role="status" className="m-0 px-4 text-caption font-regular text-text-base-tertiary">
                    {action || 'Edit the query or tap a control'}
                </p>
            </PreviewGroup>
            <PreviewGroup title="Empty">
                <CandidateSearchBar />
            </PreviewGroup>
            <PreviewGroup title="Focused">
                <CandidateSearchBar autoFocus />
            </PreviewGroup>
            <PreviewGroup title="Long query">
                <CandidateSearchBar
                    defaultValue="A slow-burning detective series set in a small northern town"
                    filterCount={12}
                />
            </PreviewGroup>
            <PreviewGroup title="Disabled">
                <CandidateSearchBar enabled={false} />
                <CandidateSearchBar enabled={false} defaultValue="Interstellar" filterCount={3} />
            </PreviewGroup>
        </div>
    );
};

export { CandidateSearchBar };
export { Preview as CandidateSearchBarPreview };
