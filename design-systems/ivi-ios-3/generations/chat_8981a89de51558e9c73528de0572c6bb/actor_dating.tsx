import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateActorSwipeDeck } from './components/CandidateActorSwipeDeck';

const profiles = [
    {
        name: 'Скарлетт Йоханссон',
        age: 40,
        about: 'Драмы и супергеройские боевики, ищу партнёра для новой франшизы',
        films: ['Трудности перевода', 'Мстители', 'Она'],
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_9d4172335905451896f4dfeb8d92a11e/content',
    },
    {
        name: 'Ребекка Фергюсон',
        age: 41,
        about: 'Шпионские боевики и фантастика, люблю сложные роли',
        films: ['Дюна', 'Миссия невыполнима'],
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4193031c9f5d4784965eb39f7d351b76/content',
        isMatch: true,
    },
    {
        name: 'Кэрри-Энн Мосс',
        age: 57,
        about: 'Культовая фантастика и триллеры, ценю тихие вечера',
        films: ['Матрица', 'Помни'],
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_6863d20826294fe09a74604db33047c2/content',
    },
    {
        name: 'Айо Эдебири',
        age: 29,
        about: 'Комедии и сериалы, пишу сценарии и готовлю',
        films: ['Медведь', 'Внутри', 'Черепашки-ниндзя'],
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_7a5ca66846de41fba253aabb0cfe185a/content',
    },
    {
        name: 'Бритт Лоуэр',
        age: 39,
        about: 'Психологические драмы, люблю загадки и офисные тайны',
        films: ['Разделение', 'Человек ищет'],
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_1759604780e64b0083ac9766c7daaab4/content',
    },
];

function ActorDatingScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showTitle title="Знакомства" />
            </Sticky>

            <CandidateActorSwipeDeck profiles={profiles} />

            <CellGroup title="Пары">
                <Cell
                    title="Том Круз"
                    subtitle="Прыгнем с парашютом на первом свидании?"
                    leftSideType="avatar"
                    leftSide={
                        <Avatar
                            imageSrc="/api/v0/assets/by-global-id/gid_asset_28676e6d91e8489fac5884b9947d26dc/content"
                            alt="Том Круз"
                        />
                    }
                    actionType="shevron"
                    hasDivider
                />
                <Cell
                    title="Рами Малек"
                    subtitle="Посмотрим вместе «Оппенгеймера»?"
                    leftSideType="avatar"
                    leftSide={
                        <Avatar
                            imageSrc="/api/v0/assets/by-global-id/gid_asset_c985f3d0bef34f51aa348e0ff71f14de/content"
                            alt="Рами Малек"
                        />
                    }
                    actionType="shevron"
                />
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export default ActorDatingScreen;
export { ActorDatingScreen };
