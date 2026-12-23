import { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { Button } from '@ds/components/Button';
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
    name: string;
    poster: string;
    meta: string;
    rating: string;
    age: '6+' | '12+';
    status: 'subscription' | 'preorder';
    access: string;
};

type PersonResult = { name: string; surname: string; role: string; photo: string };

type CollectionResult = { name: string; count: string; cover: string };

const TITLES: TitleResult[] = [
    {
        name: 'Spider-Man: Across the Spider-Verse',
        poster: '/api/v0/assets/by-global-id/gid_asset_206c91afe07c4cd7b4ed239401988476/content',
        meta: '2023, Animation, Adventure, 2\u00a0h 20\u00a0min',
        rating: 'Rating 8.6',
        age: '12+',
        status: 'subscription',
        access: 'With subscription',
    },
    {
        name: 'The Super Mario Galaxy Movie',
        poster: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
        meta: '2026, Animation, Adventure, 1\u00a0h 38\u00a0min',
        rating: 'Rating 7.4',
        age: '6+',
        status: 'preorder',
        access: 'Rent for 399\u00a0₽',
    },
    {
        name: 'Project Hail Mary',
        poster: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
        meta: '2026, Sci-fi, Adventure, 2\u00a0h 36\u00a0min',
        rating: 'Rating 8.4',
        age: '12+',
        status: 'preorder',
        access: 'Rent for 499\u00a0₽',
    },
    {
        name: 'Inception',
        poster: '/api/v0/assets/by-global-id/gid_asset_b3eea434635a427d8e3de922424016ae/content',
        meta: '2010, Sci-fi, Adventure, 2\u00a0h 28\u00a0min',
        rating: 'Rating 8.7',
        age: '12+',
        status: 'subscription',
        access: 'With subscription',
    },
];

const PEOPLE: PersonResult[] = [
    {
        name: 'Matt',
        surname: 'Damon',
        role: 'Actor',
        photo: '/api/v0/assets/by-global-id/gid_asset_9c9207e866884bc6bfb40fd316c34884/content',
    },
    {
        name: 'Martin',
        surname: 'Scorsese',
        role: 'Director',
        photo: '/api/v0/assets/by-global-id/gid_asset_e6cba30cee754e2b8cd15c7babf9dc58/content',
    },
    {
        name: 'Matthew',
        surname: 'McConaughey',
        role: 'Actor',
        photo: '/api/v0/assets/by-global-id/gid_asset_b5a8234bf1b54a93a97cbebb934a2050/content',
    },
    {
        name: 'Mark',
        surname: 'Ruffalo',
        role: 'Actor',
        photo: '/api/v0/assets/by-global-id/gid_asset_7eeb01db3b16499995e3523e32c3593a/content',
    },
    {
        name: 'Matthew',
        surname: 'Macfadyen',
        role: 'Actor',
        photo: '/api/v0/assets/by-global-id/gid_asset_d509636368774e5d85bfbe7502aaec4d/content',
    },
    {
        name: 'Mark',
        surname: 'Eydelshteyn',
        role: 'Actor',
        photo: '/api/v0/assets/by-global-id/gid_asset_c8e2e1d8974c4786801dac0ffc3725cd/content',
    },
];

const COLLECTIONS: CollectionResult[] = [
    {
        name: 'Mafia classics',
        count: '24\u00a0titles',
        cover: '/api/v0/assets/by-global-id/gid_asset_1cd79d36b0754423abdecd03bba2ad58/content',
    },
    {
        name: 'Masters of suspense',
        count: '18\u00a0titles',
        cover: '/api/v0/assets/by-global-id/gid_asset_748c6a6a9352488b80cde44ac0bcef2f/content',
    },
    {
        name: 'Magic worlds',
        count: '32\u00a0titles',
        cover: '/api/v0/assets/by-global-id/gid_asset_76084a5936cd436aaf43db96c2210a65/content',
    },
    {
        name: 'Matters of the heart',
        count: '27\u00a0titles',
        cover: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content',
    },
    {
        name: 'Made in Japan',
        count: '21\u00a0titles',
        cover: '/api/v0/assets/by-global-id/gid_asset_680b47003b9b46c1a373a9f6dcd831fe/content',
    },
];

const VIEWS = ['All', 'Titles', 'People', 'Collections'];

