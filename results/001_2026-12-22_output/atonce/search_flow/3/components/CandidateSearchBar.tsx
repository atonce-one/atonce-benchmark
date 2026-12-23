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

type CandidateSearchBarProps = {
    value?: Text;
    defaultValue?: Text;
    placeholder?: Text;
    showBackButton?: boolean;
    activeFilters?: Range<0, 99>;
    autoFocus?: boolean;
    onChange?: (value: string) => void;
    onSearch?: (value: string) => void;
    onBackClick?: () => void;
    onVoiceClick?: () => void;
    onFilterClick?: () => void;
    backHref?: Text;
    voiceHref?: Text;
    filterHref?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

/**
 * Section, top of the screen only. The search bar: an optional back button, a pill search field with clear and voice buttons inside, and a round filter button with a counter; not a page title bar and not the prompt cards.
 * Pin it with Sticky under StatusBar. Do not confuse it with Navbar, which has a title, or with SearchPanel, which has an intro and prompts.
 * The clear button appears by itself once the field has text. The filter counter appears when activeFilters is above 0.
 * Copy one of these:
 * - Empty — <CandidateSearchBar />.
 * - Live results — <CandidateSearchBar showBackButton defaultValue="Detective" />.
 * - Filters active — <CandidateSearchBar showBackButton defaultValue="Detective" activeFilters={3} />.
 * - Links — <CandidateSearchBar showBackButton backHref="#search" voiceHref="#voice" filterHref="#filters" />.
 * @labels ivi, section, candidate
 */
const CandidateSearchBar = ({
    value,
    defaultValue = '',
    placeholder = 'Films, series, people',
    showBackButton = false,
    activeFilters = 0,
    autoFocus = false,
    onChange,
    onSearch,
    onBackClick,
    onVoiceClick,
    onFilterClick,
    backHref,
    voiceHref,
    filterHref,
    spacingTop = 2,
    spacingBottom = 2,
    sidePadding = 'Default',
    background = 'Primary',
    backgroundColor,
    gap = 'None',
    className = '',
    ariaLabelledBy,
}: CandidateSearchBarProps) => {
    const formRef = useRef<HTMLFormElement>(null);
    const [localValue, setLocalValue] = useState(defaultValue);
    const query = value !== undefined ? value : localValue;
    const filled = query.length > 0;
    const filtered = activeFilters > 0;

    const updateQuery = (next: string) => {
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
            <form
                ref={formRef}
                className="m-0 flex w-full items-center gap-2"
                role="search"
                aria-label="Search films, series and people"
                onSubmit={(event) => {
                    event.preventDefault();
                    if (!query.trim()) return;
                    // Dismisses the on-screen keyboard so the results are visible.
                    event.currentTarget.querySelector('input')?.blur();
                    onSearch?.(query.trim());
                }}
            >
                {showBackButton && (
                    <div className="-ml-4 -mr-2 flex-none">
                        <Button
                            style="tertiary"
                            size={48}
                            rounding="pill"
                            paddingX="empty"
                            assetOnly
                            assetSize="medium"
                            ariaLabel="Back"
                            href={backHref}
                            onClick={onBackClick}
                            leftSide={<ArrowIcon name="left_straight" size={20} color="currentColor" className="text-text-base-primary" />}
                        />
                    </div>
                )}
                <div className="relative min-w-0 flex-1">
                    {/* The empty right slot reserves room for voice; the extra padding reserves room for clear. */}
                    <Input
                        rounding="pill"
                        floatingLabel={false}
                        type="search"
                        value={query}
                        onChange={updateQuery}
                        placeholder={placeholder}
                        leftSide={<DefaultIcon name="search" size={16} color="currentColor" />}
                        hasRightSide
                        ariaLabel="Search"
                        className={filled ? '*:pr-14' : ''}
                        inputProps={{
                            autoComplete: 'off',
                            autoCorrect: 'off',
                            spellCheck: false,
                            enterKeyHint: 'search',
                            autoFocus,
                        }}
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center">
                        {filled && (
                            <Button
                                style="tertiary"
                                size={48}
                                rounding="pill"
                                paddingX="empty"
                                assetOnly
                                assetSize="small"
                                ariaLabel="Clear search"
                                onClick={clearQuery}
                                leftSide={<SymbolIcon name="close" size={16} color="currentColor" className="text-text-base-secondary" />}
                            />
                        )}
                        <Button
                            style="tertiary"
                            size={48}
                            rounding="pill"
                            paddingX="empty"
                            assetOnly
                            assetSize="small"
                            ariaLabel="Search by voice"
                            href={voiceHref}
                            onClick={onVoiceClick}
                            leftSide={<DefaultIcon name="voice_search" size={16} color="currentColor" className="text-text-base-secondary" />}
                        />
                    </div>
                </div>
                <div className="relative flex-none">
                    <Button
                        style="lightBlur"
                        size={48}
                        rounding="pill"
                        paddingX="empty"
                        assetOnly
                        assetSize="small"
                        ariaLabel={filtered ? `Filters, ${activeFilters} active` : 'Filters'}
                        href={filterHref}
                        onClick={onFilterClick}
                        leftSide={
                            <DefaultIcon
                                name="filter"
                                size={16}
                                color="currentColor"
                                className={filtered ? 'text-text-base-primary' : 'text-text-base-secondary'}
                            />
                        }
                    />
                    {filtered && (
                        <span className="pointer-events-none absolute -top-1 -right-1 flex" aria-hidden="true">
                            <TextBadge variant="brand" size="small" label={String(activeFilters)} />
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
    showBackButton: { label: 'Back button' },
    activeFilters: { hideable: true },
    autoFocus: { hidden: true },
    onChange: { hidden: true },
    onSearch: { hidden: true },
    onBackClick: { hidden: true },
    onVoiceClick: { hidden: true },
    onFilterClick: { hidden: true },
    backHref: { hidden: true },
    voiceHref: { hidden: true },
    filterHref: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateSearchBarProps>;

export const candidateSearchBarVariants = [
    { name: 'Empty', element: <CandidateSearchBar /> },
    { name: 'Live results · back and clear', element: <CandidateSearchBar showBackButton defaultValue="Detective" /> },
    { name: 'Filters active', element: <CandidateSearchBar showBackButton defaultValue="Detective" activeFilters={3} /> },
    { name: 'Empty · filters active', element: <CandidateSearchBar activeFilters={2} /> },
    {
        name: 'Long query',
        element: <CandidateSearchBar showBackButton defaultValue="A gripping detective series set in a small northern town" />,
    },
] satisfies ComponentVariants;

const PreviewLabel = ({ children }: { children: ReactNode }) => (
    <p className="m-0 px-4 text-body font-medium text-text-base-secondary">{children}</p>
);

const Preview = () => {
    const [query, setQuery] = useState('');
    const [action, setAction] = useState('');
    return (
        <div className="flex w-full flex-col gap-4 bg-surface-base-page py-6 font-sans text-text-base-primary">
            <PreviewLabel>Interactive · tap the field to see focus</PreviewLabel>
            <CandidateSearchBar
                showBackButton
                value={query}
                onChange={setQuery}
                onSearch={(text) => setAction(`Search: ${text}`)}
                onBackClick={() => setAction('Back')}
                onVoiceClick={() => setAction('Voice search')}
                onFilterClick={() => setAction('Filters')}
            />
            <p role="status" className="m-0 px-4 text-caption font-regular text-text-base-tertiary">
                {action || `Query: ${query || '—'}`}
            </p>
            <PreviewLabel>Empty</PreviewLabel>
            <CandidateSearchBar />
            <PreviewLabel>Filled · back and clear</PreviewLabel>
            <CandidateSearchBar showBackButton defaultValue="Detective" />
            <PreviewLabel>Filters active</PreviewLabel>
            <CandidateSearchBar showBackButton defaultValue="Detective" activeFilters={3} />
            <PreviewLabel>Empty · filters active</PreviewLabel>
            <CandidateSearchBar activeFilters={2} />
            <PreviewLabel>Long query stays on one line</PreviewLabel>
            <CandidateSearchBar showBackButton defaultValue="A gripping detective series set in a small northern town" />
        </div>
    );
};

export { CandidateSearchBar };
export { Preview as CandidateSearchBarPreview };
