import { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Section } from '@ds/components/Section';
import { SimpleTile } from '@ds/components/SimpleTile';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateSearchBar } from './components/CandidateSearchBar';

const openResults = () => {
    window.location.hash = 'search_results';
};

/**
 * ## Page: Search start
 *
 * The start of a search: an empty field with a microphone, recent queries, trending chips and the weekly top 10.
 */
function SearchStartScreen() {
    const [query, setQuery] = useState('');
    const [recentQueries, setRecentQueries] = useState([
        'Severance',
        'Rami Malek',
        'Korean thrillers',
        'Cinema Paradiso',
    ]);

    const submitQuery = (value: string) => {
        if (value.trim()) {
            openResults();
        }
    };

    const removeQuery = (removed: string) => {
        setRecentQueries((current) => current.filter((item) => item !== removed));
    };

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar layout="compact" surface="opaque" />
            </Sticky>

            <CandidateSearchBar
                value={query}
                onChange={setQuery}
                onSearch={submitQuery}
                onClear={() => setQuery('')}
                onMicrophoneClick={() => {
                    window.location.hash = 'voice_search';
                }}
                placeholder="Movies, series, people"
                ariaLabel="Search"
                clearAriaLabel="Clear search"
                microphoneAriaLabel="Search by voice"
                showMicrophone
                showFilters={false}
                spacingTop={2}
                spacingBottom={6}
            />

            {recentQueries.length > 0 && (
                <CellGroup
                    title="Recent searches"
                    sidePadding="Default"
                    spacingTop={0}
                    spacingBottom={6}
                    footer={
                        <Button
                            style="tertiarySubtle"
                            size={40}
                            label="Clear recent searches"
                            onClick={() => setRecentQueries([])}
                        />
                    }
                >
                    {recentQueries.map((item, index) => (
                        <Cell
                            key={item}
                            size="regular"
                            title={item}
                            iconSize={20}
                            leftSide={<DefaultIcon name="clock" size={20} />}
                            actionType="shevron"
                            onAction={openResults}
                            hasDivider={index < recentQueries.length - 1}
                            trailingView={
                                <Button
                                    style="tertiarySubtle"
                                    size={40}
                                    iconMode="onlyIcon"
                                    assetSize="xsmall"
                                    icon={
                                        <SymbolIcon
                                            name="close"
                                            size={16}
                                            color="currentColor"
                                            className="text-icon-base-tertiary"
                                        />
                                    }
                                    ariaLabel={`Remove “${item}” from recent searches`}
                                    onClick={() => removeQuery(item)}
                                />
                            }
                        />
                    ))}
                </CellGroup>
            )}

            <Section gap="Small" spacingBottom={6}>
                <BlockHeader header="Trending now" size="section" arrowMode="none" />
                <div className="flex flex-wrap gap-2">
                    <SimpleTile label="Project Hail Mary" showIcon={false} status="idle" onClick={openResults} />
                    <SimpleTile label="Oppenheimer" showIcon={false} status="idle" onClick={openResults} />
                    <SimpleTile label="The Last of Us" showIcon={false} status="idle" onClick={openResults} />
                    <SimpleTile label="Anime" showIcon={false} status="idle" onClick={openResults} />
                    <SimpleTile label="Morgan Freeman" showIcon={false} status="idle" onClick={openResults} />
                    <SimpleTile label="Marvel Heroes" showIcon={false} status="idle" onClick={openResults} />
                    <SimpleTile label="Christmas movies" showIcon={false} status="idle" onClick={openResults} />
                    <SimpleTile label="Family comedies" showIcon={false} status="idle" onClick={openResults} />
                </div>
            </Section>

            <PosterShelf
                variant="top10"
                header="Top 10 searches this week"
                spacingBottom={8}
                posters={[
                    {
                        alt: 'Project Hail Mary',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                        onClick: openResults,
                    },
                    {
                        alt: 'The Super Mario Galaxy Movie',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
                        onClick: openResults,
                    },
                    {
                        alt: 'The Penguin',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content',
                        onClick: openResults,
                    },
                    {
                        alt: 'Severance',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content',
                        onClick: openResults,
                    },
                    {
                        alt: 'Oppenheimer',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
                        onClick: openResults,
                    },
                    {
                        alt: 'The Last of Us',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content',
                        onClick: openResults,
                    },
                    {
                        alt: 'Inception',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b3eea434635a427d8e3de922424016ae/content',
                        onClick: openResults,
                    },
                    {
                        alt: 'Parasite',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bf67a249c2244930b454266537f49253/content',
                        onClick: openResults,
                    },
                    {
                        alt: 'Poor Things',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content',
                        onClick: openResults,
                    },
                    {
                        alt: 'The Substance',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d74046c6177f42d492555842b4e42d93/content',
                        onClick: openResults,
                    },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp
                    activeIndex={1}
                    animateOnScroll={false}
                    parentBottomPadding={0}
                    items={[
                        { icon: 'home', label: 'Home' },
                        { icon: 'search', label: 'Search' },
                        { icon: 'tv_channels', label: 'TV' },
                        { icon: 'favorite', label: 'My ivi' },
                        { icon: 'person', label: 'Account' },
                    ]}
                    onItemClick={(index) => {
                        if (index === 1) {
                            window.location.hash = 'search_start';
                        }
                    }}
                />
            </Sticky>
        </>
    );
}

export { SearchStartScreen };
