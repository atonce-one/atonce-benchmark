A screen of the product, composed from this system's components: `search.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { BlockHeader } from './components/BlockHeader';
import { BroadcastCard } from './components/BroadcastCard';
import { CastAndCrew } from './components/CastAndCrew';
import { CategoryTabs } from './components/CategoryTabs';
import { ChannelCard } from './components/ChannelCard';
import { PosterShelf } from './components/PosterShelf';
import { SearchPanel } from './components/SearchPanel';
import { Section } from './components/Section';
import { StatusBar } from './components/StatusBar';
import { Sticky } from './components/Sticky';
import { TabBarApp } from './components/TabBarApp';

const posters = [
    '/asset-manager/ivi/ios/files/posters/spirited_away_2001.jpg',
    '/asset-manager/ivi/ios/files/posters/the_shawshank_redemption_1994.jpg',
    '/asset-manager/ivi/ios/files/posters/parasite_2019.jpg',
    '/asset-manager/ivi/ios/files/posters/whiplash_2014.jpg',
];

const actor = (file: string) => `/asset-manager/ivi/ios/files/actors/${file}`;

const still = '/asset-manager/ivi/ios/files/images/screens/broadcast_zimorodok.png';

const program =
    'Аксельрод попадает под прицел амбициозного прокурора Чака Роудса после покупки особняка за $80 млн';

/**
 * ## Page: Search
 *
 * Results for one query: a field, category chips, posters, live broadcasts, people, channels, one collection row.
 * Actor photos are already in the design system. Channel logos and the broadcast still are screen assets.
 * Figma CvICJ6QjAEFyHmhbLlVdzo, node 1:17722.
 */
export function SearchScreen() {
    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar layout="compact" surface="transparent" />
            </Sticky>

            <SearchPanel
                showIntro={false}
                items={[]}
                defaultValue="ма"
                placeholder="Фильмы, сериалы и персоны"
                spacingTop={2}
                spacingBottom={6}
            />

            <CategoryTabs
                spacingBottom={6}
                items={[
                    { label: 'Кино', status: 'selected', showIcon: false },
                    { label: 'Сериалы', status: 'idle', showIcon: false },
                    { label: 'ТВ', status: 'idle', showIcon: false },
                    { label: 'Персоны', status: 'idle', showIcon: false },
                ]}
            />

            <PosterShelf
                header="Результаты поиска"
                spacingBottom={4}
                posters={posters.map((imageSrc) => ({ imageSrc, ageValue: '16+' as const }))}
            />

            <Section gap="Small" spacingBottom={4} sidePadding="None">
                <div className="px-4">
                    <BlockHeader header="Онлайн-трансляции" size="section" arrowMode="none" />
                </div>
                <div className="flex gap-2 overflow-x-auto px-4">
                    <BroadcastCard imageSrc={still} title="Зимородок" badge="в эфире" meta="Серия 45, сезон 2" />
                    <BroadcastCard
                        imageSrc={still}
                        title="Зимородок"
                        badge="завтра в 20:00"
                        badgeTone="soon"
                        meta="Серия 46, сезон 2"
                    />
                </div>
            </Section>

            <CastAndCrew
                header="Актёры и режиссёры"
                people={[
                    { name: 'Брэд', surname: 'Питт', quantity: 'Актёр', photoUrl: actor('brad_pitt.jpg') },
                    { name: 'Кристоф', surname: 'Вальц', quantity: 'Актёр', photoUrl: actor('christoph_waltz.jpg') },
                    { name: 'Зои', surname: 'Дойч', quantity: 'Актриса', photoUrl: actor('zoey_deutch.jpg') },
                    { name: 'Морган', surname: 'Фриман', quantity: 'Актёр', photoUrl: actor('morgan_freeman.jpg') },
                    { name: 'Джулия', surname: 'Дойл', quantity: 'Актриса', photoUrl: actor('julia_doyle.jpg') },
                    { name: 'Габриэль', surname: 'Гевара', quantity: 'Актёр', photoUrl: actor('gabriel_guevara.jpg') },
                ]}
            />

            <Section gap="Small" spacingBottom={4}>
                <BlockHeader header="Телеканалы и передачи" size="section" arrowMode="none" />
                <div className="flex gap-2">
                    <ChannelCard
                        logoSrc="/asset-manager/ivi/ios/files/images/screens/channel_ctc.png"
                        name="СТС"
                        program="Миллиардер Бобби"
                        description={program}
                        meta="Большие и маленькие, 6+"
                    />
                    <ChannelCard
                        logoSrc="/asset-manager/ivi/ios/files/images/screens/channel_spas.png"
                        name="СПАС"
                        program="Миллиардер Бобби"
                        description={program}
                        meta="Прямая линия. Ответ священника"
                    />
                </div>
            </Section>

            <PosterShelf spacingTop={5}
                header="Подборки"
                spacingBottom={8}
                posters={posters.map((imageSrc) => ({ imageSrc, ageValue: '12+' as const }))}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={1} animateOnScroll={false} parentBottomPadding={0} />
            </Sticky>
        </>
    );
}
```
