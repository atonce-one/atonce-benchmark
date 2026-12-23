import { useMemo, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SimpleTile } from '@ds/components/SimpleTile';
import { Sticky } from '@ds/components/Sticky';
import { CandidateRangeFilter } from './components/CandidateRangeFilter';

type TitleType = 'Movies' | 'Series' | 'TV shows';
type TypeFilter = 'All' | TitleType;
type Access = 'free' | 'subscription' | 'rent';
type Range = { from: number; to: number };

type CatalogTitle = {
    type: TitleType;
    genres: string[];
    year: number;
    rating: number;
    countries: string[];
    access: Access;
};

const TYPES: TypeFilter[] = ['All', 'Movies', 'Series', 'TV shows'];
const GENRES = [
    'Action',
    'Adventure',
    'Animation',
    'Comedy',
    'Crime',
    'Drama',
    'Family',
    'Horror',
    'Sci-fi',
    'Thriller',
];
const COUNTRIES = ['USA', 'Russia', 'UK', 'France', 'South Korea', 'Japan', 'Italy'];

const FULL_YEARS: Range = { from: 1920, to: 2026 };
const FULL_RATING: Range = { from: 1, to: 10 };

/** Data behind the result count. It is never rendered. */
const CATALOG: CatalogTitle[] = [
    // Spider-Man: Across the Spider-Verse
    { type: 'Movies', genres: ['Animation', 'Action', 'Adventure'], year: 2023, rating: 8.6, countries: ['USA'], access: 'subscription' },
    // The Super Mario Galaxy Movie
    { type: 'Movies', genres: ['Animation', 'Adventure', 'Comedy', 'Family'], year: 2026, rating: 7.4, countries: ['USA', 'Japan'], access: 'rent' },
    // Project Hail Mary
    { type: 'Movies', genres: ['Sci-fi', 'Adventure', 'Drama'], year: 2026, rating: 8.4, countries: ['USA'], access: 'rent' },
    // The Matrix
    { type: 'Movies', genres: ['Action', 'Sci-fi'], year: 1999, rating: 8.7, countries: ['USA'], access: 'subscription' },
    // The Mask
    { type: 'Movies', genres: ['Comedy'], year: 1994, rating: 6.9, countries: ['USA'], access: 'free' },
    // Mary Poppins
    { type: 'Movies', genres: ['Family', 'Comedy'], year: 1964, rating: 7.8, countries: ['USA'], access: 'subscription' },
    // Man on Fire
    { type: 'Movies', genres: ['Action', 'Crime', 'Thriller'], year: 2004, rating: 7.7, countries: ['USA', 'UK'], access: 'rent' },
    // Marriage Story
    { type: 'Movies', genres: ['Drama'], year: 2019, rating: 7.9, countries: ['USA', 'UK'], access: 'subscription' },
    // Malena
    { type: 'Movies', genres: ['Drama'], year: 2000, rating: 7.4, countries: ['Italy'], access: 'rent' },
    // The Man from Nowhere
    { type: 'Movies', genres: ['Action', 'Crime', 'Thriller'], year: 2010, rating: 7.7, countries: ['South Korea'], access: 'rent' },
    // Martyrs
    { type: 'Movies', genres: ['Horror'], year: 2008, rating: 7.0, countries: ['France'], access: 'subscription' },
    // Mad Men
    { type: 'Series', genres: ['Drama'], year: 2007, rating: 8.7, countries: ['USA'], access: 'subscription' },
    // The Mandalorian
    { type: 'Series', genres: ['Sci-fi', 'Adventure'], year: 2019, rating: 8.6, countries: ['USA'], access: 'subscription' },
    // Masha and the Bear
    { type: 'Series', genres: ['Animation', 'Family'], year: 2009, rating: 7.9, countries: ['Russia'], access: 'free' },
    // MasterChef
    { type: 'TV shows', genres: [], year: 2010, rating: 7.6, countries: ['USA'], access: 'free' },
];

const toggle = (list: string[], item: string) =>
    list.includes(item) ? list.filter((entry) => entry !== item) : [...list, item];

/** Ratings are compared in tenths, so a bound such as 8.6 includes a title rated 8.6. */
const tenths = (value: number) => Math.round(value * 10);

const openResults = () => {
    window.location.hash = 'live_results';
};

/**
 * ## Page: Filters
 *
 * Filter sheet of the search flow: type, genre, release year, rating, country and access,
 * with the live result count on the apply button and one reset.
 */
