import { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { CastAndCrew } from '@ds/components/CastAndCrew';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Section } from '@ds/components/Section';
import { SlimPosterBlock } from '@ds/components/SlimPosterBlock';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateSearchBar } from './components/CandidateSearchBar';

type TitleResult = {
    title: string;
    meta: string;
    duration: string;
    age: '0+' | '6+' | '12+' | '16+' | '18+';
    status: 'default' | 'subscription';
    access: string;
    poster: string;
};

type PersonResult = {
    name: string;
    surname: string;
    quantity: string;
    photoUrl: string;
};

type CollectionResult = {
    name: string;
    size: string;
    posters: string[];
};

const TITLES: TitleResult[] = [
    {
        title: 'The Matrix',
        meta: '1999 · Sci-Fi · USA',
        duration: '2\u00a0h 16\u00a0min',
        age: '16+',
        status: 'subscription',
        access: 'Subscription',
        poster: '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content',
    },
    {
        title: 'Project Hail Mary',
        meta: '2026 · Sci-Fi · USA',
        duration: '2\u00a0h 36\u00a0min',
        age: '12+',
        status: 'default',
        access: 'Rent from 399\u00a0₽',
        poster: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
    },
    {
        title: 'The Super Mario Galaxy Movie',
        meta: '2026 · Family · USA',
        duration: '1\u00a0h 38\u00a0min',
        age: '6+',
        status: 'default',
        access: 'Rent from 399\u00a0₽',
        poster: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
    },
    {
        title: 'Spider-Man: Across the Spider-Verse',
        meta: '2023 · Action · USA',
        duration: '2\u00a0h 20\u00a0min',
        age: '12+',
        status: 'subscription',
        access: 'Subscription',
        poster: '/api/v0/assets/by-global-id/gid_asset_206c91afe07c4cd7b4ed239401988476/content',
    },
    {
        title: 'Masha and the Bear',
        meta: '2009 · Family · Russia',
        duration: '7\u00a0min',
        age: '0+',
        status: 'default',
        access: 'Free',
        poster: '/api/v0/assets/by-global-id/gid_asset_8f8f01c890dc4af88792f8ea991c6909/content',
    },
    {
        title: 'Chainsaw Man – The Movie: Reze Arc',
        meta: '2025 · Anime · Japan',
        duration: '1\u00a0h 40\u00a0min',
        age: '18+',
        status: 'subscription',
        access: 'Subscription',
        poster: '/api/v0/assets/by-global-id/gid_asset_23b8bfac1e9248478c3d69c946cb8f39/content',
    },
];

const PEOPLE: PersonResult[] = [
    {
        name: 'Matt',
        surname: 'Damon',
        quantity: 'The Martian',
        photoUrl: '/api/v0/assets/by-global-id/gid_asset_bb3152b9787745aca56b145d067b8751/content',
    },
    {
        name: 'Ryan',
        surname: 'Gosling',
        quantity: 'Project Hail Mary',
        photoUrl: '/api/v0/assets/by-global-id/gid_asset_c51bf781bf2d42fc98abc9023115bddc/content',
    },
    {
        name: 'Tom',
        surname: 'Holland',
        quantity: 'Spider-Man',
        photoUrl: '/api/v0/assets/by-global-id/gid_asset_731af89fd16d4d07a9602a4970d133b7/content',
    },
    {
        name: 'Morgan',
        surname: 'Freeman',
        quantity: 'Se7en',
        photoUrl: '/api/v0/assets/by-global-id/gid_asset_2a3ae5007c1b4b57aaec00b1b5ba03f2/content',
    },
    {
        name: 'Emma',
        surname: 'Thompson',
        quantity: 'Cruella',
        photoUrl: '/api/v0/assets/by-global-id/gid_asset_dadf54df92554c2487e1fbbf9aef5db6/content',
    },
];

const COLLECTIONS: CollectionResult[] = [
    {
        name: 'Mafia Classics',
        size: '12\u00a0titles',
        posters: [
            '/api/v0/assets/by-global-id/gid_asset_911a9bf932084f38b0976a46dc4f0581/content',
            '/api/v0/assets/by-global-id/gid_asset_1cd79d36b0754423abdecd03bba2ad58/content',
            '/api/v0/assets/by-global-id/gid_asset_9a3f7e7c8a64425082715b9e854e05f0/content',
        ],
    },
    {
        name: 'Magical Worlds',
        size: '24\u00a0titles',
        posters: [
            '/api/v0/assets/by-global-id/gid_asset_0bb664fa7b8f4c56899bcbfb84ee9314/content',
            '/api/v0/assets/by-global-id/gid_asset_463b552d87e548c982c484c870022faa/content',
            '/api/v0/assets/by-global-id/gid_asset_680b47003b9b46c1a373a9f6dcd831fe/content',
        ],
    },
    {
        name: 'Marathon for the Weekend',
        size: '18\u00a0titles',
        posters: [
            '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content',
            '/api/v0/assets/by-global-id/gid_asset_c93a83a506fa4ea69b8efacc0bf5dffb/content',
            '/api/v0/assets/by-global-id/gid_asset_af82ae4a5abd47f4a81d010182a6d66b/content',
        ],
    },
    {
        name: 'Masterpieces of World Cinema',
        size: '30\u00a0titles',
        posters: [
            '/api/v0/assets/by-global-id/gid_asset_eac0345c6f2548f59f7c3b22734029ec/content',
            '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content',
            '/api/v0/assets/by-global-id/gid_asset_748c6a6a9352488b80cde44ac0bcef2f/content',
        ],
    },
];

