import React, { useMemo, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateSlotMachine } from './components/CandidateSlotMachine';
import type { SlotMachineMovie } from './components/CandidateSlotMachine';

const COMEDIES: SlotMachineMovie[] = [
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_49e74f5056534c37a4b507632c2cbb27/content',
        title: 'Ирония судьбы, или С лёгким паром!',
        meta: '1975 · Комедия · 3\u00A0ч 4\u00A0мин',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_12defe962c46477fb62161e0d14c269a/content',
        title: 'Лысый нянь',
        meta: '2010 · Комедия · 1\u00A0ч 39\u00A0мин',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c26d31770cd340449f7fcf0788001aa8/content',
        title: '1+1',
        meta: '2011 · Комедия · 1\u00A0ч 52\u00A0мин',
    },
];

const HORRORS: SlotMachineMovie[] = [
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d10c175f73114dc6a8a843d2a7728761/content',
        title: 'Психо',
        meta: '1960 · Ужасы · 1\u00A0ч 49\u00A0мин',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_055faf979378422d9239aa0f9d4ce343/content',
        title: 'Семь',
        meta: '1995 · Триллер · 2\u00A0ч 7\u00A0мин',
    },
];

const DRAMAS: SlotMachineMovie[] = [
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b1d07e3d7e9d4e39817ba6505cf806e7/content',
        title: 'Список Шиндлера',
        meta: '1993 · Драма · 3\u00A0ч 15\u00A0мин',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c310f7f9fa364a27add3cc02e39fd6d2/content',
        title: 'Одержимость',
        meta: '2014 · Драма · 1\u00A0ч 47\u00A0мин',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_fa4bf8260c4b4ea2b0b5bb34ccb4474f/content',
        title: 'Пианист',
        meta: '2002 · Драма · 2\u00A0ч 30\u00A0мин',
    },
];

export default function MovieSlotMachineScreen() {
    const [genre, setGenre] = useState(0);
    const [picked, setPicked] = useState<SlotMachineMovie | null>(null);

    const posters = useMemo<SlotMachineMovie[]>(() => {
        if (genre === 1) return COMEDIES;
        if (genre === 2) return HORRORS;
        if (genre === 3) return DRAMAS;
        return [...COMEDIES, ...HORRORS, ...DRAMAS];
    }, [genre]);

    const handleGenre = (index: number) => {
        setGenre(index);
        setPicked(null);
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Кино-автомат" surface="opaque" />
            </Sticky>
            <CategoryTabs
                spacingTop={2}
                onItemClick={handleGenre}
                items={[
                    { label: 'Все', status: genre === 0 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Комедии', status: genre === 1 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Ужасы', status: genre === 2 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Драмы', status: genre === 3 ? 'selected' : 'idle', showIcon: false },
                ]}
            />
            <CandidateSlotMachine
                key={genre}
                posters={posters}
                spinLabel="Крутить"
                resultLabel={picked ? 'Выпал фильм' : 'Фильм на вечер'}
                watchLabel="Смотреть"
                jackpotLabel="Джекпот"
                spacingTop={4}
                onSpin={() => setPicked(null)}
                onResult={(movie) => setPicked(movie)}
                onWatch={(movie) => setPicked(movie)}
            />
            <Sticky side="bottom">
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
}

export { MovieSlotMachineScreen };
