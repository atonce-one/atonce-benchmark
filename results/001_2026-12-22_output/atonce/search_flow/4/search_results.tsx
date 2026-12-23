import { useMemo, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { CastAndCrew } from '@ds/components/CastAndCrew';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Section } from '@ds/components/Section';
import { SlimPosterBlock } from '@ds/components/SlimPosterBlock';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateSearchBar } from './components/CandidateSearchBar';

type Group = 'all' | 'titles' | 'people' | 'collections';

type Title = {
    name: string;
    /** Rating, year, country and first genre. */
    meta: string;
    duration: string;
    age: '12+' | '16+' | '18+';
    access: string;
    status: 'default' | 'subscription';
    cast: string[];
    poster: string;
};

type Actor = { name: string; surname: string; photo: string };

type Film = { name: string; poster: string };

type Collection = { name: string; size: string; films: Film[] };

const POSTERS = {
    forrestGump: '/api/v0/assets/by-global-id/gid_asset_4665efa29f68472999d36829c81e606b/content',
    greenMile: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content',
    inception: '/api/v0/assets/by-global-id/gid_asset_b3eea434635a427d8e3de922424016ae/content',
    oppenheimer: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
    interstellar: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
    darkKnight: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content',
    matrix: '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content',
    twoTowers: '/api/v0/assets/by-global-id/gid_asset_463b552d87e548c982c484c870022faa/content',
    shawshank: '/api/v0/assets/by-global-id/gid_asset_5574519641b9469db1f8ac480ebac934/content',
    leon: '/api/v0/assets/by-global-id/gid_asset_76a5ee6cfe50402fa0231a327022bcce/content',
    godfather: '/api/v0/assets/by-global-id/gid_asset_911a9bf932084f38b0976a46dc4f0581/content',
};

const TITLES: Title[] = [
    {
        name: 'Forrest Gump',
        meta: '8.9 · 1994 · USA · Drama',
        duration: '2\u00a0h 22\u00a0min',
        age: '16+',
        access: 'By subscription',
        status: 'subscription',
        cast: ['Tom Hanks'],
        poster: POSTERS.forrestGump,
    },
    {
        name: 'The Green Mile',
        meta: '9.1 · 1999 · USA · Drama',
        duration: '3\u00a0h 9\u00a0min',
        age: '16+',
        access: 'Free',
        status: 'default',
        cast: ['Tom Hanks'],
        poster: POSTERS.greenMile,
    },
    {
        name: 'Inception',
        meta: '8.7 · 2010 · USA · Science fiction',
        duration: '2\u00a0h 28\u00a0min',
        age: '12+',
        access: 'Rent for 199\u00a0₽',
        status: 'default',
        cast: ['Tom Hardy'],
        poster: POSTERS.inception,
    },
    {
        name: 'Oppenheimer',
        meta: '8.2 · 2023 · USA · Biography',
        duration: '3\u00a0h',
        age: '18+',
        access: 'By subscription',
        status: 'subscription',
        cast: ['Tom Conti', 'Matt Damon'],
        poster: POSTERS.oppenheimer,
    },
    {
        name: 'Interstellar',
        meta: '8.6 · 2014 · USA · Science fiction',
        duration: '2\u00a0h 49\u00a0min',
        age: '12+',
        access: 'By subscription',
        status: 'subscription',
        cast: ['Matt Damon'],
        poster: POSTERS.interstellar,
    },
    {
        name: 'The Dark Knight',
        meta: '8.5 · 2008 · USA · Action',
        duration: '2\u00a0h 32\u00a0min',
        age: '16+',
        access: 'Rent for 199\u00a0₽',
        status: 'default',
        cast: ['Morgan Freeman'],
        poster: POSTERS.darkKnight,
    },
    {
        name: 'The Matrix',
        meta: '8.5 · 1999 · USA · Science fiction',
        duration: '2\u00a0h 16\u00a0min',
        age: '16+',
        access: 'By subscription',
        status: 'subscription',
        cast: ['Keanu Reeves'],
        poster: POSTERS.matrix,
    },
    {
        name: 'The Lord of the Rings: The Two Towers',
        meta: '8.6 · 2002 · USA · Fantasy',
        duration: '2\u00a0h 59\u00a0min',
        age: '12+',
        access: 'Free',
        status: 'default',
        cast: ['Elijah Wood'],
        poster: POSTERS.twoTowers,
    },
];

