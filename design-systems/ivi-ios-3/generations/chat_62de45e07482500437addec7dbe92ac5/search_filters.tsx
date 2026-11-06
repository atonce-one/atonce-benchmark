import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { GenresFilter } from '@ds/components/GenresFilter';
import { DropdownFilters } from '@ds/components/DropdownFilters';
import { PopularFilters } from '@ds/components/PopularFilters';
import { FiltersActions } from '@ds/components/FiltersActions';

/**
 * ## Page: Search — filters sheet
 *
 * A decision sheet with a close control: content type chips, genre tiles,
 * collapsed Years / ivi rating / Countries rows, availability pills,
 * and one pinned Show results button over Reset.
 */
export default function SearchFiltersScreen() {
    const [type, setType] = useState(0);

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <Navbar
                    showStatusBar
                    showNavigation
                    showTitle
                    title="Filters"
                    showBackButton={false}
                    showExtraButton
                    extraButtonIcon="close"
                    showCloseButton
                    closeButtonPosition="right"
                />
            </Sticky>
            <CategoryTabs
                spacingTop={4}
                spacingBottom={6}
                onItemClick={setType}
                items={[
                    { label: 'All', status: type === 0 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Films', status: type === 1 ? 'selected' : 'idle', showIcon: true, iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_popcorn.svg' },
                    { label: 'Series', status: type === 2 ? 'selected' : 'idle', showIcon: true, iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_crown.svg' },
                    { label: 'Cartoons', status: type === 3 ? 'selected' : 'idle', showIcon: true, iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_dinosaur.svg' },
                ]}
            />
            <GenresFilter
                header="Genres"
                spacingBottom={8}
                genres={[
                    { title: 'Comedy', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_comedy_32.svg' },
                    { title: 'Drama', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_drama_32.svg' },
                    { title: 'Action', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_action_32.svg' },
                    { title: 'Sci‑fi', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_fantastic_32.svg' },
                    { title: 'Mystery', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_detective_32.svg' },
                    { title: 'Horror', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_horror_32.svg' },
                    { title: 'Romance', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_melodrama_32.svg' },
                    { title: 'Adventure', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_adventure_32.svg' },
                ]}
            />
            <DropdownFilters
                spacingBottom={8}
                items={[
                    { header: 'Years · 2015–2024' },
                    { header: 'ivi rating · From 7' },
                    { header: 'Countries' },
                ]}
            />
            <PopularFilters
                header="Availability"
                items={[
                    { label: 'Free' },
                    { label: 'Subscription' },
                    { label: 'Rent' },
                ]}
            />
            <Sticky side="bottom" zIndex={10}>
                <FiltersActions
                    spacingTop={3}
                    actions={[
                        { label: 'Show 128 results', style: 'primary' },
                        { label: 'Reset', style: 'player' },
                    ]}
                />
            </Sticky>
        </>
    );
}

export { SearchFiltersScreen };
