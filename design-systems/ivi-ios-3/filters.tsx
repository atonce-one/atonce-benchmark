import { BlockHeader } from './components/BlockHeader';
import { Button } from './components/Button';
import { CategoryTabs } from './components/CategoryTabs';
import { DropdownFilters } from './components/DropdownFilters';
import { GenresFilter } from './components/GenresFilter';
import { Navbar } from './components/Navbar';
import { PopularFilters } from './components/PopularFilters';
import { Section } from './components/Section';
import { Sticky } from './components/Sticky';

/**
 * ## Page: Filters
 *
 * Filter sheet. Chips and collapsed rows in the scroll, apply and reset pinned to the bottom.
 * Figma CvICJ6QjAEFyHmhbLlVdzo, node 1:3298.
 */
export function FiltersScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="transparent"
                    size="large"
                    style="trugu"
                    titleSize="pageLarge"
                    showTitle
                    title="Фильтры"
                    showBackButton={false}
                    showCloseButton
                    closeButtonPosition="right"
                />
            </Sticky>

            <PopularFilters
                header="Популярные"
                spacingBottom={4}
                items={[
                    { label: 'По подписке' },
                    { label: 'Язык оригинала' },
                    { label: 'С субтитрами' },
                    { label: 'Можно загрузить' },
                ]}
            />
            <GenresFilter
                header="Жанры"
                spacingBottom={4}
                genres={[
                    { title: 'Комедии', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_comedy_32.svg' },
                    { title: 'Драмы', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_drama_32.svg' },
                ]}
            />
            <Section gap="None" spacingBottom={2}>
                <BlockHeader header="Годы" size="section" arrowMode="none" />
            </Section>
            <CategoryTabs
                spacingBottom={4}
                items={[
                    { label: '2019', status: 'idle', showIcon: false },
                    { label: '2020', status: 'idle', showIcon: false },
                    { label: '2021', status: 'idle', showIcon: false },
                    { label: '2022', status: 'idle', showIcon: false },
                    { label: '2023', status: 'selected', showIcon: false },
                    { label: '2024', status: 'idle', showIcon: false },
                    { label: '2025', status: 'idle', showIcon: false },
                    { label: '2026', status: 'idle', showIcon: false },
                ]}
            />
            <DropdownFilters spacingTop={5}
                spacingBottom={8}
                items={[{ header: 'Рейтинг Иви' }, { header: 'Страны' }, { header: 'Качество' }]}
            />

            <Sticky side="bottom" zIndex={30}>
                <Section gap="Tight" spacingTop={2} spacingBottom={4} background="Primary">
                    <Button style="primary" size={48} fullWidth label="Показать" />
                    <Button style="player" size={48} fullWidth label="Сбросить" />
                </Section>
            </Sticky>
        </>
    );
}
