import { useMemo, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SimpleTile } from '@ds/components/SimpleTile';
import { Sticky } from '@ds/components/Sticky';
import { CandidateRangeSlider } from './components/CandidateRangeSlider';

type Title = {
    name: string;
    type: string;
    genre: string;
    year: number;
    country: string;
    rating: number;
    access: string;
};

const TYPES = ['All', 'Movies', 'Series', 'Cartoons'];
const TYPE_VALUES = ['', 'Movie', 'Series', 'Cartoon'];
const ACCESS = ['Free', 'Subscription', 'Rent'];
const GENRES = [
    'Action',
    'Adventure',
    'Comedy',
    'Crime',
    'Drama',
    'Fantasy',
    'Horror',
    'Sci-Fi',
    'Thriller',
    'Western',
];
const COUNTRIES = [
    'USA',
    'United Kingdom',
    'France',
    'Germany',
    'Italy',
    'Brazil',
    'Japan',
    'South Korea',
];

const FULL_YEARS = { from: 1940, to: 2026 };
const FULL_RATING = { from: 1, to: 10 };

/** Titles that match the query "go". Used only to count results, never shown. */
const TITLES: Title[] = [
    { name: 'The Godfather', type: 'Movie', genre: 'Crime', year: 1972, country: 'USA', rating: 8.7, access: 'Subscription' },
    { name: 'Goodfellas', type: 'Movie', genre: 'Crime', year: 1990, country: 'USA', rating: 8.5, access: 'Subscription' },
    { name: 'The Good, the Bad and the Ugly', type: 'Movie', genre: 'Western', year: 1966, country: 'Italy', rating: 8.5, access: 'Subscription' },
    { name: 'City of God', type: 'Movie', genre: 'Crime', year: 2002, country: 'Brazil', rating: 8.4, access: 'Subscription' },
    { name: 'Project Hail Mary', type: 'Movie', genre: 'Sci-Fi', year: 2026, country: 'USA', rating: 8.1, access: 'Subscription' },
    { name: 'Fallout', type: 'Series', genre: 'Sci-Fi', year: 2024, country: 'USA', rating: 8.2, access: 'Subscription' },
    { name: 'Godzilla', type: 'Movie', genre: 'Action', year: 1998, country: 'USA', rating: 5.5, access: 'Rent' },
    { name: 'Godzilla Minus One', type: 'Movie', genre: 'Sci-Fi', year: 2023, country: 'Japan', rating: 7.7, access: 'Rent' },
    { name: 'Good Will Hunting', type: 'Movie', genre: 'Drama', year: 1997, country: 'USA', rating: 8.3, access: 'Subscription' },
    { name: 'Gone Girl', type: 'Movie', genre: 'Thriller', year: 2014, country: 'USA', rating: 8.1, access: 'Rent' },
    { name: 'The Goonies', type: 'Movie', genre: 'Adventure', year: 1985, country: 'USA', rating: 7.7, access: 'Free' },
    { name: 'Good Bye, Lenin!', type: 'Movie', genre: 'Comedy', year: 2003, country: 'Germany', rating: 7.7, access: 'Free' },
    { name: 'Goosebumps', type: 'Movie', genre: 'Horror', year: 2015, country: 'USA', rating: 6.3, access: 'Subscription' },
    { name: 'Gomorrah', type: 'Series', genre: 'Crime', year: 2014, country: 'Italy', rating: 8.7, access: 'Rent' },
    { name: 'Goblin', type: 'Series', genre: 'Fantasy', year: 2016, country: 'South Korea', rating: 8.6, access: 'Free' },
    { name: 'A Goofy Movie', type: 'Cartoon', genre: 'Comedy', year: 1995, country: 'USA', rating: 6.9, access: 'Subscription' },
];

const toggle = (list: string[], value: string) =>
    list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

const passes = (chosen: string[], value: string) => chosen.length === 0 || chosen.includes(value);

const tenths = (value: number) => Math.round(value * 10);

const formatYear = (value: number) => String(Math.round(value));

const formatRating = (value: number) => value.toFixed(1);

const openResults = () => {
    window.location.hash = 'live_results';
};

/**
 * ## Page: Filters sheet
 *
 * Search filters: type, access, genre, release year, rating and country, with a live result count.
 * All six block headings use the default row heading size.
 */
