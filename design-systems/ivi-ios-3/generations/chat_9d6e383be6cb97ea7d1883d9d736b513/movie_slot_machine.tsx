import React, { useMemo, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateSlotMachine } from './components/CandidateSlotMachine';

type Poster = { imageSrc: string; title: string; meta: string; rating: number };

const COMEDIES: Poster[] = [
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content', title: 'Барби', meta: '2023 · Комедия', rating: 7.1 },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content', title: 'Всё везде и сразу', meta: '2022 · Комедия', rating: 7.8 },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content', title: 'Бедные-несчастные', meta: '2023 · Комедия', rating: 7.6 },
];

const THRILLERS: Poster[] = [
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_262b72fd435c44c19e373b9702bbf046/content', title: 'Паразиты', meta: '2019 · Триллер', rating: 8.0 },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content', title: 'Пингвин', meta: '2024 · Триллер', rating: 8.3 },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content', title: 'Оппенгеймер', meta: '2023 · Триллер', rating: 8.4 },
];

const CARTOONS: Poster[] = [
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_7fa2627ea93c49739107139afe1fbb5b/content', title: 'Бобр добр', meta: '2024 · Мультфильм', rating: 7.4 },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_8f8f01c890dc4af88792f8ea991c6909/content', title: 'Маша и Медведь', meta: '2009 · Мультфильм', rating: 8.2 },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_5de7d62679394bb29c3775835a214eda/content', title: 'Три богатыря. Ни дня без подвига', meta: '2023 · Мультфильм', rating: 7.0 },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_aefe42d1d5e94de99723408779cc4556/content', title: 'Гриззи и лемминги', meta: '2016 · Мультфильм', rating: 7.5 },
];

const GENRES = ['Любой', 'Комедии', 'Триллеры', 'Мультфильмы'];

export default function MovieSlotMachineScreen() {
    const [genre, setGenre] = useState(0);
    const [tab, setTab] = useState(0);

    const posters = useMemo<Poster[]>(() => {
        if (genre === 1) return COMEDIES;
        if (genre === 2) return THRILLERS;
        if (genre === 3) return CARTOONS;
        return [COMEDIES[0], THRILLERS[0], CARTOONS[0], COMEDIES[1], THRILLERS[1], CARTOONS[1], THRILLERS[2], CARTOONS[2]];
    }, [genre]);

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Что посмотреть?" onBackClick={() => window.history.back()} />
            </Sticky>
            <CategoryTabs
                spacingTop={2}
                spacingBottom={4}
                items={GENRES.map((label, index) => ({
                    label,
                    status: index === genre ? 'selected' : 'idle',
                    showIcon: false,
                }))}
                onItemClick={setGenre}
            />
            <CandidateSlotMachine posters={posters} spinLabel="Крутить" watchLabel="Смотреть" jackpotLabel="Джекпот!" />
            <Sticky side="bottom">
                <TabBarApp activeIndex={tab} onItemClick={setTab} />
            </Sticky>
        </>
    );
}

export { MovieSlotMachineScreen };
