import { useMemo, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CastAndCrew } from '@ds/components/CastAndCrew';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Section } from '@ds/components/Section';
import { SlimPosterBlock } from '@ds/components/SlimPosterBlock';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateSearchBar } from './components/CandidateSearchBar';

type TitleItem = { name: string; meta: string; poster: string; actors: string[] };
type PersonItem = { name: string; surname: string; photo: string };
type CollectionItem = { name: string; count: string; cover: string };

const GROUPS = ['All', 'Titles', 'People', 'Collections'];

const TITLES: TitleItem[] = [
    {
        name: 'The Godfather',
        meta: '1972 · Crime',
        poster: '/api/v0/assets/by-global-id/gid_asset_911a9bf932084f38b0976a46dc4f0581/content',
        actors: [],
    },
    {
        name: 'Goodfellas',
        meta: '1990 · Crime',
        poster: '/api/v0/assets/by-global-id/gid_asset_1cd79d36b0754423abdecd03bba2ad58/content',
        actors: [],
    },
    {
        name: 'The Good, the Bad and the Ugly',
        meta: '1966 · Western',
        poster: '/api/v0/assets/by-global-id/gid_asset_e63f77a266ac4b1fa097ab66e543a0dc/content',
        actors: [],
    },
    {
        name: 'City of God',
        meta: '2002 · Crime',
        poster: '/api/v0/assets/by-global-id/gid_asset_bb35d04608cb4c37a4420a510e952615/content',
        actors: [],
    },
    {
        name: 'Project Hail Mary',
        meta: '2026 · Ryan Gosling',
        poster: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
        actors: ['Ryan Gosling'],
    },
    {
        name: 'Fallout',
        meta: '2024 · Walton Goggins',
        poster: '/api/v0/assets/by-global-id/gid_asset_c9b1c0f6167e42fea51c37e119ea2d94/content',
        actors: ['Walton Goggins'],
    },
    {
        name: 'Se7en',
        meta: '1995 · Crime',
        poster: '/api/v0/assets/by-global-id/gid_asset_055faf979378422d9239aa0f9d4ce343/content',
        actors: ['Brad Pitt', 'Morgan Freeman'],
    },
    {
        name: 'Pulp Fiction',
        meta: '1994 · Crime',
        poster: '/api/v0/assets/by-global-id/gid_asset_be5960964b4945a197d88d8189d98b81/content',
        actors: [],
    },
    {
        name: 'The Dark Knight',
        meta: '2008 · Crime',
        poster: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content',
        actors: ['Morgan Freeman'],
    },
    {
        name: 'Inception',
        meta: '2010 · Sci-Fi',
        poster: '/api/v0/assets/by-global-id/gid_asset_b3eea434635a427d8e3de922424016ae/content',
        actors: [],
    },
    {
        name: 'The Matrix',
        meta: '1999 · Sci-Fi',
        poster: '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content',
        actors: [],
    },
];

const PEOPLE: PersonItem[] = [
    {
        name: 'Ryan',
        surname: 'Gosling',
        photo: '/api/v0/assets/by-global-id/gid_asset_c51bf781bf2d42fc98abc9023115bddc/content',
    },
    {
        name: 'Walton',
        surname: 'Goggins',
        photo: '/api/v0/assets/by-global-id/gid_asset_8b0706a911d24fe4a582375f1b6de736/content',
    },
    {
        name: 'Gore',
        surname: 'Abrams',
        photo: '/api/v0/assets/by-global-id/gid_asset_a2a7a2386cba4ea1ae998e8e4a00fea9/content',
    },
    {
        name: 'Brad',
        surname: 'Pitt',
        photo: '/api/v0/assets/by-global-id/gid_asset_b91948ed072743e08c211c710f6ccb55/content',
    },
    {
        name: 'Morgan',
        surname: 'Freeman',
        photo: '/api/v0/assets/by-global-id/gid_asset_2a3ae5007c1b4b57aaec00b1b5ba03f2/content',
    },
    {
        name: 'Tom',
        surname: 'Hanks',
        photo: '/api/v0/assets/by-global-id/gid_asset_66b242e7efb64f04ab9089c900ea54ea/content',
    },
];

const COLLECTIONS: CollectionItem[] = [
    {
        name: 'Golden Age of Hollywood',
        count: '24\u00a0titles',
        cover: '/api/v0/assets/by-global-id/gid_asset_07428f912e1e4116a6c04448cf795e63/content',
    },
    {
        name: 'Goosebumps All Night',
        count: '18\u00a0titles',
        cover: '/api/v0/assets/by-global-id/gid_asset_d10c175f73114dc6a8a843d2a7728761/content',
    },
    {
        name: 'Going to Space',
        count: '16\u00a0titles',
        cover: '/api/v0/assets/by-global-id/gid_asset_2b2844bc8a8342748bcee32767afedd4/content',
    },
    {
        name: 'Good Stories for the Family',
        count: '32\u00a0titles',
        cover: '/api/v0/assets/by-global-id/gid_asset_a4391b82aa764f6aaa659fe574cfd1e0/content',
    },
];

