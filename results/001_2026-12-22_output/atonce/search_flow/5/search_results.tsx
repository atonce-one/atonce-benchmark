import { useEffect, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { PosterUprightBlock } from '@ds/components/PosterUprightBlock';
import { Section } from '@ds/components/Section';
import { SlimPosterBlock } from '@ds/components/SlimPosterBlock';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateSearchBar } from './components/CandidateSearchBar';

type Group = 'All' | 'Titles' | 'People' | 'Collections';

type TitleResult = {
    title: string;
    poster: string;
    meta: string;
    duration: string;
    age: '6+' | '12+' | '18+';
    access: string;
    status: 'default' | 'subscription';
};

type PersonResult = { name: string; surname: string; quantity: string; photoUrl: string };

type CollectionResult = { title: string; count: string; posters: string[] };

const INITIAL_QUERY = 'ma';

const GROUPS: Group[] = ['All', 'Titles', 'People', 'Collections'];

const SPIDER_VERSE_POSTER = '/api/v0/assets/by-global-id/gid_asset_206c91afe07c4cd7b4ed239401988476/content';

const TITLES: TitleResult[] = [
    {
        title: 'Project Hail Mary',
        poster: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
        meta: '2026, Sci-fi, USA',
        duration: '2 h 36 min',
        age: '12+',
        access: 'Rent for 399\u00a0₽',
        status: 'default',
    },
    {
        title: 'The Super Mario Galaxy Movie',
        poster: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
        meta: '2026, Family, USA',
        duration: '1 h 38 min',
        age: '6+',
        access: 'Rent for 399\u00a0₽',
        status: 'default',
    },
    {
        title: 'Spider-Man: Across the Spider-Verse',
        poster: SPIDER_VERSE_POSTER,
        meta: '2023, Action, USA',
        duration: '2 h 20 min',
        age: '12+',
        access: 'With subscription',
        status: 'subscription',
    },
    {
        title: 'Chainsaw Man – The Movie: Reze Arc',
        poster: '/api/v0/assets/by-global-id/gid_asset_23b8bfac1e9248478c3d69c946cb8f39/content',
        meta: '2025, Anime, Japan',
        duration: '1 h 40 min',
        age: '18+',
        access: 'With subscription',
        status: 'subscription',
    },
    {
        title: 'Cinema Paradiso',
        poster: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content',
        meta: '1988, Drama, Italy',
        duration: '2 h 4 min',
        age: '12+',
        access: 'Free',
        status: 'default',
    },
];

const PEOPLE: PersonResult[] = [
    {
        name: 'Matt',
        surname: 'Damon',
        quantity: 'Actor',
        photoUrl: '/api/v0/assets/by-global-id/gid_asset_9c9207e866884bc6bfb40fd316c34884/content',
    },
    {
        name: 'Matthew',
        surname: 'McConaughey',
        quantity: 'Actor',
        photoUrl: '/api/v0/assets/by-global-id/gid_asset_b5a8234bf1b54a93a97cbebb934a2050/content',
    },
    {
        name: 'Matthew',
        surname: 'Macfadyen',
        quantity: 'Actor',
        photoUrl: '/api/v0/assets/by-global-id/gid_asset_d509636368774e5d85bfbe7502aaec4d/content',
    },
    {
        name: 'Mark',
        surname: 'Ruffalo',
        quantity: 'Actor',
        photoUrl: '/api/v0/assets/by-global-id/gid_asset_7eeb01db3b16499995e3523e32c3593a/content',
    },
    {
        name: 'Rami',
        surname: 'Malek',
        quantity: 'Actor',
        photoUrl: '/api/v0/assets/by-global-id/gid_asset_c985f3d0bef34f51aa348e0ff71f14de/content',
    },
    {
        name: 'Kyle',
        surname: 'MacLachlan',
        quantity: 'Actor',
        photoUrl: '/api/v0/assets/by-global-id/gid_asset_f05b39a6bc0c40919522732d380b2cea/content',
    },
];

const COLLECTIONS: CollectionResult[] = [
    {
        title: 'Marvel Heroes',
        count: '24 titles',
        posters: [
            '/api/v0/assets/by-global-id/gid_asset_f7d0e990baa743138b2ed711e812d4de/content',
            '/api/v0/assets/by-global-id/gid_asset_c32637e936b542769f81514dae6f2549/content',
            SPIDER_VERSE_POSTER,
        ],
    },
    {
        title: 'Masters of Suspense',
        count: '18 titles',
        posters: [
            '/api/v0/assets/by-global-id/gid_asset_d10c175f73114dc6a8a843d2a7728761/content',
            '/api/v0/assets/by-global-id/gid_asset_748c6a6a9352488b80cde44ac0bcef2f/content',
            '/api/v0/assets/by-global-id/gid_asset_055faf979378422d9239aa0f9d4ce343/content',
        ],
    },
    {
        title: 'Magical Worlds',
        count: '32 titles',
        posters: [
            '/api/v0/assets/by-global-id/gid_asset_463b552d87e548c982c484c870022faa/content',
            '/api/v0/assets/by-global-id/gid_asset_b49b57d443bf4b1c8aa29ee49f563f30/content',
            '/api/v0/assets/by-global-id/gid_asset_0bb664fa7b8f4c56899bcbfb84ee9314/content',
        ],
    },
    {
        title: 'Mafia Stories',
        count: '21 titles',
        posters: [
            '/api/v0/assets/by-global-id/gid_asset_9a3f7e7c8a64425082715b9e854e05f0/content',
            '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content',
            '/api/v0/assets/by-global-id/gid_asset_bb35d04608cb4c37a4420a510e952615/content',
        ],
    },
];

