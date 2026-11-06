import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CandidateSplashPosterWall } from './components/CandidateSplashPosterWall';

const COLUMNS = [
    [
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content', alt: 'Интерстеллар' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content', alt: 'Тёмный рыцарь' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_12defe962c46477fb62161e0d14c269a/content', alt: 'Лысый нянь' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_911a9bf932084f38b0976a46dc4f0581/content', alt: 'Крёстный отец' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content', alt: 'Зелёная миля' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content', alt: 'Супер Марио: Галактическое кино' },
    ],
    [
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_76084a5936cd436aaf43db96c2210a65/content', alt: 'Властелин колец: Братство кольца' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_c32637e936b542769f81514dae6f2549/content', alt: 'Мстители: Финал' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_e2f5791b9ee84dc2922b8c4d58506dfb/content', alt: 'Всё везде и сразу' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_5f69e4166aa44fef9591737f6e0b25fb/content', alt: 'Жёлтый глаз тигра' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_680b47003b9b46c1a373a9f6dcd831fe/content', alt: 'Твоё имя' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_96f34b25c8ce4f6fa9785506e0262242/content', alt: 'Т-34' },
    ],
    [
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_6615f8d817344691b4eb1be6a4a6604e/content', alt: 'Золотое дно' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_192a4ad4ad004ab28cf06d9f0fed6580/content', alt: 'Ронин' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content', alt: 'Супер Марио: Галактическое кино' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content', alt: 'Интерстеллар' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_12defe962c46477fb62161e0d14c269a/content', alt: 'Лысый нянь' },
        { imageSrc: '/api/v0/assets/by-global-id/gid_asset_c32637e936b542769f81514dae6f2549/content', alt: 'Мстители: Финал' },
    ],
];

const SplashV2 = () => (
    <>
        <Sticky side="top" disableBodyPadding stackChildren={false}>
            <Navbar showStatusBar showNavigation={false} surface="transparent" />
        </Sticky>
        <CandidateSplashPosterWall
            columns={COLUMNS}
            slogan={'Кино и сериалы,\nкоторые вы полюбите'}
            logoSrc="/api/v0/assets/by-global-id/gid_asset_f8db2583a67f41c6b3eec13081ad1697/content"
            logoAlt="Иви"
            loadingText="Загружаем…"
            readyText="Готово"
            duration={4500}
        />
    </>
);

export default SplashV2;
export { SplashV2 };
