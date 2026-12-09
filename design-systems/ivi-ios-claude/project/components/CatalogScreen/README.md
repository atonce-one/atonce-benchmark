A screen of the product, composed from this system's components: `catalog.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { CategoryTabs } from './components/CategoryTabs';
import { GenresFilter } from './components/GenresFilter';
import { Navbar } from './components/Navbar';
import { PosterShelf } from './components/PosterShelf';
import { ScrollableTabs } from './components/ScrollableTabs';
import { Section } from './components/Section';
import { StatusBar } from './components/StatusBar';
import { Sticky } from './components/Sticky';
import { TabBarApp } from './components/TabBarApp';

const inception = '/asset-manager/ivi/ios/files/posters/inception_2010.jpg';
const parasite = '/asset-manager/ivi/ios/files/posters/parasite_2019.jpg';
const whiplash = '/asset-manager/ivi/ios/files/posters/whiplash_2014.jpg';
const shawshank = '/asset-manager/ivi/ios/files/posters/the_shawshank_redemption_1994.jpg';
const spirited = '/asset-manager/ivi/ios/files/posters/spirited_away_2001.jpg';

const shelf = (sources: string[], age: '16+' | '18+' | '12+' | '6+') =>
    sources.map((imageSrc) => ({ imageSrc, ageValue: age }));

/**
 * ## Page: Catalog
 *
 * One catalog: category tabs, a short filter row, then shelves.
 * Posters are the ones already in ivi/ios/files/posters.
 * Figma CvICJ6QjAEFyHmhbLlVdzo, node 1:2798.
 */
function CatalogScreen() {
    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar layout="compact" surface="transparent" />
            </Sticky>

            <Navbar
                size="large"
                style="trugu"
                titleSize="pageLarge"
                showTitle
                title="Каталог"
                showBackButton={false}
                spacingBottom={2}
            />

            <Section spacingTop={4} sidePadding="Default" spacingBottom={6}>
                <ScrollableTabs
                    size="small"
                    showArrows={false}
                    ariaLabel="Раздел каталога"
                    tabs={[
                        { id: 'series', title: 'Сериалы' },
                        { id: 'films', title: 'Фильмы' },
                        { id: 'cartoons', title: 'Мультфильмы' },
                        { id: 'tv', title: 'ТВ-каналы' },
                    ]}
                />
            </Section>

            <CategoryTabs
                spacingBottom={4}
                items={[
                    { label: 'По подписке', status: 'idle', showIcon: false },
                    { label: 'Можно скачать', status: 'idle', showIcon: false },
                    { label: 'Язык', status: 'idle', showIcon: false },
                ]}
            />

            <PosterShelf spacingTop={4}
                header="Сериалы-новинки"
                showSeeAll
                spacingBottom={6}
                posters={shelf([inception, parasite, whiplash, shawshank], '16+')}
            />
            <PosterShelf spacingTop={4}
                header="Популярное сейчас"
                showSeeAll
                spacingBottom={2}
                posters={shelf([shawshank, spirited, parasite, inception], '18+')}
            />
            <GenresFilter spacingTop={4}
                header="Жанры"
                spacingBottom={2}
                genres={[
                    { title: 'Драмы', genre: 'drama' },
                    { title: 'Мелодрамы', genre: 'melodrama' },
                    { title: 'Детективы', genre: 'detective' },
                ]}
            />
            <PosterShelf spacingTop={4}
                header="Зарубежные сериалы"
                showSeeAll
                spacingBottom={6}
                posters={shelf([parasite, spirited, shawshank, whiplash], '16+')}
            />
            <PosterShelf
                header="Российские сериалы"
                showSeeAll
                spacingBottom={8}
                posters={shelf([spirited, whiplash, inception, parasite], '12+')}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={1} animateOnScroll={false} parentBottomPadding={0} />
            </Sticky>
        </>
    );
}

export { CatalogScreen };
```
