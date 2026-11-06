import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sheet } from '@ds/components/Sheet';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateDistrictTrendMap } from './components/CandidateDistrictTrendMap';
import { CandidateTrendingTopList } from './components/CandidateTrendingTopList';

type ListItems = NonNullable<React.ComponentProps<typeof CandidateTrendingTopList>['items']>;
type ListItem = ListItems[number];
type Kind = 'Film' | 'Series';
type Entry = { item: ListItem; kind: Kind };

const P_HOLOP = '/api/v0/assets/by-global-id/gid_asset_13bd20bbeb764cf3854e8f88da9abfb2/content';
const P_SLOVO = '/api/v0/assets/by-global-id/gid_asset_cd412f3d6c6c4c39beaa46bc7d0adc5a/content';
const P_MASTER = '/api/v0/assets/by-global-id/gid_asset_4905b950e8924637912db015728d8d38/content';
const P_PODROSTKI = '/api/v0/assets/by-global-id/gid_asset_d1a52714d62a46e99777a5fc83f89707/content';
const P_KORABL = '/api/v0/assets/by-global-id/gid_asset_0b0d71f8cae84cbcba1abb36737877cc/content';
const P_PACIENT = '/api/v0/assets/by-global-id/gid_asset_63d2ddf37a0348a5a96ed1e79a8defdd/content';
const P_CHEBURASHKA = '/api/v0/assets/by-global-id/gid_asset_4b22f27f54964f00bbb1f2badc3073dd/content';
const P_FISHER = '/api/v0/assets/by-global-id/gid_asset_4ee88d9bfb2a4e9cbe9105045302e392/content';
const P_BREMEN = '/api/v0/assets/by-global-id/gid_asset_5f69e4166aa44fef9591737f6e0b25fb/content';
const P_TERRITORIYA = '/api/v0/assets/by-global-id/gid_asset_dc79ae81df764ea6b31618409783b578/content';

