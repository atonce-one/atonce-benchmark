import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateMovieSlotMachine } from './components/CandidateMovieSlotMachine';

type SlotMovie = { id: string; title: string; meta: string; posterSrc: string };

/**
 * ## Page: Игровой автомат фильмов
 *
 * Три барабана с постерами, кнопка «Крутить»; после остановки — выпавший фильм и кнопка «Смотреть».
 */
export default function MovieSlotMachineScreen() {
    const [lastResult, setLastResult] = useState<SlotMovie | null>(null);
    const [watching, setWatching] = useState<SlotMovie | null>(null);

    return (
        <>
            <Sticky side="top" stackChildren={false}>
                <Navbar showStatusBar showTitle title="Что посмотреть?" surface="opaque" />
            </Sticky>
            <CandidateMovieSlotMachine
                spacingTop={4}
                spacingBottom={6}
                hintText={lastResult ? `В прошлый раз выпал «${lastResult.title}»` : 'Три барабана — один фильм на вечер'}
                spinLabel="Крутить"
                spinAgainLabel="Крутить ещё"
                watchLabel={watching ? 'Открываем…' : 'Смотреть'}
                onResult={(movie) => {
                    setLastResult(movie);
                    setWatching(null);
                }}
                onWatch={(movie) => setWatching(movie)}
                movies={[
                    {
                        id: 'intouchables',
                        title: '1+1',
                        meta: '2011 · Комедия · 1 ч 52 мин',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_c26d31770cd340449f7fcf0788001aa8/content',
                    },
                    {
                        id: 'se7en',
                        title: 'Семь',
                        meta: '1995 · Триллер · 2 ч 7 мин',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_055faf979378422d9239aa0f9d4ce343/content',
                    },
                    {
                        id: 'cinema-paradiso',
                        title: 'Новый кинотеатр «Парадизо»',
                        meta: '1988 · Драма · 2 ч 35 мин',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content',
                    },
                    {
                        id: 'once-upon-america',
                        title: 'Однажды в Америке',
                        meta: '1984 · Криминал · 3 ч 49 мин',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_9a3f7e7c8a64425082715b9e854e05f0/content',
                    },
                    {
                        id: 'high-and-low',
                        title: 'Рай и ад',
                        meta: '1963 · Детектив · 2 ч 23 мин',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_a92f837c07bc464285460eb0cbbd4c1c/content',
                    },
                    {
                        id: 'city-lights',
                        title: 'Огни большого города',
                        meta: '1931 · Мелодрама · 1 ч 27 мин',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_d7a76771de654e90ba4cda0aedbd099a/content',
                    },
                    {
                        id: 'everything-everywhere',
                        title: 'Всё везде и сразу',
                        meta: '2022 · Фантастика · 2 ч 19 мин',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_e2f5791b9ee84dc2922b8c4d58506dfb/content',
                    },
                ]}
            />
            <Sticky side="bottom" stackChildren={false}>
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
}

export { MovieSlotMachineScreen };
