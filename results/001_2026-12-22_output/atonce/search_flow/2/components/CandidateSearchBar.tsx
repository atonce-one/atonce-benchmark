import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Input } from '@ds/components/Input';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import type { Color, ComponentVariants, PropMeta, Range, Text } from '@ds/components/types';

type CandidateSearchBarProps = {
    value?: Text;
    defaultValue?: Text;
    onChange?: (value: string) => void;
    onSearch?: (value: string) => void;
    onClear?: () => void;
    onVoiceClick?: () => void;
    onFilterClick?: () => void;
    placeholder?: Text;
    filtersActive?: boolean;
    autoFocus?: boolean;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

// Every icon button owns a 48px cell, so the touch target never shrinks to the glyph.
const BUTTON_CELL_CLASS = 'flex w-12 flex-none *:flex-1';

/**
 * Section, top of the screen only. An opaque search bar: a pill field with clear and voice buttons inside, and a round filter button beside it; not the search intro with prompt cards.
 * Pin it with Sticky side="top". Do not replace it with SearchPanel, which adds a heading and prompts, or with a bare Input.
 * Copy one of these:
 * - Empty — <CandidateSearchBar />.
 * - Focused — <CandidateSearchBar autoFocus />.
 * - Filled — <CandidateSearchBar defaultValue="Interstellar" />.
 * - Filled · active filters — <CandidateSearchBar defaultValue="Interstellar" filtersActive />.
 * @labels ivi, section, candidate
 */
const CandidateSearchBar = ({
    value,
    defaultValue = '',
    onChange,
    onSearch,
    onClear,
    onVoiceClick,
    onFilterClick,
    placeholder = 'Movies, series, people',
    filtersActive = false,
    autoFocus = false,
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

    const updateQuery = (next: string) => {
        if (value === undefined) setLocalValue(next);
        onChange?.(next);
    };
    const clearQuery = () => {
        updateQuery('');
        onClear?.();
        // The clear button unmounts, so focus goes back to the field and the keyboard stays open.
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
            className={`font-sans text-text-base-primary ${className}`}
            ariaLabelledBy={ariaLabelledBy}
        >
            <form
                ref={formRef}
                className="m-0 flex w-full items-center gap-2"
                role="search"
                aria-label="Search movies, series and people"
                onSubmit={(event) => {
                    event.preventDefault();
                    if (query.trim()) onSearch?.(query.trim());
                }}
            >
                <div className="relative min-w-0 flex-1">
                    {/* pr-16 moves the trailing slot left of the voice button; the slot then holds the clear button. */}
                    <Input
                        rounding="pill"
                        floatingLabel={false}
                        type="search"
                        value={query}
                        onChange={updateQuery}
                        placeholder={placeholder}
                        ariaLabel="Search"
                        className="*:pr-16 **:text-ellipsis"
                        leftSide={<DefaultIcon name="search" size={16} color="currentColor" />}
                        rightSide={
                            query.length > 0 ? (
                                <div className={BUTTON_CELL_CLASS}>
                                    <Button
                                        style="tertiary"
                                        size={48}
                                        rounding="pill"
                                        paddingX="empty"
                                        assetOnly
                                        assetSize="small"
                                        ariaLabel="Clear search"
                                        onClick={clearQuery}
                                        leftSide={
                                            <SymbolIcon name="close" size={16} color="currentColor" className="text-icon-base-tertiary" />
                                        }
                                    />
                                </div>
                            ) : undefined
                        }
                        inputProps={{
                            autoComplete: 'off',
                            autoCorrect: 'off',
                            spellCheck: false,
                            enterKeyHint: 'search',
                            autoFocus,
                        }}
                    />
                    <div className={`absolute top-0 right-0 ${BUTTON_CELL_CLASS}`}>
                        <Button
                            style="tertiary"
                            size={48}
                            rounding="pill"
                            paddingX="empty"
                            assetOnly
                            assetSize="small"
                            ariaLabel="Voice search"
                            onClick={onVoiceClick}
                            leftSide={
                                <DefaultIcon name="voice_search" size={16} color="currentColor" className="text-text-base-secondary" />
                            }
                        />
                    </div>
                </div>
                <div className={`relative ${BUTTON_CELL_CLASS}`}>
                    <Button
                        style="lightBlur"
                        size={48}
                        rounding="pill"
                        paddingX="empty"
                        assetOnly
                        assetSize="small"
                        ariaLabel={filtersActive ? 'Filters, active' : 'Filters'}
                        onClick={onFilterClick}
                        leftSide={
                            <DefaultIcon
                                name="filter"
                                size={16}
                                color="currentColor"
                                className={filtersActive ? 'text-text-base-primary' : 'text-text-base-secondary'}
                            />
                        }
                    />
                    {filtersActive && (
                        <span className="pointer-events-none absolute inset-0 flex items-start justify-end p-3" aria-hidden="true">
                            <span className="block size-2 flex-none rounded-full bg-surface-brand-primary" />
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
    onChange: { hidden: true },
    onSearch: { hidden: true },
    onClear: { hidden: true },
    onVoiceClick: { hidden: true },
    onFilterClick: { hidden: true },
    autoFocus: { hidden: true },
    gap: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateSearchBarProps>;

export const candidateSearchBarVariants = [
    { name: 'Empty', element: <CandidateSearchBar /> },
    { name: 'Focused', element: <CandidateSearchBar autoFocus /> },
    { name: 'Filled', element: <CandidateSearchBar defaultValue="Interstellar" /> },
    { name: 'Filled · active filters', element: <CandidateSearchBar defaultValue="Interstellar" filtersActive /> },
    {
        name: 'Long query',
        element: <CandidateSearchBar defaultValue="Detective series set in a small northern town" filtersActive />,
    },
] satisfies ComponentVariants;

const PreviewState = ({ label, children }: { label: string; children: ReactNode }) => (
    <div className="flex min-w-0 flex-col gap-2">
        <p className="m-0 px-4 text-caption font-regular text-text-base-tertiary">{label}</p>
        {children}
    </div>
);

const Preview = () => {
    const [query, setQuery] = useState('Inter');
    const [filtersActive, setFiltersActive] = useState(false);
    const [action, setAction] = useState('');

    return (
        <div className="flex w-full min-w-0 flex-col gap-6 bg-surface-base-page py-6 font-sans text-text-base-primary">
            <PreviewState label="Live: type, submit, clear, tap voice or filters">
                <CandidateSearchBar
                    value={query}
                    filtersActive={filtersActive}
                    onChange={(next) => {
                        setQuery(next);
                        setAction(`Typing: ${next || 'empty'}`);
                    }}
                    onSearch={(next) => setAction(`Search: ${next}`)}
                    onClear={() => setAction('Query cleared')}
                    onVoiceClick={() => setAction('Voice search opened')}
                    onFilterClick={() => {
                        setFiltersActive(!filtersActive);
                        setAction(filtersActive ? 'Filters reset' : 'Filters applied');
                    }}
                />
                <p className="m-0 px-4 text-caption font-regular text-text-base-secondary" role="status">
                    {action || 'No action yet'}
                </p>
            </PreviewState>
            <PreviewState label="Empty">
                <CandidateSearchBar />
            </PreviewState>
            <PreviewState label="Focused">
                <CandidateSearchBar autoFocus />
            </PreviewState>
            <PreviewState label="Filled">
                <CandidateSearchBar defaultValue="Interstellar" />
            </PreviewState>
            <PreviewState label="Filled, active filters">
                <CandidateSearchBar defaultValue="Interstellar" filtersActive />
            </PreviewState>
            <PreviewState label="Long query is cut before the buttons">
                <CandidateSearchBar defaultValue="Detective series set in a small northern town" filtersActive />
            </PreviewState>
        </div>
    );
};

export { CandidateSearchBar };
export { Preview as CandidateSearchBarPreview };
