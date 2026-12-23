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

/**
 * ## Page: Search start
 *
 * The search tab before a query: the empty search bar, recent queries, trending searches and the top 10.
 */
function SearchStartScreen() {
    const [query, setQuery] = useState('');
    const [recent, setRecent] = useState(['Goodfellas', 'Breaking Bad', 'Ryan Gosling', 'movies with Tom Hanks']);

    const openResults = () => {
        window.location.hash = 'live_results';
    };

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar layout="compact" />
                <CandidateSearchBar
                    value={query}
                    placeholder="Movies, series, people"
                    onChange={setQuery}
                    onSearch={openResults}
                    onVoiceClick={() => {
                        window.location.hash = 'voice_search';
                    }}
                    onFilterClick={() => {
                        window.location.hash = 'filters_sheet';
                    }}
                />
            </Sticky>

            {recent.length > 0 && (
                <CellGroup
                    appearance="transparent"
                    spacingTop={2}
                    spacingBottom={4}
                    footer={
                        <Button size={32} style="lightOverlay" label="Clear all" onClick={() => setRecent([])} />
                    }
                >
                    <BlockHeader header="Recent searches" arrowMode="none" />
                    {recent.map((item) => (
                        <Cell
                            key={item}
                            size="regular"
                            title={item}
                            iconSize={20}
                            leftSide={<DefaultIcon name="clock" size={20} />}
                            trailingView={
                                <Button
                                    size={32}
                                    style="tertiarySubtle"
                                    iconMode="onlyIcon"
                                    icon={
                                        <SymbolIcon
                                            name="close"
                                            size={16}
                                            color="currentColor"
                                            className="text-icon-base-tertiary"
                                        />
                                    }
                                    ariaLabel={`Remove ${item} from recent searches`}
                                    onClick={() => setRecent((list) => list.filter((entry) => entry !== item))}
                                />
                            }
                            actionType="shevron"
                            onAction={openResults}
                        />
                    ))}
                </CellGroup>
            )}

            <Section gap="Small" spacingTop={2} spacingBottom={6} sidePadding="None">
                <div className="px-3">
                    <BlockHeader header="Trending searches" arrowMode="none" />
                </div>
                <div className="flex flex-wrap gap-2 px-3">
                    <SimpleTile label="Squid Game" showIcon={false} onClick={openResults} />
                    <SimpleTile label="Spider-Man" showIcon={false} onClick={openResults} />
                    <SimpleTile label="Crime series" showIcon={false} onClick={openResults} />
                    <SimpleTile label="Oscar winners" showIcon={false} onClick={openResults} />
                    <SimpleTile label="Wednesday" showIcon={false} onClick={openResults} />
                    <SimpleTile label="Anime" showIcon={false} onClick={openResults} />
                    <SimpleTile label="The White Lotus" showIcon={false} onClick={openResults} />
                    <SimpleTile label="Family movies" showIcon={false} onClick={openResults} />
                </div>
            </Section>

            <PosterShelf
                variant="top10"
                header="Most searched this week"
                spacingBottom={6}
                posters={[
                    {
                        alt: 'Project Hail Mary',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                    },
                    {
                        alt: 'Fallout',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c9b1c0f6167e42fea51c37e119ea2d94/content',
                    },
                    {
                        alt: 'The Super Mario Galaxy Movie',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
                    },
                    {
                        alt: 'Squid Game',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content',
                    },
                    {
                        alt: 'Wednesday',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content',
                    },
                    {
                        alt: 'The Penguin',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content',
                    },
                    {
                        alt: 'The White Lotus',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_af82ae4a5abd47f4a81d010182a6d66b/content',
                    },
                    {
                        alt: 'Severance',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content',
                    },
                    {
                        alt: 'Oppenheimer',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
                    },
                    {
                        alt: 'The Bear',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c93a83a506fa4ea69b8efacc0bf5dffb/content',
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
                        { icon: 'audio', label: 'Audio' },
                        { icon: 'favorite', label: 'My Stuff' },
                        { icon: 'signin', label: 'Profile' },
                    ]}
                />
            </Sticky>
        </>
    );
}

export { SearchStartScreen };