const PEOPLE: Actor[] = [
    {
        name: 'Tom',
        surname: 'Hanks',
        photo: '/api/v0/assets/by-global-id/gid_asset_66b242e7efb64f04ab9089c900ea54ea/content',
    },
    {
        name: 'Tom',
        surname: 'Cruise',
        photo: '/api/v0/assets/by-global-id/gid_asset_28676e6d91e8489fac5884b9947d26dc/content',
    },
    {
        name: 'Tom',
        surname: 'Holland',
        photo: '/api/v0/assets/by-global-id/gid_asset_731af89fd16d4d07a9602a4970d133b7/content',
    },
    {
        name: 'Matt',
        surname: 'Damon',
        photo: '/api/v0/assets/by-global-id/gid_asset_bb3152b9787745aca56b145d067b8751/content',
    },
    {
        name: 'Morgan',
        surname: 'Freeman',
        photo: '/api/v0/assets/by-global-id/gid_asset_2a3ae5007c1b4b57aaec00b1b5ba03f2/content',
    },
    {
        name: 'Brad',
        surname: 'Pitt',
        photo: '/api/v0/assets/by-global-id/gid_asset_b91948ed072743e08c211c710f6ccb55/content',
    },
];

const COLLECTIONS: Collection[] = [
    {
        name: 'Every Tom in cinema',
        size: '18\u00a0titles',
        films: [
            { name: 'Forrest Gump', poster: POSTERS.forrestGump },
            { name: 'Inception', poster: POSTERS.inception },
            { name: 'The Green Mile', poster: POSTERS.greenMile },
        ],
    },
    {
        name: 'Nineties classics',
        size: '24\u00a0titles',
        films: [
            { name: 'Forrest Gump', poster: POSTERS.forrestGump },
            { name: 'The Shawshank Redemption', poster: POSTERS.shawshank },
            { name: 'Léon: The Professional', poster: POSTERS.leon },
        ],
    },
    {
        name: 'Best of Christopher Nolan',
        size: '11\u00a0titles',
        films: [
            { name: 'Inception', poster: POSTERS.inception },
            { name: 'Interstellar', poster: POSTERS.interstellar },
            { name: 'The Dark Knight', poster: POSTERS.darkKnight },
        ],
    },
    {
        name: 'Oscar winners',
        size: '32\u00a0titles',
        films: [
            { name: 'Oppenheimer', poster: POSTERS.oppenheimer },
            { name: 'Forrest Gump', poster: POSTERS.forrestGump },
            { name: 'The Godfather', poster: POSTERS.godfather },
        ],
    },
];