function FiltersScreen() {
    const [type, setType] = useState<TypeFilter>('Movies');
    const [genres, setGenres] = useState<string[]>(['Adventure', 'Sci-fi']);
    const [years, setYears] = useState<Range>({ from: 2010, to: 2026 });
    const [rating, setRating] = useState<Range>({ from: 7, to: 10 });
    const [countries, setCountries] = useState<string[]>(['USA']);
    const [free, setFree] = useState(false);
    const [subscription, setSubscription] = useState(true);
    const [rent, setRent] = useState(true);

    const count = useMemo(() => {
        const access = { free, subscription, rent };
        const anyAccess = !free && !subscription && !rent;

        return CATALOG.filter(
            (title) =>
                (type === 'All' || title.type === type) &&
                (genres.length === 0 || title.genres.some((genre) => genres.includes(genre))) &&
                title.year >= years.from &&
                title.year <= years.to &&
                tenths(title.rating) >= tenths(rating.from) &&
                tenths(title.rating) <= tenths(rating.to) &&
                (countries.length === 0 || title.countries.some((country) => countries.includes(country))) &&
                (anyAccess || access[title.access]),
        ).length;
    }, [type, genres, years, rating, countries, free, subscription, rent]);

    const applyLabel = count === 0 ? 'No titles found' : count === 1 ? 'Show 1 title' : `Show ${count} titles`;

    const resetAll = () => {
        setType('All');
        setGenres([]);
        setYears(FULL_YEARS);
        setRating(FULL_RATING);
        setCountries([]);
        setFree(false);
        setSubscription(false);
        setRent(false);
    };

    return (
        <>
            <Sticky side="top" zIndex={30}>
                <Navbar
                    size="large"
                    style="title"
                    surface="opaque"
                    showStatusBar
                    showTitle
                    title="Filters"
                    showBackButton={false}
                    showCloseButton
                    closeButtonPosition="right"
                    onCloseClick={openResults}
                />
            </Sticky>

            <Section gap="None" spacingTop={2} spacingBottom={3}>
                <BlockHeader header="Type" composition="plain" arrowMode="none" />
            </Section>
            <CategoryTabs
                spacingTop={0}
                spacingBottom={6}
                items={TYPES.map((label) => ({
                    label,
                    status: label === type ? 'selected' : 'idle',
                    showIcon: false,
                }))}
                onItemClick={(index) => setType(TYPES[index])}
            />

            <Section gap="None" spacingTop={0} spacingBottom={6}>
                <BlockHeader header="Genre" composition="plain" arrowMode="none" />
                <div className="flex flex-wrap gap-2 pt-3" role="group" aria-label="Genre">
                    {GENRES.map((genre) => (
                        <SimpleTile
                            key={genre}
                            label={genre}
                            showIcon={false}
                            status={genres.includes(genre) ? 'selected' : 'idle'}
                            onClick={() => setGenres((current) => toggle(current, genre))}
                        />
                    ))}
                </div>
            </Section>

            <CandidateRangeFilter
                title="Release year"
                min={1920}
                max={2026}
                step={1}
                decimals={0}
                value={years}
                onChange={setYears}
                fromLabel="Earliest year"
                toLabel="Latest year"
                spacingTop={0}
                spacingBottom={6}
            />
            <CandidateRangeFilter
                title="Rating"
                min={1}
                max={10}
                step={0.1}
                decimals={1}
                decimalSeparator="."
                value={rating}
                onChange={setRating}
                fromLabel="Lowest rating"
                toLabel="Highest rating"
                spacingTop={0}
                spacingBottom={6}
            />

            <Section gap="None" spacingTop={0} spacingBottom={3}>
                <BlockHeader header="Country" composition="plain" arrowMode="none" />
            </Section>
            <CategoryTabs
                spacingTop={0}
                spacingBottom={6}
                items={COUNTRIES.map((label) => ({
                    label,
                    status: countries.includes(label) ? 'selected' : 'idle',
                    showIcon: false,
                }))}
                onItemClick={(index) => setCountries((current) => toggle(current, COUNTRIES[index]))}
            />

            <Section gap="None" spacingTop={0} spacingBottom={3}>
                <BlockHeader header="Access" composition="plain" arrowMode="none" />
            </Section>
            <CellGroup sidePadding="Default" spacingTop={0} spacingBottom={6}>
                <Cell title="Free" actionType="switcher" checked={free} onCheckedChange={setFree} hasDivider />
                <Cell
                    title="By subscription"
                    actionType="switcher"
                    checked={subscription}
                    onCheckedChange={setSubscription}
                    hasDivider
                />
                <Cell title="To rent" actionType="switcher" checked={rent} onCheckedChange={setRent} />
            </CellGroup>

            <Sticky side="bottom" zIndex={30}>
                <Section gap="Tight" spacingTop={3} spacingBottom={8} background="Primary">
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label={applyLabel}
                        disabled={count === 0}
                        onClick={openResults}
                    />
                    <Button style="secondaryOverlay" size={48} fullWidth label="Reset all" onClick={resetAll} />
                </Section>
            </Sticky>
        </>
    );
}

export { FiltersScreen };
