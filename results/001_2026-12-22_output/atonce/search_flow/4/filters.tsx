import { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SimpleTile } from '@ds/components/SimpleTile';
import { Sticky } from '@ds/components/Sticky';
import { CandidateRangeSlider } from './components/CandidateRangeSlider';

const TYPES = ['All', 'Movies', 'Series', 'Cartoons', 'TV shows'];

const GENRES = [
    'Drama',
    'Comedy',
    'Action',
    'Thriller',
    'Science fiction',
    'Fantasy',
    'Crime',
    'Romance',
    'Horror',
    'Adventure',
    'Biography',
    'Documentary',
];

const COUNTRIES = [
    'USA',
    'United Kingdom',
    'Russia',
    'France',
    'Italy',
    'Spain',
    'South Korea',
    'Japan',
    'India',
    'Turkey',
];

const YEAR_MIN = 1920;
const YEAR_MAX = 2026;
const RATING_MIN = 0;
const RATING_MAX = 10;

const toggle = (selected: string[], name: string) =>
    selected.includes(name) ? selected.filter((item) => item !== name) : [...selected, name];

const openResults = () => {
    window.location.hash = 'search_results';
};

/**
 * ## Page: Search filters
 *
 * Filter sheet of the search flow: type, genre, year, rating, country and access,
 * with apply and reset pinned to the bottom.
 */
function FiltersScreen() {
    const [typeIndex, setTypeIndex] = useState(0);
    const [genres, setGenres] = useState<string[]>([]);
    const [years, setYears] = useState<[number, number]>([1990, YEAR_MAX]);
    const [rating, setRating] = useState<[number, number]>([7, RATING_MAX]);
    const [countries, setCountries] = useState<string[]>(['USA']);
    const [isFree, setIsFree] = useState(false);
    const [isSubscription, setIsSubscription] = useState(false);
    const [isRent, setIsRent] = useState(false);

    const resetFilters = () => {
        setTypeIndex(0);
        setGenres([]);
        setYears([YEAR_MIN, YEAR_MAX]);
        setRating([RATING_MIN, RATING_MAX]);
        setCountries([]);
        setIsFree(false);
        setIsSubscription(false);
        setIsRent(false);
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

            <Section gap="None" spacingTop={2} spacingBottom={2}>
                <BlockHeader header="Type" size="section" arrowMode="none" />
            </Section>
            <CategoryTabs
                spacingBottom={6}
                onItemClick={setTypeIndex}
                items={TYPES.map((label, index) => ({
                    label,
                    status: index === typeIndex ? 'selected' : 'idle',
                    showIcon: false,
                }))}
            />

            <Section gap="Tight" spacingBottom={6}>
                <BlockHeader header="Genre" size="section" arrowMode="none" />
                <div role="group" aria-label="Genre" className="flex flex-wrap gap-2">
                    {GENRES.map((name) => (
                        <SimpleTile
                            key={name}
                            label={name}
                            showIcon={false}
                            status={genres.includes(name) ? 'selected' : 'idle'}
                            onClick={() => setGenres((current) => toggle(current, name))}
                        />
                    ))}
                </div>
            </Section>

            <Section gap="Wide" spacingBottom={6}>
                <CandidateRangeSlider
                    title="Year"
                    min={YEAR_MIN}
                    max={YEAR_MAX}
                    step={1}
                    value={years}
                    onChange={setYears}
                    lowerAriaLabel="from"
                    upperAriaLabel="to"
                />
                <CandidateRangeSlider
                    title="Rating"
                    min={RATING_MIN}
                    max={RATING_MAX}
                    step={0.1}
                    decimalSeparator="."
                    value={rating}
                    onChange={setRating}
                    lowerAriaLabel="from"
                    upperAriaLabel="to"
                />
            </Section>

            <Section gap="Tight" spacingBottom={6}>
                <BlockHeader header="Country" size="section" arrowMode="none" />
                <div role="group" aria-label="Country" className="flex flex-wrap gap-2">
                    {COUNTRIES.map((name) => (
                        <SimpleTile
                            key={name}
                            label={name}
                            showIcon={false}
                            status={countries.includes(name) ? 'selected' : 'idle'}
                            onClick={() => setCountries((current) => toggle(current, name))}
                        />
                    ))}
                </div>
            </Section>

            <CellGroup title="Access" spacingBottom={6}>
                <Cell
                    size="regular"
                    style="primary"
                    title="Free"
                    actionType="switcher"
                    checked={isFree}
                    onCheckedChange={setIsFree}
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="By subscription"
                    actionType="switcher"
                    checked={isSubscription}
                    onCheckedChange={setIsSubscription}
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="For rent"
                    actionType="switcher"
                    checked={isRent}
                    onCheckedChange={setIsRent}
                />
            </CellGroup>

            <Sticky side="bottom" zIndex={30}>
                <Section gap="Tight" spacingTop={2} spacingBottom={4} background="Primary">
                    <Button style="primary" size={48} fullWidth label="Show results" onClick={openResults} />
                    <Button style="player" size={48} fullWidth label="Reset" onClick={resetFilters} />
                </Section>
            </Sticky>
        </>
    );
}

export { FiltersScreen };
