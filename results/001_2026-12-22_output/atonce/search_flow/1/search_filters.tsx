import { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SimpleTile } from '@ds/components/SimpleTile';
import { Sticky } from '@ds/components/Sticky';
import { CandidateRangeFilter } from './components/CandidateRangeFilter';

const TYPES = ['Movies', 'Series', 'Cartoons', 'TV shows'];
const GENRES = [
    'Action',
    'Sci-Fi',
    'Comedy',
    'Drama',
    'Thriller',
    'Crime',
    'Fantasy',
    'Horror',
    'Romance',
    'Family',
    'Anime',
    'Documentary',
];
const COUNTRIES = ['USA', 'UK', 'Russia', 'Japan', 'South Korea', 'France', 'Germany', 'Turkey', 'India'];
const ACCESS = ['Free', 'Subscription', 'Rent'];

const toggle = (picked: string[], label: string) =>
    picked.includes(label) ? picked.filter((item) => item !== label) : [...picked, label];

const openResults = () => {
    window.location.hash = 'search_results';
};

/**
 * ## Page: Search filters
 *
 * Filter sheet of the search flow. All groups are open: chips for type, genre, country and access,
 * ranges for year and rating. Show results and Reset are pinned to the bottom.
 */
function SearchFiltersScreen() {
    const [types, setTypes] = useState<string[]>(['Movies']);
    const [genres, setGenres] = useState<string[]>(['Action', 'Sci-Fi']);
    const [years, setYears] = useState({ from: 1995, to: 2026 });
    const [rating, setRating] = useState({ from: 7, to: 10 });
    const [countries, setCountries] = useState<string[]>(['USA']);
    const [access, setAccess] = useState<string[]>(['Subscription']);

    const reset = () => {
        setTypes([]);
        setGenres([]);
        setYears({ from: 1950, to: 2026 });
        setRating({ from: 0, to: 10 });
        setCountries([]);
        setAccess([]);
    };

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <Navbar
                    showStatusBar
                    surface="opaque"
                    size="large"
                    style="title"
                    showTitle
                    title="Filters"
                    showBackButton={false}
                    showCloseButton
                    closeButtonPosition="right"
                    onCloseClick={openResults}
                />
            </Sticky>

            <Section gap="Small" spacingTop={2} spacingBottom={6}>
                <BlockHeader header="Type" size="section" arrowMode="none" />
                <div className="flex flex-wrap gap-2">
                    {TYPES.map((label) => (
                        <SimpleTile
                            key={label}
                            label={label}
                            showIcon={false}
                            variant="feed"
                            status={types.includes(label) ? 'selected' : 'idle'}
                            ariaLabel={types.includes(label) ? `${label}, selected` : label}
                            onClick={() => setTypes((picked) => toggle(picked, label))}
                        />
                    ))}
                </div>
            </Section>

            <Section gap="Small" spacingBottom={6}>
                <BlockHeader header="Genre" size="section" arrowMode="none" />
                <div className="flex flex-wrap gap-2">
                    {GENRES.map((label) => (
                        <SimpleTile
                            key={label}
                            label={label}
                            showIcon={false}
                            variant="feed"
                            status={genres.includes(label) ? 'selected' : 'idle'}
                            ariaLabel={genres.includes(label) ? `${label}, selected` : label}
                            onClick={() => setGenres((picked) => toggle(picked, label))}
                        />
                    ))}
                </div>
            </Section>

            <CandidateRangeFilter
                header="Year"
                min={1950}
                max={2026}
                step={1}
                value={years}
                onChange={setYears}
                minLabel="1950"
                maxLabel="2026"
                fromAriaLabel="from"
                toAriaLabel="to"
                spacingBottom={6}
            />

            <CandidateRangeFilter
                header="Rating"
                min={0}
                max={10}
                step={0.1}
                value={rating}
                onChange={setRating}
                minLabel="0.0"
                maxLabel="10.0"
                fromAriaLabel="from"
                toAriaLabel="to"
                spacingBottom={6}
            />

            <Section gap="Small" spacingBottom={6}>
                <BlockHeader header="Country" size="section" arrowMode="none" />
                <div className="flex flex-wrap gap-2">
                    {COUNTRIES.map((label) => (
                        <SimpleTile
                            key={label}
                            label={label}
                            showIcon={false}
                            variant="feed"
                            status={countries.includes(label) ? 'selected' : 'idle'}
                            ariaLabel={countries.includes(label) ? `${label}, selected` : label}
                            onClick={() => setCountries((picked) => toggle(picked, label))}
                        />
                    ))}
                </div>
            </Section>

            <Section gap="Small" spacingBottom={6}>
                <BlockHeader header="Access" size="section" arrowMode="none" />
                <div className="flex flex-wrap gap-2">
                    {ACCESS.map((label) => (
                        <SimpleTile
                            key={label}
                            label={label}
                            showIcon={false}
                            variant="feed"
                            status={access.includes(label) ? 'selected' : 'idle'}
                            ariaLabel={access.includes(label) ? `${label}, selected` : label}
                            onClick={() => setAccess((picked) => toggle(picked, label))}
                        />
                    ))}
                </div>
            </Section>

            <Sticky side="bottom" zIndex={30}>
                <Section background="Primary" gap="Tight" spacingTop={2} spacingBottom={4}>
                    <Button style="primary" size={48} fullWidth label="Show results" onClick={openResults} />
                    <Button style="secondaryOverlay" size={48} fullWidth label="Reset" onClick={reset} />
                </Section>
            </Sticky>
        </>
    );
}

export { SearchFiltersScreen };