const CHIPS = ['All', 'Titles', 'People', 'Collections'];
const ALL_CHIP = 0;
const TITLES_CHIP = 1;
const PEOPLE_CHIP = 2;
const COLLECTIONS_CHIP = 3;

/**
 * ## Page: Search results
 *
 * Live results for a partly typed query: a field, category chips, then titles, people and collections.
 */
function SearchResultsScreen() {
    const [query, setQuery] = useState('ma');
    const [activeChip, setActiveChip] = useState(ALL_CHIP);

    const needle = query.trim().toLowerCase();
    const matches = (...fields: string[]) => fields.some((field) => field.toLowerCase().includes(needle));
    const allows = (chip: number) => activeChip === ALL_CHIP || activeChip === chip;

    const titles = allows(TITLES_CHIP) ? TITLES.filter((item) => matches(item.title)) : [];
    const people = allows(PEOPLE_CHIP)
        ? PEOPLE.filter((item) => matches(`${item.name} ${item.surname}`, item.quantity))
        : [];
    const collections = allows(COLLECTIONS_CHIP) ? COLLECTIONS.filter((item) => matches(item.name)) : [];
    const nothingFound = titles.length === 0 && people.length === 0 && collections.length === 0;

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar layout="compact" />
                <CandidateSearchBar
                    value={query}
                    onChange={setQuery}
                    onSearch={setQuery}
                    placeholder="Movies, series, people"
                    showBackButton
                    showFilterButton
                    onBackClick={() => {
                        window.location.hash = 'search_start';
                    }}
                    onFilterClick={() => {
                        window.location.hash = 'search_filters';
                    }}
                    onVoiceClick={() => {
                        window.location.hash = 'voice_search';
                    }}
                />
            </Sticky>

            <CategoryTabs
                variant="feed"
                spacingTop={2}
                spacingBottom={6}
                onItemClick={setActiveChip}
                items={CHIPS.map((label, index) => ({
                    label,
                    status: index === activeChip ? 'selected' : 'idle',
                    showIcon: false,
                }))}
            />

            {titles.length > 0 && (
                <Section gap="Small" spacingBottom={6}>
                    <BlockHeader header="Titles" size="section" arrowMode="none" />
                    <div className="flex flex-col gap-4">
                        {titles.map((item) => (
                            <BroadPosterBlock
                                key={item.title}
                                posterImage={item.poster}
                                title={item.title}
                                subtitle={item.meta}
                                duration={item.duration}
                                status={item.status}
                                statusText={item.access}
                                showAgeBadge
                                age={item.age}
                                showDownload={false}
                            />
                        ))}
                    </div>
                </Section>
            )}

            {/* CastAndCrew keeps its own top padding with an empty header; the negative margin takes it back. */}
            {people.length > 0 && (
                <Section spacingBottom={0} className="-mb-6">
                    <BlockHeader header="People" size="section" arrowMode="none" />
                </Section>
            )}
            {people.length > 0 && <CastAndCrew header="" people={people} />}

            {collections.length > 0 && (
                <Section gap="Small" spacingBottom={6} sidePadding="None">
                    <div className="px-4">
                        <BlockHeader header="Collections" size="section" arrowMode="none" />
                    </div>
                    <div className="flex gap-2 overflow-x-auto px-4">
                        {collections.map((item) => (
                            <SlimPosterBlock
                                key={item.name}
                                className="shrink-0"
                                type="plate"
                                title={item.name}
                                subtitle={item.size}
                                plateContent="posters"
                                plateImages={item.posters}
                            />
                        ))}
                    </div>
                </Section>
            )}

            {nothingFound && (
                <Section>
                    <p role="status" className="break-words text-body font-regular text-text-base-secondary">
                        {`Nothing found for “${query.trim()}”. Try another title or name.`}
                    </p>
                </Section>
            )}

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
                            onClick={() => {
                                window.location.hash = 'search_start';
                            }}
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

export { SearchResultsScreen };