/** Lowercases and turns spaces, hyphens and colons into single word breaks. */
const toWords = (text: string) => text.toLowerCase().replace(/[\s\-:]+/g, ' ').trim();

/** True when the query starts at the beginning of any word of the name. An empty query matches all. */
const matches = (name: string, query: string) => ` ${toWords(name)}`.includes(` ${toWords(query)}`);

/**
 * ## Page: Live results
 *
 * Search results while the query is typed: titles, people and collections, filtered on every keystroke.
 */
function LiveResultsScreen() {
    const [query, setQuery] = useState('ma');
    const [view, setView] = useState(0);

    const titles = view === 0 || view === 1 ? TITLES.filter((item) => matches(item.name, query)) : [];
    const people =
        view === 0 || view === 2 ? PEOPLE.filter((item) => matches(`${item.name} ${item.surname}`, query)) : [];
    const collections = view === 0 || view === 3 ? COLLECTIONS.filter((item) => matches(item.name, query)) : [];
    const nothingFound = titles.length + people.length + collections.length === 0;

    return (
        <>
            <Sticky side="top" zIndex={20} stackChildren={false}>
                <StatusBar surface="opaque" />
                <CandidateSearchBar
                    value={query}
                    onChange={setQuery}
                    onSearch={setQuery}
                    onClear={() => {
                        window.location.hash = 'search_start';
                    }}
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

            <CategoryTabs
                spacingTop={2}
                spacingBottom={6}
                items={VIEWS.map((label, index) => ({
                    label,
                    status: index === view ? 'selected' : 'idle',
                    showIcon: false,
                }))}
                onItemClick={setView}
            />

            {titles.length > 0 && (
                <Section gap="Medium" spacingBottom={people.length > 0 ? 2 : 8}>
                    <BlockHeader header="Titles" composition="plain" arrowMode="none" />
                    {titles.map((item) => (
                        <BroadPosterBlock
                            key={item.name}
                            loading="eager"
                            posterImage={item.poster}
                            title={item.name}
                            subtitle={item.meta}
                            duration={item.rating}
                            status={item.status}
                            statusText={item.access}
                            showAgeBadge
                            age={item.age}
                        />
                    ))}
                </Section>
            )}

            {people.length > 0 && (
                <CastAndCrew
                    header="People"
                    people={people.map((item) => ({
                        name: item.name,
                        surname: item.surname,
                        quantity: item.role,
                        photoUrl: item.photo,
                    }))}
                />
            )}

            {collections.length > 0 && (
                <Section gap="Medium" spacingBottom={0}>
                    <BlockHeader header="Collections" composition="plain" arrowMode="none" />
                    <Section sidePadding="Escape" spacingBottom={0} gap="None">
                        <div className="flex gap-2 overflow-x-auto px-4">
                            {collections.map((item) => (
                                <div key={item.name} className="shrink-0">
                                    <SlimPosterBlock
                                        type="poster"
                                        loading="eager"
                                        posterImage={item.cover}
                                        title={item.name}
                                        subtitle={item.count}
                                    />
                                </div>
                            ))}
                        </div>
                    </Section>
                </Section>
            )}

            {/* Scroll room: lifts the last group clear of the tab bar fade. */}
            {!nothingFound && <Section spacingTop={12} spacingBottom={12} gap="None" />}

            {nothingFound && (
                <Section spacingTop={12} spacingBottom={12} gap="None">
                    <div className="flex flex-col items-center gap-6">
                        <div role="status" className="flex flex-col items-center gap-2 text-center">
                            <DefaultIcon
                                name="search"
                                size={32}
                                color="currentColor"
                                className="text-icon-base-secondary"
                            />
                            <div className="w-fit">
                                <BlockHeader header="Nothing found" composition="plain" arrowMode="none" />
                            </div>
                            <p className="text-caption text-text-base-secondary">
                                Check the spelling or try another title or name
                            </p>
                        </div>
                        <Button
                            label="Clear search"
                            style="secondaryOverlay"
                            size={48}
                            onClick={() => {
                                window.location.hash = 'search_start';
                            }}
                        />
                    </div>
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
                        { icon: 'favorite', label: 'My ivi' },
                        { icon: 'signin', label: 'Account' },
                    ]}
                />
            </Sticky>
        </>
    );
}

export { LiveResultsScreen };