function TrendingNearYou() {
    const [period, setPeriod] = useState<'today' | 'week'>('today');
    const [kind, setKind] = useState<'all' | 'films' | 'series'>('all');
    const [selectedDistrict, setSelectedDistrict] = useState<string>('');

    const noop = () => {};

    const cityToday: Entry[] = [
        { kind: 'Film', item: { title: 'Холоп 2', meta: '2024 · Film · Comedy', imageSrc: P_HOLOP, change: 'up', changeValue: 2 } },
        { kind: 'Series', item: { title: 'Слово пацана', meta: '2023 · Series · Drama', imageSrc: P_SLOVO, change: 'none' } },
        { kind: 'Film', item: { title: 'Мастер и Маргарита', meta: '2024 · Film · Drama', imageSrc: P_MASTER, change: 'down', changeValue: 1 } },
        { kind: 'Series', item: { title: 'Трудные подростки', meta: '2024 · Series · Drama', imageSrc: P_PODROSTKI, change: 'new' } },
        { kind: 'Film', item: { title: 'Летучий корабль', meta: '2024 · Film · Family', imageSrc: P_KORABL, change: 'up', changeValue: 3 } },
        { kind: 'Series', item: { title: 'Нулевой пациент', meta: '2022 · Series · Drama', imageSrc: P_PACIENT, change: 'down', changeValue: 2 } },
        { kind: 'Film', item: { title: 'Чебурашка', meta: '2023 · Film · Family', imageSrc: P_CHEBURASHKA, change: 'down', changeValue: 1 } },
        { kind: 'Series', item: { title: 'Фишер', meta: '2023 · Series · Thriller', imageSrc: P_FISHER, change: 'up', changeValue: 1 } },
        { kind: 'Film', item: { title: 'Бременские музыканты', meta: '2024 · Film · Musical', imageSrc: P_BREMEN, change: 'new' } },
        { kind: 'Series', item: { title: 'Территория', meta: '2023 · Series · Drama', imageSrc: P_TERRITORIYA, change: 'down', changeValue: 3 } },
    ];

    const cityWeek: Entry[] = [
        { kind: 'Series', item: { title: 'Слово пацана', meta: '2023 · Series · Drama', imageSrc: P_SLOVO, change: 'up', changeValue: 1 } },
        { kind: 'Film', item: { title: 'Мастер и Маргарита', meta: '2024 · Film · Drama', imageSrc: P_MASTER, change: 'up', changeValue: 1 } },
        { kind: 'Film', item: { title: 'Холоп 2', meta: '2024 · Film · Comedy', imageSrc: P_HOLOP, change: 'down', changeValue: 2 } },
        { kind: 'Film', item: { title: 'Чебурашка', meta: '2023 · Film · Family', imageSrc: P_CHEBURASHKA, change: 'none' } },
        { kind: 'Series', item: { title: 'Нулевой пациент', meta: '2022 · Series · Drama', imageSrc: P_PACIENT, change: 'up', changeValue: 2 } },
        { kind: 'Series', item: { title: 'Трудные подростки', meta: '2024 · Series · Drama', imageSrc: P_PODROSTKI, change: 'new' } },
        { kind: 'Film', item: { title: 'Летучий корабль', meta: '2024 · Film · Family', imageSrc: P_KORABL, change: 'down', changeValue: 1 } },
        { kind: 'Series', item: { title: 'Территория', meta: '2023 · Series · Drama', imageSrc: P_TERRITORIYA, change: 'none' } },
        { kind: 'Series', item: { title: 'Фишер', meta: '2023 · Series · Thriller', imageSrc: P_FISHER, change: 'down', changeValue: 2 } },
        { kind: 'Film', item: { title: 'Бременские музыканты', meta: '2024 · Film · Musical', imageSrc: P_BREMEN, change: 'new' } },
    ];

    const districtToday: Entry[] = [
        { kind: 'Film', item: { title: 'Мастер и Маргарита', meta: '2024 · Film · Drama', imageSrc: P_MASTER, change: 'up', changeValue: 1 } },
        { kind: 'Series', item: { title: 'Трудные подростки', meta: '2024 · Series · Drama', imageSrc: P_PODROSTKI, change: 'new' } },
        { kind: 'Film', item: { title: 'Холоп 2', meta: '2024 · Film · Comedy', imageSrc: P_HOLOP, change: 'down', changeValue: 1 } },
        { kind: 'Series', item: { title: 'Фишер', meta: '2023 · Series · Thriller', imageSrc: P_FISHER, change: 'up', changeValue: 4 } },
        { kind: 'Series', item: { title: 'Слово пацана', meta: '2023 · Series · Drama', imageSrc: P_SLOVO, change: 'down', changeValue: 2 } },
        { kind: 'Film', item: { title: 'Летучий корабль', meta: '2024 · Film · Family', imageSrc: P_KORABL, change: 'none' } },
        { kind: 'Film', item: { title: 'Чебурашка', meta: '2023 · Film · Family', imageSrc: P_CHEBURASHKA, change: 'up', changeValue: 2 } },
    ];

    const districtWeek: Entry[] = [
        { kind: 'Film', item: { title: 'Мастер и Маргарита', meta: '2024 · Film · Drama', imageSrc: P_MASTER, change: 'none' } },
        { kind: 'Series', item: { title: 'Слово пацана', meta: '2023 · Series · Drama', imageSrc: P_SLOVO, change: 'up', changeValue: 3 } },
        { kind: 'Series', item: { title: 'Фишер', meta: '2023 · Series · Thriller', imageSrc: P_FISHER, change: 'up', changeValue: 1 } },
        { kind: 'Film', item: { title: 'Холоп 2', meta: '2024 · Film · Comedy', imageSrc: P_HOLOP, change: 'down', changeValue: 2 } },
        { kind: 'Series', item: { title: 'Трудные подростки', meta: '2024 · Series · Drama', imageSrc: P_PODROSTKI, change: 'new' } },
        { kind: 'Film', item: { title: 'Бременские музыканты', meta: '2024 · Film · Musical', imageSrc: P_BREMEN, change: 'new' } },
        { kind: 'Film', item: { title: 'Чебурашка', meta: '2023 · Film · Family', imageSrc: P_CHEBURASHKA, change: 'down', changeValue: 1 } },
    ];

    const isDistrict = selectedDistrict !== '';
    const source = isDistrict ? (period === 'today' ? districtToday : districtWeek) : period === 'today' ? cityToday : cityWeek;
    const filtered = source.filter((entry) =>
        kind === 'all' ? true : kind === 'films' ? entry.kind === 'Film' : entry.kind === 'Series',
    );
    const items: ListItems = filtered.slice(0, isDistrict ? 5 : 10).map((entry) => ({ ...entry.item, onClick: noop }));

    const kindLabel = kind === 'films' ? 'films' : kind === 'series' ? 'series' : '';
    const cityTitle = kind === 'all' ? 'Top 10 in Moscow' : `Top ${kindLabel} in Moscow`;
    const districtTitle = kind === 'all' ? 'Top in Khamovniki' : `Top ${kindLabel} in Khamovniki`;

    const handleChip = (index: number) => {
        if (index === 0) setPeriod('today');
        if (index === 1) setPeriod('week');
        if (index === 2) setKind(kind === 'films' ? 'all' : 'films');
        if (index === 3) setKind(kind === 'series' ? 'all' : 'series');
    };

    return (
        <>
            <Sticky side="top" disableBodyPadding stackChildren={false}>
                <Navbar
                    surface="transparent"
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Trending near you"
                    onBackClick={noop}
                />
            </Sticky>
            <Sheet
                top={
                    <CandidateDistrictTrendMap
                        height={460}
                        zoom={11}
                        center={[37.6176, 55.7558]}
                        ariaLabel="Trending near you, Moscow"
                        selectedDistrictId={selectedDistrict}
                        onChange={(id) => {
                            if (id === null) setSelectedDistrict('');
                            if (id === 'khamovniki') setSelectedDistrict(id);
                        }}
                        districts={[
                            { id: 'khamovniki', name: 'Khamovniki', title: 'Мастер и Маргарита', imageSrc: P_MASTER, coordinates: [37.5704, 55.729] },
                            { id: 'arbat', name: 'Arbat', title: 'Слово пацана', imageSrc: P_SLOVO, coordinates: [37.5916, 55.7494] },
                            { id: 'basmanny', name: 'Basmanny', title: 'Холоп 2', imageSrc: P_HOLOP, coordinates: [37.6629, 55.765] },
                            { id: 'presnensky', name: 'Presnensky', title: 'Трудные подростки', imageSrc: P_PODROSTKI, coordinates: [37.556, 55.7617] },
                            { id: 'zamoskvorechye', name: 'Zamoskvorechye', title: 'Летучий корабль', imageSrc: P_KORABL, coordinates: [37.6312, 55.7356] },
                            { id: 'tverskoy', name: 'Tverskoy', title: 'Фишер', imageSrc: P_FISHER, coordinates: [37.6078, 55.7704] },
                        ]}
                    />
                }
            >
                <CategoryTabs
                    variant="subscription"
                    spacingBottom={4}
                    onItemClick={handleChip}
                    items={[
                        { label: 'Today', showIcon: false, status: period === 'today' ? 'selected' : 'idle' },
                        { label: 'This week', showIcon: false, status: period === 'week' ? 'selected' : 'idle' },
                        { label: 'Films', showIcon: false, status: kind === 'films' ? 'selected' : 'idle' },
                        { label: 'Series', showIcon: false, status: kind === 'series' ? 'selected' : 'idle' },
                    ]}
                />
                {isDistrict ? (
                    <CandidateTrendingTopList
                        title={districtTitle}
                        showReset
                        resetAriaLabel="Show the whole city"
                        onReset={() => setSelectedDistrict('')}
                        items={items}
                        onItemClick={noop}
                    />
                ) : (
                    <CandidateTrendingTopList title={cityTitle} items={items} onItemClick={noop} />
                )}
            </Sheet>
            <Sticky side="bottom" disableBodyPadding stackChildren={false}>
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
}

export { TrendingNearYou };
