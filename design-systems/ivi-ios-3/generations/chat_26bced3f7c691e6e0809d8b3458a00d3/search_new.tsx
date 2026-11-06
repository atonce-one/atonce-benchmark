import React from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Input } from '@ds/components/Input';
import { Icon } from '@ds/components/Icon';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { PopularFilters } from '@ds/components/PopularFilters';
import { GenresFilter } from '@ds/components/GenresFilter';
import { Section } from '@ds/components/Section';
import { Cell } from '@ds/components/Cell';
import { PosterShelf } from '@ds/components/PosterShelf';
import { BlockHeader } from '@ds/components/BlockHeader';
import { SlimPosterBlock } from '@ds/components/SlimPosterBlock';
import { TabBarApp } from '@ds/components/TabBarApp';

const backgroundImage = '/api/v0/assets/by-global-id/gid_asset_452cad7536a74919bdfbfa52036153d5/content';

const posters = [
    { src: '/api/v0/assets/by-global-id/gid_asset_c9b1c0f6167e42fea51c37e119ea2d94/content', title: 'Фоллаут', subtitle: 'Сериал, 2024' },
    { src: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content', title: 'Одни из нас', subtitle: 'Сериал, 2023' },
    { src: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content', title: 'Всё везде и сразу', subtitle: 'Фильм, 2022' },
    { src: '/api/v0/assets/by-global-id/gid_asset_af82ae4a5abd47f4a81d010182a6d66b/content', title: 'Белый лотос', subtitle: 'Сериал, 2021' },
    { src: '/api/v0/assets/by-global-id/gid_asset_7a3a5c6a72c64a46a946831b1165b1d7/content', title: 'Пингвин', subtitle: 'Сериал, 2024' },
    { src: '/api/v0/assets/by-global-id/gid_asset_262b72fd435c44c19e373b9702bbf046/content', title: 'Паразиты', subtitle: 'Фильм, 2019' },
    { src: '/api/v0/assets/by-global-id/gid_asset_73193e03d52a463b8d0d1e3aa5d26bd7/content', title: 'Субстанция', subtitle: 'Фильм, 2024' },
    { src: '/api/v0/assets/by-global-id/gid_asset_ccefef3906b94daa93439105f78e0c1c/content', title: 'Одни из нас 2', subtitle: 'Сериал, 2025' },
    { src: '/api/v0/assets/by-global-id/gid_asset_c979ba88f0094ddd8441193c7133ae8d/content', title: 'Пингвин. Финал', subtitle: 'Сериал, 2024' },
];

const categories = [
    { label: 'Всё', showIcon: false },
    { label: 'Фильмы', showIcon: true, iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_popcorn.svg' },
    { label: 'Сериалы', showIcon: true, iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_crown.svg' },
    { label: 'Мультфильмы', showIcon: true, iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_dinosaur.svg' },
    { label: 'Актёры', showIcon: false },
];

const genres = [
    { title: 'Комедии', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_comedy_32.svg' },
    { title: 'Драмы', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_drama_32.svg' },
    { title: 'Боевики', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_action_32.svg' },
    { title: 'Ужасы', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_horror_32.svg' },
    { title: 'Фантастика', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_fantastic_32.svg' },
    { title: 'Мелодрамы', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_melodrama_32.svg' },
    { title: 'Детективы', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_detective_32.svg' },
    { title: 'Приключения', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_adventure_32.svg' },
];

export default function SearchNew() {
    const [query, setQuery] = React.useState('');
    const [playing, setPlaying] = React.useState(true);
    const [category, setCategory] = React.useState(0);
    const [history, setHistory] = React.useState(['Одни из нас', 'Пингвин', 'Комедии 2024']);
    const hasQuery = query.trim().length > 0;
    const tabs = categories.map((item, index) => ({ ...item, status: index === category ? ('selected' as const) : ('idle' as const) }));

    return <div className="relative isolate flex min-h-dvh flex-col overflow-clip bg-surface-base-page">
        <div className="sticky top-0 z-20 shrink-0">
            <StatusBar layout="compact" imageSrc={backgroundImage}/>
        </div>
        <main className="flex min-w-0 flex-1 flex-col pb-11">
            <Section spacingTop={2} spacingBottom={4}>
                <Input rounding="pill" value={query} onChange={setQuery} placeholder="Фильмы, сериалы, актёры" ariaLabel="Поиск" hasLeftSide leftSideType="icon" leftSide={<Icon name="search" size={20}/>}/>
            </Section>
            <CategoryTabs items={tabs} onItemClick={setCategory} spacingBottom={6}/>
            {hasQuery ? <Section spacingTop={0} spacingBottom={8} gap="Small">
                <BlockHeader header="Результаты" size="elsys" composition="tebhat" arrowMode="none"/>
                <div className="grid grid-cols-3 gap-2">
                    {posters.map((poster, index) => <SlimPosterBlock key={index} type="poster" posterImage={poster.src} title={poster.title} subtitle={poster.subtitle} scalable/>)}
                </div>
            </Section> : <>
                <PopularFilters header="Популярные запросы" items={[{ label: 'Новинки' }, { label: 'В подписке' }, { label: 'С субтитрами' }, { label: 'Можно скачать' }]} spacingBottom={8}/>
                <GenresFilter header="Жанры" genres={genres} spacingBottom={8}/>
                {history.length > 0 && <Section spacingTop={0} spacingBottom={8} gap="Joined">
                    <BlockHeader header="Недавние запросы" size="elsys" composition="tebhat" arrowMode="none"/>
                    {history.map((item, index) => <Cell key={item} title={item} size="medium" leftSideType="icon" iconSize={20} leftSide={<Icon name="clock" size={20}/>} trailingView={<button type="button" aria-label="Удалить запрос" className="flex border-0 bg-transparent p-0 cursor-pointer" onClick={() => setHistory(history.filter((_, i) => i !== index))}><Icon name="close_circle" size={12} bg="dark"/></button>} hasDivider={index < history.length - 1}/>)}
                </Section>}
                <PosterShelf header="Часто ищут" posters={posters.slice(0, 6).map(poster => ({ imageSrc: poster.src, alt: poster.title, ageValue: '16+' as const }))} spacingBottom={8}/>
            </>}
        </main>
        <div className="sticky bottom-0 z-10 shrink-0">
            <TabBarApp variant="withPlayer" activeIndex={1} parentBottomPadding={0} player={{
            title: 'Часть 1',
            subtitle: 'Тени тевтонов',
            imageSrc: '/api/v0/assets/by-global-id/gid_asset_720f31ac4dfe4ebeb5fcd328ef81ba71/content',
            playing,
            progress: 50,
            onPlayingChange: setPlaying,
        }} hrefs={['./home', undefined, undefined, './my', './profile_new']}/>
        </div>
    </div>;
}
