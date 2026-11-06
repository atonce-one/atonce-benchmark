import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateSortableFilmography } from './components/CandidateSortableFilmography';

type FilmographyItem = {
    imageSrc: string;
    title: string;
    role: string;
    year: number;
    rating?: number;
    ageValue?: string;
};

const tabs = [
    { id: 'films', title: 'Films' },
    { id: 'series', title: 'Series' },
    { id: 'upcoming', title: 'Upcoming' },
];

const sortOptions = [
    { id: 'year', label: 'By year' },
    { id: 'rating', label: 'By rating' },
];

const films: FilmographyItem[] = [
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content', title: 'Poor Things', role: 'Duncan Wedderburn', year: 2023, rating: 7.8, ageValue: '18+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_a971b0d26fcb45c69e7091e7213232d0/content', title: 'Oppenheimer', role: 'Lewis Strauss', year: 2023, rating: 8.3, ageValue: '16+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content', title: 'Barbie', role: 'Ken', year: 2023, rating: 6.9, ageValue: '12+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_262b72fd435c44c19e373b9702bbf046/content', title: 'Parasite', role: 'Mr. Park', year: 2019, rating: 8.5, ageValue: '18+' },
];

const series: FilmographyItem[] = [
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content', title: 'The Last of Us', role: 'Joel', year: 2023, rating: 8.7, ageValue: '18+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_c9b1c0f6167e42fea51c37e119ea2d94/content', title: 'Fallout', role: 'The Ghoul', year: 2024, rating: 8.4, ageValue: '18+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content', title: 'Breaking Bad', role: 'Jesse Pinkman', year: 2008, rating: 9.5, ageValue: '18+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ee5cbfb92a7e46eaad5443ac18b8e89e/content', title: 'Shōgun', role: 'John Blackthorne', year: 2024, rating: 8.6, ageValue: '18+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_c8a344ca061b46bd9f284c1bdb9c4c69/content', title: 'Succession', role: 'Kendall Roy', year: 2018, rating: 8.9, ageValue: '18+' },
];

const upcoming: FilmographyItem[] = [
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_28c55a0204454775aa484a7ed30d4d08/content', title: 'Squid Game: The Final Round', role: 'The Recruiter', year: 2026, ageValue: '18+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_c8d07accb8b34a478ad190d0e2c27bb6/content', title: 'The Last of Us: Season 3', role: 'Joel', year: 2027, ageValue: '18+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_e5aad56a4e53456abc61f6de758a6112/content', title: 'Albuquerque Nights', role: 'Detective Moreno', year: 2026, ageValue: '16+' },
];

const itemsByTab = [films, series, upcoming];

const sortItems = (items: FilmographyItem[], sort: string) =>
    sort === 'rating'
        ? [...items].sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1) || b.year - a.year)
        : [...items].sort((a, b) => b.year - a.year);

export default function ActorFilmography() {
    const [tabIndex, setTabIndex] = useState(0);
    const [sort, setSort] = useState('year');

    const visibleItems = sortItems(itemsByTab[tabIndex] ?? [], sort);

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Filmography" />
            </Sticky>

            <CandidateSortableFilmography
                tabs={tabs}
                activeTabIndex={tabIndex}
                onTabChange={setTabIndex}
                sortOptions={sortOptions}
                activeSort={sort}
                onSortChange={setSort}
                sortInternally={false}
                items={visibleItems}
                emptyText="No upcoming releases announced"
                spacingTop={4}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={1} showGradient />
            </Sticky>
        </>
    );
}

export { ActorFilmography };