/** Lower case, no accents, punctuation and repeated spaces read as one space. */
const normalize = (text: string) =>
    text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[\s\-–—:.,!?'’"“”()]+/g, ' ')
        .trim();

/** The query matches from the start of a word and may run into the next one. */
const matches = (text: string, query: string) => {
    const needle = normalize(query);
    return needle !== '' && ` ${normalize(text)}`.includes(` ${needle}`);
};

const titleMatches = (title: Title, query: string) =>
    matches(title.name, query) || title.cast.some((person) => matches(person, query));

const findResults = (query: string) => {
    const titles = TITLES.filter((title) => titleMatches(title, query));
    const people = PEOPLE.filter((person) => matches(`${person.name} ${person.surname}`, query));
    const collections = COLLECTIONS.filter(
        (collection) =>
            matches(collection.name, query) ||
            collection.films.some(
                (film) => matches(film.name, query) || titles.some((title) => title.name === film.name),
            ),
    );
    const counts: Record<Group, number> = {
        all: titles.length + people.length + collections.length,
        titles: titles.length,
        people: people.length,
        collections: collections.length,
    };
    return { titles, people, collections, counts };
};

const GROUPS: Group[] = ['all', 'titles', 'people', 'collections'];

const GROUP_NAMES: Record<Group, string> = {
    all: 'All',
    titles: 'Titles',
    people: 'People',
    collections: 'Collections',
};

/**
 * ## Page: Search results
 *
 * Live results for the typed query: titles, people and collections, with a counted chip for each group.
 */
function SearchResultsScreen() {
    const [query, setQuery] = useState('tom');
    const [group, setGroup] = useState<Group>('all');

    const { titles, people, collections, counts } = useMemo(() => findResults(query), [query]);

    const isEmpty = query.trim() === '';
    const shows = (name: Group) => counts[name] > 0 && (group === 'all' || group === name);

    const handleQueryChange = (next: string) => {
        const nextCounts = findResults(next).counts;
        setQuery(next);
        if (next.trim() === '' || (nextCounts[group] === 0 && nextCounts.all > 0)) {
            setGroup('all');
        }
    };

    let message = '';
    if (isEmpty) {
        message = 'Start typing a title, a name or a collection.';
    } else if (counts.all === 0) {
        message = `Nothing found for “${query.trim()}”. Check the spelling or change the filters.`;
    } else if (counts[group] === 0) {
        message = `No ${GROUP_NAMES[group].toLowerCase()} found for “${query.trim()}”.`;
    }

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar layout="compact" surface="opaque" />
            </Sticky>

            <CandidateSearchBar
                value={query}
                onChange={handleQueryChange}
                filterCount={3}
                placeholder="Movies, series and people"
                ariaLabel="Search"
                backAriaLabel="Back"
                clearAriaLabel="Clear query"
                voiceAriaLabel="Search by voice"
                filtersAriaLabel="Filters"
                onBackClick={() => {
                    window.location.hash = 'search_start';
                }}
                onVoiceClick={() => {
                    window.location.hash = 'voice_search';
                }}
                onFiltersClick={() => {
                    window.location.hash = 'filters';
                }}
                spacingTop={2}
                spacingBottom={4}
            />

            {!isEmpty && (
                <CategoryTabs
                    spacingBottom={6}
                    onItemClick={(index) => setGroup(GROUPS[index] ?? 'all')}
                    items={GROUPS.map((name) => ({
                        label: `${GROUP_NAMES[name]} ${counts[name]}`,
                        status: name === group ? ('selected' as const) : ('idle' as const),
                        showIcon: false,
                    }))}
                />
            )}

            {message !== '' && (
                <Section spacingTop={2} spacingBottom={6}>
                    <p role="status" className="break-words text-body font-regular text-text-base-secondary">
                        {message}
                    </p>
                </Section>
            )}

            {shows('titles') && (
                <Section gap="Small" spacingBottom={6}>
                    <BlockHeader header="Titles" size="section" arrowMode="none" />
                    <div className="flex flex-col gap-4">
                        {titles.map((title) => {
                            const person = title.cast.find((name) => matches(name, query)) ?? title.cast[0];
                            return (
                                <BroadPosterBlock
                                    key={title.name}
                                    loading="eager"
                                    posterImage={title.poster}
                                    title={title.name}
                                    subtitle={title.meta}
                                    duration={`With ${person} · ${title.duration}`}
                                    showAgeBadge
                                    age={title.age}
                                    status={title.status}
                                    statusText={title.access}
                                    showDownload={false}
                                />
                            );
                        })}
                    </div>
                </Section>
            )}

            {shows('people') && (
                <CastAndCrew
                    header="People"
                    people={people.map((person) => ({
                        name: person.name,
                        surname: person.surname,
                        quantity: 'Actor',
                        photoUrl: person.photo,
                    }))}
                />
            )}

            {shows('collections') && (
                <Section gap="Small" sidePadding="None" spacingBottom={8}>
                    <div className="px-4">
                        <BlockHeader header="Collections" size="section" arrowMode="none" />
                    </div>
                    <div className="flex gap-2 overflow-x-auto px-4">
                        {collections.map((collection) => (
                            <SlimPosterBlock
                                key={collection.name}
                                type="plate"
                                plateContent="posters"
                                loading="eager"
                                title={collection.name}
                                subtitle={collection.size}
                                plateImages={collection.films.map((film) => film.poster)}
                                className="shrink-0"
                            />
                        ))}
                    </div>
                </Section>
            )}

            {/* Lets the last group scroll clear of the tab bar gradient. */}
            <Section spacingTop={12} spacingBottom={12} gap="None" />

            <Sticky side="bottom">
                <TabBarApp activeIndex={1} animateOnScroll={false} parentBottomPadding={0} />
            </Sticky>
        </>
    );
}

export { SearchResultsScreen };
