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
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateSearchBar } from './components/CandidateSearchBar';

/**
 * ## Page: Search start
 *
 * The start of a search: an empty field with voice and filters, recent queries, trending searches
 * and the top 10 titles of the week.
 */
function SearchStartScreen() {
    const [query, setQuery] = useState('');
    const [hasRecent, setHasRecent] = useState(true);

    const openResults = () => {
        window.location.hash = 'live_results';
    };

    const submitQuery = (value: string) => {
        if (value.trim() === '') return;
        window.location.hash = 'live_results';
    };

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar surface="opaque" />
                <CandidateSearchBar
                    value={query}
                    onChange={setQuery}
                    onClear={() => setQuery('')}
                    onSearch={submitQuery}
                    onVoiceClick={() => {
                        window.location.hash = 'voice_search';
                    }}
                    onFilterClick={() => {
                        window.location.hash = 'filters';
                    }}
                    placeholder="Movies, series, people"
                    filtersActive
                />
            </Sticky>

            {hasRecent && (
                <CellGroup
                    appearance="transparent"
                    spacingTop={2}
                    spacingBottom={3}
                    footerInset="text"
                    footer={
                        <Button
                            label="Clear history"
                            size={32}
                            style="secondaryOverlay"
                            iconMode="noIcon"
                            onClick={() => setHasRecent(false)}
                        />
                    }
                >
                    <BlockHeader header="Recent" composition="plain" arrowMode="none" className="pl-1" />
                    <Cell
                        title="The Godfather"
                        size="regular"
                        iconSize={20}
                        leftSide={<DefaultIcon name="clock" size={20} />}
                        actionType="shevron"
                        onAction={openResults}
                    />
                    <Cell
                        title="Matt Damon"
                        size="regular"
                        iconSize={20}
                        leftSide={<DefaultIcon name="clock" size={20} />}
                        actionType="shevron"
                        onAction={openResults}
                    />
                    <Cell
                        title="Sci-fi series"
                        size="regular"
                        iconSize={20}
                        leftSide={<DefaultIcon name="clock" size={20} />}
                        actionType="shevron"
                        onAction={openResults}
                    />
                    <Cell
                        title="Mafia classics"
                        size="regular"
                        iconSize={20}
                        leftSide={<DefaultIcon name="clock" size={20} />}
                        actionType="shevron"
                        onAction={openResults}
                    />
                </CellGroup>
            )}

            <Section spacingTop={2} spacingBottom={6} gap="Small">
                <BlockHeader header="Trending searches" composition="plain" arrowMode="none" />
                <div className="flex flex-wrap gap-2">
                    <SimpleTile label="Project Hail Mary" showIcon={false} status="idle" onClick={openResults} />
                    <SimpleTile label="Squid Game" showIcon={false} status="idle" onClick={openResults} />
                    <SimpleTile label="Super Mario" showIcon={false} status="idle" onClick={openResults} />
                    <SimpleTile label="The Last of Us" showIcon={false} status="idle" onClick={openResults} />
                    <SimpleTile label="New thrillers" showIcon={false} status="idle" onClick={openResults} />
                    <SimpleTile label="Christopher Nolan" showIcon={false} status="idle" onClick={openResults} />
                    <SimpleTile label="Anime" showIcon={false} status="idle" onClick={openResults} />
                    <SimpleTile label="Korean dramas" showIcon={false} status="idle" onClick={openResults} />
                </div>
            </Section>

            <PosterShelf
                variant="top10"
                header="Top 10 searches this week"
                spacingTop={2}
                spacingBottom={6}
                posters={[
                    {
                        alt: 'Project Hail Mary',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                    },
                    {
                        alt: 'The Super Mario Galaxy Movie',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
                    },
                    {
                        alt: 'The Penguin',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content',
                    },
                    {
                        alt: 'Squid Game',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content',
                    },
                    {
                        alt: 'The Last of Us',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content',
                    },
                    {
                        alt: 'Severance',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content',
                    },
                    {
                        alt: 'The Shawshank Redemption',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_5574519641b9469db1f8ac480ebac934/content',
                    },
                    {
                        alt: 'The Bear',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c93a83a506fa4ea69b8efacc0bf5dffb/content',
                    },
                    {
                        alt: 'The White Lotus',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_af82ae4a5abd47f4a81d010182a6d66b/content',
                    },
                    {
                        alt: 'Inception',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b3eea434635a427d8e3de922424016ae/content',
                    },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={1} animateOnScroll={false} parentBottomPadding={0} />
            </Sticky>
        </>
    );
}

export { SearchStartScreen };
