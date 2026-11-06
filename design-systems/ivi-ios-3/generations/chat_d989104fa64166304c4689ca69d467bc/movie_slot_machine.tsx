import React, { useMemo, useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { CandidateMovieSlotMachine } from './components/CandidateMovieSlotMachine';

type Film = { imageSrc: string; title: string; meta: string; rating: number };
type Genre = 'comedy' | 'horror' | 'drama' | 'scifi';

const FILMS: Record<Genre, Film[]> = {
    comedy: [
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_12defe962c46477fb62161e0d14c269a/content', title: 'Лысый нянь', meta: '2005 · Комедия · 1 ч 35 мин', rating: 7.2 },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_49e74f5056534c37a4b507632c2cbb27/content', title: 'Ирония судьбы', meta: '1975 · Комедия · 3 ч 4 мин', rating: 8.3 },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_3206ff3bf2fe4c9b9a9029b8885c5e7c/content', title: 'Великий диктатор', meta: '1940 · Комедия · 2 ч 5 мин', rating: 8.4 },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_4b22f27f54964f00bbb1f2badc3073dd/content', title: 'Я худею', meta: '2018 · Комедия · 1 ч 40 мин', rating: 6.9 },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_cd412f3d6c6c4c39beaa46bc7d0adc5a/content', title: 'По-братски', meta: '2021 · Комедия · 1 ч 36 мин', rating: 6.8 },
    ],
    horror: [
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ed9ca5a861a74c56ac9d4e67a97c0de4/content', title: 'Субстанция', meta: '2024 · Ужасы · 2 ч 21 мин', rating: 7.5 },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_e38ad211502f49a8b664fd3e95bcc92a/content', title: 'Одни из нас', meta: '2023 · Ужасы · 1 сезон', rating: 8.4 },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_5eb9a322931d4fccaf4ef060eaa00c7b/content', title: 'Идеальная грусть', meta: '1997 · Триллер · 1 ч 21 мин', rating: 8.0 },
    ],
    drama: [
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content', title: 'Зелёная миля', meta: '1999 · Драма · 3 ч 9 мин', rating: 9.1 },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_656c50a3a8974c7290824febe0802ae1/content', title: 'Общество мёртвых поэтов', meta: '1989 · Драма · 2 ч 8 мин', rating: 8.3 },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_a971b0d26fcb45c69e7091e7213232d0/content', title: 'Оппенгеймер', meta: '2023 · Драма · 3 ч', rating: 8.2 },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_76a5ee6cfe50402fa0231a327022bcce/content', title: 'Леон', meta: '1994 · Драма · 2 ч 13 мин', rating: 8.7 },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_f6a06c08f2444efaa8614aee6816ca46/content', title: 'Непохищенная невеста', meta: '1995 · Мелодрама · 3 ч 9 мин', rating: 7.9 },
    ],
    scifi: [
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content', title: 'Интерстеллар', meta: '2014 · Фантастика · 2 ч 49 мин', rating: 8.6 },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_f1ca236c140e45339165e50a5b9feccc/content', title: 'Фоллаут', meta: '2024 · Фантастика · 1 сезон', rating: 8.1 },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_e2f5791b9ee84dc2922b8c4d58506dfb/content', title: 'Всё везде и сразу', meta: '2022 · Фантастика · 2 ч 19 мин', rating: 7.8 },
    ],
};

const GENRES: { title: string; key: Genre | 'all' }[] = [
    { title: 'Все', key: 'all' },
    { title: 'Комедии', key: 'comedy' },
    { title: 'Ужасы', key: 'horror' },
    { title: 'Драмы', key: 'drama' },
    { title: 'Фантастика', key: 'scifi' },
];

export default function MovieSlotMachine() {
    const [genreIndex, setGenreIndex] = useState(0);
    const [watched, setWatched] = useState<string | null>(null);

    const films = useMemo(() => {
        const key = GENRES[genreIndex].key;
        if (key === 'all') return [...FILMS.comedy, ...FILMS.horror, ...FILMS.drama, ...FILMS.scifi];
        return FILMS[key];
    }, [genreIndex]);

    const items = GENRES.map((genre, index) => ({
        label: genre.title,
        status: index === genreIndex ? ('selected' as const) : ('idle' as const),
    }));

    return (
        <>
            <Sticky side="top" stackChildren={false}>
                <Navbar showStatusBar showBackButton showTitle title="Кинорулетка" onBackClick={() => setWatched(null)} />
            </Sticky>
            <CategoryTabs items={items} onItemClick={(index) => setGenreIndex(index)} spacingTop={2} spacingBottom={2} />
            <CandidateMovieSlotMachine
                films={films}
                title={watched ? `Приятного просмотра: ${watched}` : 'Что посмотреть сегодня?'}
                spinLabel="Крутить"
                watchLabel="Смотреть"
                onResult={() => setWatched(null)}
                onWatch={(film) => setWatched(film.title)}
                spacingTop={4}
                spacingBottom={8}
            />
        </>
    );
}

export { MovieSlotMachine };