/**
 * ## Page: Live search results
 *
 * Matches that update while the viewer types, grouped into titles, people and collections.
 * The query and the selected tab narrow the groups together; a group without matches is hidden.
 */
function SearchResultsScreen() {
    const [query, setQuery] = useState(INITIAL_QUERY);
    const [group, setGroup] = useState<Group>('All');

    // The viewer is still typing: keep the caret after the last letter on opening.
    useEffect(() => {
        const focusField = () => {
            const field = document.querySelector<HTMLInputElement>('form[role="search"] input');
            // Leave the focus alone when the viewer has already moved it.
            const active = document.activeElement;
            if (!field || (active && active !== document.body && active !== field)) return;
            field.focus({ preventScroll: true });
            field.setSelectionRange(field.value.length, field.value.length);
        };
        focusField();
        // Opening the screen can drop the focus once, so ask again when it has settled.
        const timer = window.setTimeout(focusField, 300);
        return () => window.clearTimeout(timer);
    }, []);

    const needle = query.toLowerCase();
    const matches = (name: string) => name.toLowerCase().includes(needle);
    const isShown = (name: Group) => group === 'All' || group === name;

    const titles = isShown('Titles') ? TITLES.filter((item) => matches(item.title)) : [];
    const people = isShown('People') ? PEOPLE.filter((item) => matches(`${item.name} ${item.surname}`)) : [];
    const collections = isShown('Collections') ? COLLECTIONS.filter((item) => matches(item.title)) : [];
    const nothingFound = titles.length + people.length + collections.length === 0;

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar layout="compact" surface="opaque" />
            </Sticky>

            <CandidateSearchBar
                value={query}
                onChange={setQuery}
                onClear={() => {
                    window.location.hash = 'search_start';
                }}
                onMicrophoneClick={() => {
                    window.location.hash = 'voice_search';
                }}
                onFiltersClick={() => {
                    window.location.hash = 'search_filters';
                }}
                showFilters
                autoFocus
                placeholder="Movies, series, people"
                ariaLabel="Search"
                clearAriaLabel="Clear search"
                microphoneAriaLabel="Search by voice"
                filtersAriaLabel="Filters"
            />

            <CategoryTabs
                spacingBottom={6}
                onItemClick={(index) => setGroup(GROUPS[index] ?? 'All')}
                items={GROUPS.map((label) => ({
                    label,
                    status: label === group ? ('selected' as const) : ('idle' as const),
                    showIcon: false,
                }))}
            />

            {titles.length > 0 && (
                <Section gap="Medium" spacingBottom={8}>
                    <BlockHeader header="Titles" size="section" arrowMode="none" />
                    {titles.map((item) => (
                        <BroadPosterBlock
                            key={item.title}
                            loading="eager"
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
                </Section>
            )}

            {people.length > 0 && (
                <Section gap="Medium" spacingBottom={8}>
                    <BlockHeader header="People" size="section" arrowMode="none" />
                    <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
                        <div className="flex gap-2 overflow-x-auto px-4">
                            {people.map((item) => (
                                <PosterUprightBlock
                                    key={`${item.name} ${item.surname}`}
                                    loading="eager"
                                    firstName={item.name}
                                    lastName={item.surname}
                                    role="Actor"
                                    photoUrl={item.photoUrl}
                                    className="flex-none"
                                />
                            ))}
                        </div>
                    </Section>
                </Section>
            )}

            {collections.length > 0 && (
                <Section gap="Medium" spacingBottom={8}>
                    <BlockHeader header="Collections" size="section" arrowMode="none" />
                    <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
                        <div className="flex gap-2 overflow-x-auto px-4">
                            {collections.map((item) => (
                                <SlimPosterBlock
                                    key={item.title}
                                    type="plate"
                                    plateContent="posters"
                                    plateImages={item.posters}
                                    title={item.title}
                                    subtitle={item.count}
                                    className="flex-none"
                                />
                            ))}
                        </div>
                    </Section>
                </Section>
            )}

            {/* Lets the last row scroll clear of the tab bar and its fade. */}
            {!nothingFound && <Section spacingBottom={12} gap="None" />}

            {nothingFound && (
                <Section>
                    <BlockHeader
                        header={`Nothing found for “${query}”. Try another title or name`}
                        size="subtitle-bold-wrap"
                        arrowMode="none"
                    />
                </Section>
            )}

            <Sticky side="bottom">
                <TabBarApp
                    activeIndex={1}
                    animateOnScroll={false}
                    parentBottomPadding={0}
                    onItemClick={(index) => {
                        if (index === 1) window.location.hash = 'search_start';
                    }}
                    items={[
                        { icon: 'home', label: 'Home' },
                        { icon: 'search', label: 'Search' },
                        { icon: 'tv_channels', label: 'TV' },
                        { icon: 'favorite', label: 'My ivi' },
                        { icon: 'person', label: 'Account' },
                    ]}
                />
            </Sticky>
        </>
    );
}

export { SearchResultsScreen };
