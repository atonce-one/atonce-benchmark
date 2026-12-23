import { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Section } from '@ds/components/Section';
import { SlimPosterBlock } from '@ds/components/SlimPosterBlock';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateSearchBar } from './components/CandidateSearchBar';
import { CandidateSearchQueryRow } from './components/CandidateSearchQueryRow';

const initialRecent = ['Tom Hanks', 'Interstellar', 'movies about space', 'The Bear'];

const openResults = () => {
    window.location.hash = 'search_results';
};

const openVoice = () => {
    window.location.hash = 'voice_search';
};

const openFilters = () => {
    window.location.hash = 'filters';
};

/**
 * ## Page: Search start
 *
 * The search tab before anything is typed: the search row, recent queries, trending searches
 * and a sideways row of titles that are popular in search.
 */
function SearchStartScreen() {
    const [query, setQuery] = useState('');
    const [recent, setRecent] = useState<string[]>(initialRecent);

    const removeRecent = (removed: string) => {
        setRecent((current) => current.filter((item) => item !== removed));
    };

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar layout="compact" />
            </Sticky>

            <CandidateSearchBar
                value={query}
                onChange={setQuery}
                onSearch={openResults}
                onBackClick={() => setQuery('')}
                onVoiceClick={openVoice}
                onFiltersClick={openFilters}
                placeholder="Movies, series and people"
                ariaLabel="Search movies, series and people"
                backAriaLabel="Back"
                clearAriaLabel="Clear query"
                voiceAriaLabel="Search by voice"
                filtersAriaLabel="Filters"
                spacingTop={2}
                spacingBottom={4}
            />

            {recent.length > 0 && (
                <Section gap="Tight" spacingBottom={6}>
                    <div className="flex items-center justify-between gap-3">
                        <BlockHeader header="Recent searches" size="section" arrowMode="none" />
                        <Button
                            label="Clear all"
                            style="tertiary"
                            size={32}
                            iconMode="noIcon"
                            paddingX="empty"
                            ariaLabel="Clear all recent searches"
                            onClick={() => setRecent([])}
                        />
                    </div>
                    <div className="flex flex-col">
                        {recent.map((item, index) => (
                            <CandidateSearchQueryRow
                                key={item}
                                variant="recent"
                                title={item}
                                removeAriaLabel="Remove"
                                hasDivider={index < recent.length - 1}
                                onClick={openResults}
                                onRemove={removeRecent}
                            />
                        ))}
                    </div>
                </Section>
            )}

            <Section gap="Tight" spacingBottom={6}>
                <BlockHeader header="Trending searches" size="section" arrowMode="none" />
                <div className="flex flex-col">
                    <CandidateSearchQueryRow
                        variant="trending"
                        rank={1}
                        title="Dune: Part Two"
                        subtitle="Movie"
                        hasDivider
                        onClick={openResults}
                    />
                    <CandidateSearchQueryRow
                        variant="trending"
                        rank={2}
                        title="Project Hail Mary"
                        subtitle="Movie"
                        rising
                        risingAriaLabel="Rising"
                        hasDivider
                        onClick={openResults}
                    />
                    <CandidateSearchQueryRow
                        variant="trending"
                        rank={3}
                        title="Squid Game"
                        subtitle="Series"
                        hasDivider
                        onClick={openResults}
                    />
                    <CandidateSearchQueryRow
                        variant="trending"
                        rank={4}
                        title="Fallout"
                        subtitle="Series"
                        rising
                        risingAriaLabel="Rising"
                        hasDivider
                        onClick={openResults}
                    />
                    <CandidateSearchQueryRow
                        variant="trending"
                        rank={5}
                        title="The White Lotus"
                        subtitle="Series"
                        onClick={openResults}
                    />
                </div>
            </Section>

            <Section gap="Small" spacingBottom={12} sidePadding="None">
                <div className="px-4">
                    <BlockHeader header="Popular in search now" size="section" arrowMode="none" />
                </div>
                <div className="flex gap-2 overflow-x-auto px-4 pb-6">
                    <SlimPosterBlock
                        type="poster"
                        className="shrink-0"
                        posterImage="/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content"
                        title="Severance"
                        subtitle="By subscription"
                        auxTextBadge="16+"
                        auxTextBadgeVariant="dark"
                    />
                    <SlimPosterBlock
                        type="poster"
                        className="shrink-0"
                        posterImage="/api/v0/assets/by-global-id/gid_asset_d6395cbc7e9c4bd79ee612d85a4b06b7/content"
                        title="The Wild Robot"
                        subtitle={'Rent for 199\u00a0₽'}
                        auxTextBadge="6+"
                        auxTextBadgeVariant="dark"
                    />
                    <SlimPosterBlock
                        type="poster"
                        className="shrink-0"
                        posterImage="/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content"
                        title="Succession"
                        subtitle="By subscription"
                        auxTextBadge="18+"
                        auxTextBadgeVariant="dark"
                    />
                    <SlimPosterBlock
                        type="poster"
                        className="shrink-0"
                        posterImage="/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content"
                        title="Everything Everywhere All at Once"
                        subtitle="Free"
                        auxTextBadge="16+"
                        auxTextBadgeVariant="dark"
                    />
                    <SlimPosterBlock
                        type="poster"
                        className="shrink-0"
                        posterImage="/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content"
                        title="The Penguin"
                        subtitle="By subscription"
                        auxTextBadge="18+"
                        auxTextBadgeVariant="dark"
                    />
                    <SlimPosterBlock
                        type="poster"
                        className="shrink-0"
                        posterImage="/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content"
                        title="Poor Things"
                        subtitle={'Rent for 199\u00a0₽'}
                        auxTextBadge="18+"
                        auxTextBadgeVariant="dark"
                    />
                </div>
            </Section>

            <Section spacingTop={12} spacingBottom={12} gap="None" />

            <Sticky side="bottom">
                <TabBarApp activeIndex={1} animateOnScroll={false} parentBottomPadding={0} />
            </Sticky>
        </>
    );
}

export { SearchStartScreen };