function FiltersSheetScreen() {
    const [typeIndex, setTypeIndex] = useState(0);
    const [access, setAccess] = useState<string[]>(['Subscription']);
    const [genres, setGenres] = useState<string[]>(['Crime', 'Sci-Fi', 'Western']);
    const [years, setYears] = useState({ from: 1960, to: 2026 });
    const [rating, setRating] = useState({ from: 7, to: 10 });
    const [countries, setCountries] = useState<string[]>([]);

    const count = useMemo(() => {
        const type = TYPE_VALUES[typeIndex];
        return TITLES.filter(
            (title) =>
                (!type || title.type === type) &&
                passes(access, title.access) &&
                passes(genres, title.genre) &&
                passes(countries, title.country) &&
                title.year >= years.from &&
                title.year <= years.to &&
                tenths(title.rating) >= tenths(rating.from) &&
                tenths(title.rating) <= tenths(rating.to),
        ).length;
    }, [typeIndex, access, genres, countries, years, rating]);

    const resultLabel =
        count === 0 ? 'No titles match' : `Show ${count}\u00A0${count === 1 ? 'title' : 'titles'}`;

    const resetAll = () => {
        setTypeIndex(0);
        setAccess([]);
        setGenres([]);
        setCountries([]);
        setYears(FULL_YEARS);
        setRating(FULL_RATING);
    };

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
                <BlockHeader header="Type" />
            </Section>
            <CategoryTabs
                spacingTop={0}
                spacingBottom={6}
                items={TYPES.map((label, index) => ({
                    label,
                    status: index === typeIndex ? 'selected' : 'idle',
                    showIcon: false,
                }))}
                onItemClick={setTypeIndex}
            />

            <Section gap="None" spacingBottom={3}>
                <BlockHeader header="Access" />
            </Section>
            <CategoryTabs
                spacingTop={0}
                spacingBottom={6}
                items={ACCESS.map((label) => ({
                    label,
                    status: access.includes(label) ? 'selected' : 'idle',
                    showIcon: false,
                }))}
                onItemClick={(index) => {
                    const value = ACCESS[index];
                    if (value) setAccess((current) => toggle(current, value));
                }}
            />

            <Section gap="None" spacingBottom={6}>
                <BlockHeader header="Genre" />
                <div role="group" aria-label="Genre" className="flex flex-wrap gap-2 pt-3">
                    {GENRES.map((label) => (
                        <SimpleTile
                            key={label}
                            label={label}
                            showIcon={false}
                            status={genres.includes(label) ? 'selected' : 'idle'}
                            onClick={() => setGenres((current) => toggle(current, label))}
                        />
                    ))}
                </div>
            </Section>

            <CandidateRangeSlider
                title="Release year"
                min={1940}
                max={2026}
                step={1}
                value={years}
                onChange={setYears}
                formatValue={formatYear}
                ariaLabelFrom="Minimum"
                ariaLabelTo="Maximum"
                spacingBottom={6}
            />
            <CandidateRangeSlider
                title="Rating"
                min={1}
                max={10}
                step={0.1}
                value={rating}
                onChange={setRating}
                formatValue={formatRating}
                ariaLabelFrom="Minimum"
                ariaLabelTo="Maximum"
                spacingBottom={6}
            />

            <Section gap="None" spacingBottom={6}>
                <BlockHeader header="Country" />
                <div role="group" aria-label="Country" className="flex flex-wrap gap-2 pt-3">
                    {COUNTRIES.map((label) => (
                        <SimpleTile
                            key={label}
                            label={label}
                            showIcon={false}
                            status={countries.includes(label) ? 'selected' : 'idle'}
                            onClick={() => setCountries((current) => toggle(current, label))}
                        />
                    ))}
                </div>
            </Section>

            <Sticky side="bottom" zIndex={30}>
                <Section gap="Tight" spacingTop={2} spacingBottom={4} background="Primary">
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label={resultLabel}
                        disabled={count === 0}
                        onClick={count === 0 ? undefined : openResults}
                    />
                    <Button
                        style="secondaryOverlay"
                        size={48}
                        fullWidth
                        label="Reset all"
                        onClick={resetAll}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { FiltersSheetScreen };
