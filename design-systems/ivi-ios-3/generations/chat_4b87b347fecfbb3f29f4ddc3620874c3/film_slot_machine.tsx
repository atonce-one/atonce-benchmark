import React, { useMemo, useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateFilmSlotMachine } from './components/CandidateFilmSlotMachine';

type Genre = 'all' | 'comedy' | 'thriller' | 'drama';

type PoolFilm = {
    imageSrc: string;
    title: string;
    meta: string;
    genre: Genre;
};

const FILMS: PoolFilm[] = [
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_c26d31770cd340449f7fcf0788001aa8/content', title: '1+1', meta: '2011 · Комедия · 8,8', genre: 'comedy' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_49e74f5056534c37a4b507632c2cbb27/content', title: 'Ирония судьбы, или С лёгким паром!', meta: '1975 · Комедия · 8,2', genre: 'comedy' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_3206ff3bf2fe4c9b9a9029b8885c5e7c/content', title: 'Великий диктатор', meta: '1940 · Комедия · 8,3', genre: 'comedy' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_a92f837c07bc464285460eb0cbbd4c1c/content', title: 'Рай и ад', meta: '1963 · Триллер · 8,2', genre: 'thriller' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_cc511716444a4da3a83a23b7822d7d5f/content', title: 'Паразиты', meta: '2019 · Триллер · 8,0', genre: 'thriller' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_247bbac09800461ca17342ca6e2bdcf5/content', title: 'Американская история Икс', meta: '1998 · Драма · 8,5', genre: 'drama' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_29aaf4e1a98a4eed91df879bd850348c/content', title: 'Пролетая над гнездом кукушки', meta: '1975 · Драма · 8,7', genre: 'drama' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_656c50a3a8974c7290824febe0802ae1/content', title: 'Общество мёртвых поэтов', meta: '1989 · Драма · 8,3', genre: 'drama' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_e2c072fe32ba4a1c8d104c90aed539c1/content', title: 'Чудо в камере №7', meta: '2019 · Драма · 8,2', genre: 'drama' },
];

const GENRES: Genre[] = ['all', 'comedy', 'thriller', 'drama'];

export default function FilmSlotMachineScreen() {
    const [genreIndex, setGenreIndex] = useState(0);
    const genre = GENRES[genreIndex] ?? 'all';

    const films = useMemo(
        () =>
            FILMS.filter((film) => genre === 'all' || film.genre === genre).map((film) => ({
                imageSrc: film.imageSrc,
                title: film.title,
                meta: film.meta,
            })),
        [genre],
    );

    return (
        <>
            <Sticky side="top" stackChildren={false}>
                <Navbar showStatusBar size="large" style="trugu" showTitle showBackButton={false} title="Что посмотреть?" surface="opaque" />
            </Sticky>
            <CategoryTabs
                variant="subscription"
                items={[
                    { label: 'Все', status: genreIndex === 0 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Комедии', status: genreIndex === 1 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Триллеры', status: genreIndex === 2 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Драмы', status: genreIndex === 3 ? 'selected' : 'idle', showIcon: false },
                ]}
                onItemClick={(index) => setGenreIndex(index)}
            />
            <CandidateFilmSlotMachine key={genre} films={films} spinLabel="Крутить" watchLabel="Смотреть" />
            <Sticky side="bottom" stackChildren={false}>
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
}

export { FilmSlotMachineScreen };
