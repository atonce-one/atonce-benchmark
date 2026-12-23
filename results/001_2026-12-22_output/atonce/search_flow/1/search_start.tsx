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

const initialRecent = ['Interstellar', 'Matt Damon', 'Crime series', 'Dune: Part Two', 'Christmas comedies'];

const trending = [
    'The Matrix',
    'Squid Game',
    'Oscar winners',
    'Tom Cruise',
    'Anime',
    'New series',
    'Fallout',
    'Superheroes',
];

const openResults = () => {
    window.location.hash = 'search_results';
};

const openVoice = () => {
    window.location.hash = 'voice_search';
};

/**
 * ## Page: Search start
 *
 * The first screen of search: an empty field with voice input, recent queries, trending searches and the weekly top 10.
 */
function SearchStartScreen() {
    const [query, setQuery] = useState('');
    const [recent, setRecent] = useState(initialRecent);

    const submitQuery = (value: string) => {
        if (value.trim()) {
            openResults();
        }
    };

    const removeRecent = (item: string) => {
        setRecent((current) => current.filter((entry) => entry !== item));
    };

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar layout="compact" />
                <CandidateSearchBar
                    value={query}
                    onChange={setQuery}
                    onSearch={submitQuery}
                    onVoiceClick={openVoice}
                    placeholder="Movies, series, people"
                />
            </Sticky>

            {recent.length > 0 && (
                <Section spacingTop={2} spacingBottom={1}>
                    <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0 flex-1">
                            <BlockHeader header="Recent" size="section" arrowMode="none" />
                        </div>
                        <Button
                            style="tertiarySubtle"
                            size={32}
                            paddingX="empty"
                            label="Clear all"
                            onClick={() => setRecent([])}
                        />
                    </div>
                </Section>
            )}

            {recent.length > 0 && (
                <CellGroup appearance="transparent" spacingBottom={5}>
                    {recent.map((item) => (
                        <Cell
                            key={item}
                            size="regular"
                            title={item}
                            iconSize={20}
                            leftSide={<DefaultIcon name="clock" size={20} />}
                            actionType="shevron"
                            onAction={openResults}
                            trailingView={
                                <Button
                                    style="tertiarySubtle"
                                    size={32}
                                    iconMode="onlyIcon"
                                    icon={
                                        <SymbolIcon
                                            name="close"
                                            size={16}
                                            color="currentColor"
                                            className="text-icon-base-tertiary"
                                        />
                                    }
                                    ariaLabel={`Remove ${item} from recent`}
                                    onClick={() => removeRecent(item)}
                                />
                            }
                        />
                    ))}
                </CellGroup>
            )}

            <Section gap="Small" spacingTop={2} spacingBottom={8}>
                <BlockHeader header="Trending searches" size="section" arrowMode="none" />
                <div className="flex flex-wrap gap-2">
                    {trending.map((item) => (
                        <SimpleTile
                            key={item}
                            variant="feed"
                            label={item}
                            showIcon={false}
                            status="idle"
                            onClick={openResults}
                        />
                    ))}
                </div>
            </Section>

            {/* The shelf's own top gap (16px) separates this heading from the posters. */}
            <Section spacingBottom={0}>
                <BlockHeader header="Most searched this week" size="section" arrowMode="none" />
            </Section>

            <PosterShelf
                variant="top10"
                header=""
                spacingBottom={8}
                posters={[
                    {
                        title: 'Project Hail Mary',
                        alt: 'Project Hail Mary, 12+',
                        ageValue: '12+',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                    },
                    {
                        title: 'The Super Mario Galaxy Movie',
                        alt: 'The Super Mario Galaxy Movie, 6+',
                        ageValue: '6+',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
                    },
                    {
                        title: 'Dune: Part Two',
                        alt: 'Dune: Part Two, 12+',
                        ageValue: '12+',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content',
                    },
                    {
                        title: 'Fallout',
                        alt: 'Fallout, 18+',
                        ageValue: '18+',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c9b1c0f6167e42fea51c37e119ea2d94/content',
                    },
                    {
                        title: 'The Penguin',
                        alt: 'The Penguin, 18+',
                        ageValue: '18+',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content',
                    },
                    {
                        title: 'Severance',
                        alt: 'Severance, 16+',
                        ageValue: '16+',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content',
                    },
                    {
                        title: 'Squid Game',
                        alt: 'Squid Game, 18+',
                        ageValue: '18+',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content',
                    },
                    {
                        title: 'Interstellar',
                        alt: 'Interstellar, 12+',
                        ageValue: '12+',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
                    },
                    {
                        title: 'Oppenheimer',
                        alt: 'Oppenheimer, 18+',
                        ageValue: '18+',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
                    },
                    {
                        title: 'The Wild Robot',
                        alt: 'The Wild Robot, 6+',
                        ageValue: '6+',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d6395cbc7e9c4bd79ee612d85a4b06b7/content',
                    },
                ]}
            />

            <Sticky side="bottom">
                {/* TabBarApp ignores its items prop and always draws Russian tabs, so the tabs are composed here. */}
                <Section background="Primary" sidePadding="None" spacingTop={2} spacingBottom={0} gap="None">
                    <nav aria-label="Main navigation" className="flex px-2">
                        <button type="button" className="flex flex-1 flex-col items-center gap-1 text-text-base-secondary">
                            <DefaultIcon name="home" size={20} color="currentColor" />
                            <span className="text-nano font-medium">Home</span>
                        </button>
                        <button
                            type="button"
                            aria-current="page"
                            className="flex flex-1 flex-col items-center gap-1 text-text-base-primary"
                        >
                            <DefaultIcon name="search" size={20} color="currentColor" />
                            <span className="text-nano font-medium">Search</span>
                        </button>
                        <button type="button" className="flex flex-1 flex-col items-center gap-1 text-text-base-secondary">
                            <DefaultIcon name="tv_channels" size={20} color="currentColor" />
                            <span className="text-nano font-medium">TV</span>
                        </button>
                        <button type="button" className="flex flex-1 flex-col items-center gap-1 text-text-base-secondary">
                            <DefaultIcon name="favorite" size={20} color="currentColor" />
                            <span className="text-nano font-medium">My ivi</span>
                        </button>
                        <button type="button" className="flex flex-1 flex-col items-center gap-1 text-text-base-secondary">
                            <DefaultIcon name="avatar" size={20} color="currentColor" />
                            <span className="text-nano font-medium">Profile</span>
                        </button>
                    </nav>
                </Section>
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export { SearchStartScreen };
