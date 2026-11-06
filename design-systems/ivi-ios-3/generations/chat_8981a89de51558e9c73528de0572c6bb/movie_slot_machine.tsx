import { Navbar } from '@ds/components/Navbar';
import { PosterShelf } from '@ds/components/PosterShelf';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateMovieSlotMachine } from './components/CandidateMovieSlotMachine';

/**
 * ## Page: Кино-автомат
 *
 * Три барабана с постерами крутятся и останавливаются на одном фильме; затем можно запустить просмотр.
 * Ниже — одна полка «Уже выпадало».
 */
function MovieSlotMachineScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showTitle title="Кино-автомат" />
            </Sticky>
            <CandidateMovieSlotMachine
                spinDurationMs={1600}
                staggerMs={450}
                spinLabel="Крутить"
                respinLabel="Крутить ещё"
                watchLabel="Смотреть"
                spacingTop={2}
                spacingBottom={6}
            />
            <PosterShelf
                header="Уже выпадало"
                spacingTop={2}
                spacingBottom={8}
                posters={[
                    { title: 'Дюна: Часть вторая', imageSrc: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content' },
                    { title: 'Матрица', imageSrc: '/api/v0/assets/by-global-id/gid_asset_7f8d882c51b142e98e2e381a79429cb4/content' },
                    { title: 'Фоллаут', imageSrc: '/api/v0/assets/by-global-id/gid_asset_c9b1c0f6167e42fea51c37e119ea2d94/content' },
                    { title: 'Пингвин', imageSrc: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content' },
                    { title: 'Белый лотос', imageSrc: '/api/v0/assets/by-global-id/gid_asset_af82ae4a5abd47f4a81d010182a6d66b/content' },
                ]}
            />
            <Sticky side="bottom">
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
}

export { MovieSlotMachineScreen };
