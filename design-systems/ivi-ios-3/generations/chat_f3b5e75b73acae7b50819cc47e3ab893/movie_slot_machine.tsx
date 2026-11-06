import { Navbar } from '@ds/components/Navbar';
import { PosterShelf } from '@ds/components/PosterShelf';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateMovieSlotMachine } from './components/CandidateMovieSlotMachine';

const REEL_FILMS = [
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_055faf979378422d9239aa0f9d4ce343/content', title: 'Семь', meta: '1995 · Триллер · 2 ч 7 мин · 18+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_d10c175f73114dc6a8a843d2a7728761/content', title: 'Психо', meta: '1960 · Ужасы · 1 ч 49 мин · 16+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_748c6a6a9352488b80cde44ac0bcef2f/content', title: 'Окно во двор', meta: '1954 · Детектив · 1 ч 52 мин · 12+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content', title: 'Новый кинотеатр «Парадизо»', meta: '1988 · Драма · 2 ч 35 мин · 12+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_03f7c7a25a4b41198022676d3c1677ac/content', title: 'Однажды на Диком Западе', meta: '1968 · Вестерн · 2 ч 45 мин · 16+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_a92f837c07bc464285460eb0cbbd4c1c/content', title: 'Рай и ад', meta: '1963 · Криминал · 2 ч 23 мин · 16+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_3206ff3bf2fe4c9b9a9029b8885c5e7c/content', title: 'Великий диктатор', meta: '1940 · Комедия · 2 ч 5 мин · 12+' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_7f2b3f919a80408d8718a098da14edec/content', title: 'Курьер', meta: '1986 · Комедия · 1 ч 28 мин · 12+' },
];

function MovieSlotMachineScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showTitle showBackButton={false} title="Что посмотреть?" />
            </Sticky>

            <CandidateMovieSlotMachine films={REEL_FILMS} title="Фильм на вечер" spinDuration={2400} />

            <PosterShelf
                header="Выпадало раньше"
                posters={[
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content', ageValue: '16+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content', ageValue: '16+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_911a9bf932084f38b0976a46dc4f0581/content', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content', ageValue: '16+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_680b47003b9b46c1a373a9f6dcd831fe/content', ageValue: '12+' },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export default MovieSlotMachineScreen;
export { MovieSlotMachineScreen };
