import { useState } from 'react';

import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SimpleTile } from '@ds/components/SimpleTile';
import { Sticky } from '@ds/components/Sticky';
import { CandidateRangeFilter } from './components/CandidateRangeFilter';

type Filters = {
    type: string;
    genres: string[];
    years: { from: number; to: number };
    rating: { from: number; to: number };
    countries: string[];
    access: string[];
};

const TYPES = ['All', 'Movies', 'Series', 'Cartoons', 'TV shows'];

const GENRES = [
    'Action',
    'Adventure',
    'Anime',
    'Comedy',
    'Crime',
    'Drama',
    'Family',
    'Fantasy',
    'Horror',
    'Romance',
    'Sci-fi',
    'Thriller',
];

const COUNTRIES = [
    { label: 'USA', iconSrc: '/api/v0/assets/by-global-id/gid_asset_1be3eaac16ca4f7f960e6d60996d27da/content' },
    { label: 'UK', iconSrc: '/api/v0/assets/by-global-id/gid_asset_e33cdeebce2f42e5a55321911893d392/content' },
    { label: 'Japan', iconSrc: '/api/v0/assets/by-global-id/gid_asset_a2fec2bbdfb04eaea37fa63060838d07/content' },
    { label: 'South Korea', iconSrc: '/api/v0/assets/by-global-id/gid_asset_f70c8e5ebb4c42a296ce915a1f608e2c/content' },
    { label: 'France', iconSrc: '/api/v0/assets/by-global-id/gid_asset_e6b9768453f84028864b78cd2c31399b/content' },
    { label: 'Italy', iconSrc: '/api/v0/assets/by-global-id/gid_asset_2b0f5199e9e64189846b1b35dc1ee2d3/content' },
    { label: 'Russia', iconSrc: '/api/v0/assets/by-global-id/gid_asset_5ffc1eadbb0d4dabbbb2c21b90d2106e/content' },
    { label: 'Turkey', iconSrc: '/api/v0/assets/by-global-id/gid_asset_98275d6ded344825902ed92a4a8c44bd/content' },
];

const ACCESS = ['Free', 'Subscription', 'Rent'];

/** What Reset returns to: nothing is narrowed. */
const INITIAL_FILTERS: Filters = {
    type: 'All',
    genres: [],
    years: { from: 1940, to: 2026 },
    rating: { from: 0, to: 10 },
    countries: [],
    access: [],
};

/** The choice in progress the sheet opens with. */
const CURRENT_FILTERS: Filters = {
    type: 'Movies',
    genres: ['Adventure', 'Sci-fi'],
    years: { from: 2015, to: 2026 },
    rating: { from: 7, to: 10 },
    countries: ['USA'],
    access: ['Subscription', 'Rent'],
};

const toggle = (list: string[], item: string) =>
    list.includes(item) ? list.filter((current) => current !== item) : [...list, item];

const formatYear = (value: number) => String(Math.round(value));
const formatRating = (value: number) => value.toFixed(1);

const openResults = () => {
    window.location.hash = 'search_results';
};

/**
 * ## Page: Search filters
 *
 * Filter sheet of the search flow: type, genre, year, rating, country and access,
 * with apply and reset pinned to the bottom.
 */
function SearchFiltersScreen() {
    const [filters, setFilters] = useState<Filters>(CURRENT_FILTERS);

    return (
        <>
            <Sticky side="top" zIndex={30}>
                <Navbar
                    showStatusBar
                    surface="opaque"
                    size="large"
                    style="title"
                    titleSize="pageLarge"
                    showTitle
                    title="Filters"
                    showBackButton={false}
                    showCloseButton
                    closeButtonPosition="right"
                    onCloseClick={openResults}
                />
            </Sticky>

            <Section gap="None" spacingTop={2} spacingBottom={3}>
                <BlockHeader header="Type" size="section" arrowMode="none" />
            </Section>
            <CategoryTabs
                spacingTop={0}
                spacingBottom={6}
                items={TYPES.map((label) => ({
                    label,
                    showIcon: false,
                    status: filters.type === label ? 'selected' : 'idle',
                }))}
                onItemClick={(index) => setFilters((prev) => ({ ...prev, type: TYPES[index] }))}
            />

            <Section gap="None" spacingTop={0} spacingBottom={6}>
                <BlockHeader header="Genre" size="section" arrowMode="none" />
                <div className="flex flex-wrap gap-2 pt-3" role="group" aria-label="Genre">
                    {GENRES.map((label) => (
                        <SimpleTile
                            key={label}
                            label={label}
                            showIcon={false}
                            status={filters.genres.includes(label) ? 'selected' : 'idle'}
                            onClick={() =>
                                setFilters((prev) => ({ ...prev, genres: toggle(prev.genres, label) }))
                            }
                        />
                    ))}
                </div>
            </Section>

            <CandidateRangeFilter
                title="Year"
                min={1940}
                max={2026}
                step={1}
                value={filters.years}
                onChange={(years) => setFilters((prev) => ({ ...prev, years }))}
                formatValue={formatYear}
                ariaLabelFrom="Year, from"
                ariaLabelTo="Year, to"
                spacingTop={0}
                spacingBottom={6}
            />
            <CandidateRangeFilter
                title="Rating"
                min={0}
                max={10}
                step={0.1}
                value={filters.rating}
                onChange={(rating) => setFilters((prev) => ({ ...prev, rating }))}
                formatValue={formatRating}
                ariaLabelFrom="Rating, from"
                ariaLabelTo="Rating, to"
                spacingTop={0}
                spacingBottom={6}
            />

            <Section gap="None" spacingTop={0} spacingBottom={3}>
                <BlockHeader header="Country" size="section" arrowMode="none" />
            </Section>
            <CategoryTabs
                spacingTop={0}
                spacingBottom={6}
                items={COUNTRIES.map(({ label, iconSrc }) => ({
                    label,
                    iconSrc,
                    showIcon: true,
                    status: filters.countries.includes(label) ? 'selected' : 'idle',
                }))}
                onItemClick={(index) =>
                    setFilters((prev) => ({
                        ...prev,
                        countries: toggle(prev.countries, COUNTRIES[index].label),
                    }))
                }
            />

            <Section gap="None" spacingTop={0} spacingBottom={6}>
                <BlockHeader header="Access" size="section" arrowMode="none" />
                <div className="flex flex-wrap gap-2 pt-3" role="group" aria-label="Access">
                    {ACCESS.map((label) => (
                        <SimpleTile
                            key={label}
                            label={label}
                            showIcon={false}
                            status={filters.access.includes(label) ? 'selected' : 'idle'}
                            onClick={() =>
                                setFilters((prev) => ({ ...prev, access: toggle(prev.access, label) }))
                            }
                        />
                    ))}
                </div>
            </Section>

            <Sticky side="bottom" zIndex={30}>
                <Section background="Primary" gap="Tight" spacingTop={2} spacingBottom={4}>
                    <Button style="primary" size={48} fullWidth label="Show results" onClick={openResults} />
                    <Button
                        style="player"
                        size={48}
                        fullWidth
                        label="Reset"
                        onClick={() => setFilters(INITIAL_FILTERS)}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { SearchFiltersScreen };
