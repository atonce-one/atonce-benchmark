import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateMovieSlotMachine } from './components/CandidateMovieSlotMachine';

/**
 * ## Page: Movie slot machine
 *
 * Игровой способ выбрать фильм на вечер: три барабана с постерами, кнопка «Крутить»,
 * после остановки — выпавший фильм, строка метаданных и кнопка «Смотреть».
 */
function MovieSlotMachineScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Что посмотреть?" />
            </Sticky>

            <CandidateMovieSlotMachine
                header=""
                hint="Нажмите «Крутить» — автомат выберет фильм за вас"
                spinLabel="Крутить"
                watchLabel="Смотреть"
                spacingTop={4}
                spacingBottom={6}
                titles={[
                    { title: 'Интерстеллар', meta: '2014 · Фантастика · 16+', imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content' },
                    { title: 'Семь', meta: '1995 · Триллер · 18+', imageSrc: '/api/v0/assets/by-global-id/gid_asset_055faf979378422d9239aa0f9d4ce343/content' },
                    { title: 'Всё везде и сразу', meta: '2022 · Комедия · 18+', imageSrc: '/api/v0/assets/by-global-id/gid_asset_e2f5791b9ee84dc2922b8c4d58506dfb/content' },
                    { title: 'Зелёная миля', meta: '1999 · Драма · 16+', imageSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content' },
                    { title: 'Проект «Аве Мария»', meta: '2026 · Фантастика · 12+', imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content' },
                    { title: 'Рай и ад', meta: '1963 · Детектив · 16+', imageSrc: '/api/v0/assets/by-global-id/gid_asset_a92f837c07bc464285460eb0cbbd4c1c/content' },
                    { title: 'Тёмный рыцарь', meta: '2008 · Боевик · 16+', imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content' },
                    { title: 'Т-34', meta: '2018 · Военный · 12+', imageSrc: '/api/v0/assets/by-global-id/gid_asset_96f34b25c8ce4f6fa9785506e0262242/content' },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { MovieSlotMachineScreen };