/** One word: some word of the name starts with it. Several words: the whole name contains them. */
const matches = (name: string, needle: string) => {
    const text = name.toLowerCase();
    if (/\s/.test(needle)) return text.includes(needle);
    return text.split(/[^\p{L}\p{N}]+/u).some((word) => word.startsWith(needle)) || text.split(/\s+/).some((word) => word.startsWith(needle));
};

/**
 * ## Page: Live results
 *
 * Search results that follow the query on every keystroke, grouped into titles, people and collections.
 */
function LiveResultsScreen() {
    const [query, setQuery] = useState('go');
    const [group, setGroup] = useState(0);

    const typed = query.trim();

    const found = useMemo(() => {
        const needle = typed.toLowerCase().replace(/\s+/g, ' ');
        if (!needle) return { titles: [], people: [], collections: [] };
        return {
            titles: TITLES.filter((item) => [item.name, ...item.actors].some((name) => matches(name, needle))),
            people: PEOPLE.filter((item) => matches(`${item.name} ${item.surname}`, needle)),
            collections: COLLECTIONS.filter((item) => matches(item.name, needle)),
        };
    }, [typed]);

    const showTitles = (group === 0 || group === 1) && found.titles.length > 0;
    const showPeople = (group === 0 || group === 2) && found.people.length > 0;
    const showCollections = (group === 0 || group === 3) && found.collections.length > 0;
    const showMessage = !showTitles && !showPeople && !showCollections;

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar layout="compact" />
                <CandidateSearchBar
                    showBackButton
                    value={query}
                    onChange={setQuery}
                    placeholder="Movies, series, people"
                    activeFilters={4}
                    onBackClick={() => {
                        window.location.hash = 'search_start';
                    }}
                    onVoiceClick={() => {
                        window.location.hash = 'voice_search';
                    }}
                    onFilterClick={() => {
                        window.location.hash = 'filters_sheet';
                    }}
                />
            </Sticky>

            <CategoryTabs
                spacingTop={2}
                spacingBottom={6}
                items={GROUPS.map((label, index) => ({
                    label,
                    status: index === group ? ('selected' as const) : ('idle' as const),
                    showIcon: false,
                }))}
                onItemClick={setGroup}
            />

            {showTitles && (
                <Section gap="Small" spacingBottom={0} sidePadding="None">
                    <div className="px-4">
                        <BlockHeader header="Titles" arrowMode="none" />
                    </div>
                    <div className="flex gap-2 overflow-x-auto px-4">
                        {found.titles.map((item) => (
                            <SlimPosterBlock
                                key={item.name}
                                type="poster"
                                posterImage={item.poster}
                                title={item.name}
                                subtitle={item.meta}
                                className="flex-none"
                                loading="eager"
                            />
                        ))}
                    </div>
                </Section>
            )}

            {showPeople && (
                <CastAndCrew
                    header="People"
                    people={found.people.map((item) => ({
                        name: item.name,
                        surname: item.surname,
                        quantity: 'Actor',
                        photoUrl: item.photo,
                    }))}
                />
            )}

            {showCollections && (
                <Section gap="Small" spacingBottom={6} sidePadding="None">
                    <div className="px-4">
                        <BlockHeader header="Collections" arrowMode="none" />
                    </div>
                    <div className="flex gap-2 overflow-x-auto px-4">
                        {found.collections.map((item) => (
                            <div key={item.name} className="flex w-52 flex-none">
                                <SlimPosterBlock
                                    type="collection"
                                    posterImage={item.cover}
                                    title={item.name}
                                    subtitle={item.count}
                                    loading="eager"
                                />
                            </div>
                        ))}
                    </div>
                </Section>
            )}

            {/* Lets the last group scroll clear of the tab bar and its fade. */}
            {!showMessage && <Section spacingTop={12} spacingBottom={12} gap="None" />}

            {showMessage && (
                <Section gap="None" spacingBottom={6} className="overflow-hidden [overflow-wrap:anywhere]">
                    <BlockHeader
                        header={typed ? `Nothing found for “${typed}”` : 'What do you want to watch?'}
                        composition="subheader"
                        subheader={
                            typed ? 'Check the spelling or change the filters' : 'Type a title, a name or a collection'
                        }
                        arrowMode="none"
                    />
                </Section>
            )}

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

export { LiveResultsScreen };
