import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { SimilarContent } from '@ds/components/SimilarContent';
import { TabBarApp } from '@ds/components/TabBarApp';

type BadgeVariant = 'hanoi' | 'madrid' | 'alexandria';

type Film = {
    title: string;
    src: string;
    badge?: string;
    variant?: BadgeVariant;
};

const films: Film[] = [
    { title: 'Побег из Шоушенка', src: '/api/v0/assets/by-global-id/gid_asset_5574519641b9469db1f8ac480ebac934/content', badge: 'Хит', variant: 'madrid' },
    { title: 'Крёстный отец', src: '/api/v0/assets/by-global-id/gid_asset_911a9bf932084f38b0976a46dc4f0581/content' },
    { title: 'Интерстеллар', src: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content' },
    { title: 'Начало', src: '/api/v0/assets/by-global-id/gid_asset_b3eea434635a427d8e3de922424016ae/content' },
    { title: 'Тёмный рыцарь', src: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content', badge: 'Хит', variant: 'madrid' },
    { title: 'Паразиты', src: '/api/v0/assets/by-global-id/gid_asset_bf67a249c2244930b454266537f49253/content' },
    { title: '13 клиническая', src: '/api/v0/assets/by-global-id/gid_asset_4b2a22bc6a3347f7b10350e1977f0e23/content', badge: 'Эксклюзив', variant: 'hanoi' },
    { title: 'Криминальное чтиво', src: '/api/v0/assets/by-global-id/gid_asset_be5960964b4945a197d88d8189d98b81/content' },
    { title: 'Форрест Гамп', src: '/api/v0/assets/by-global-id/gid_asset_4665efa29f68472999d36829c81e606b/content' },
    { title: 'Матрица', src: '/api/v0/assets/by-global-id/gid_asset_d163372905984186a09bf555242fe192/content' },
    { title: 'Бойцовский клуб', src: '/api/v0/assets/by-global-id/gid_asset_4c3201dc26054f52b99e55721299a9cc/content' },
    { title: 'Зелёная миля', src: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content' },
    { title: 'Унесённые призраками', src: '/api/v0/assets/by-global-id/gid_asset_0bb664fa7b8f4c56899bcbfb84ee9314/content' },
    { title: 'Дикий робот', src: '/api/v0/assets/by-global-id/gid_asset_d6395cbc7e9c4bd79ee612d85a4b06b7/content', badge: 'Новинка', variant: 'alexandria' },
    { title: 'Король Лев', src: '/api/v0/assets/by-global-id/gid_asset_a4391b82aa764f6aaa659fe574cfd1e0/content' },
    { title: 'Назад в будущее', src: '/api/v0/assets/by-global-id/gid_asset_cbf6208cc653403fb57a6528b98805d5/content' },
    { title: 'Империя наносит ответный удар', src: '/api/v0/assets/by-global-id/gid_asset_2b2844bc8a8342748bcee32767afedd4/content' },
    { title: 'Мстители: Финал', src: '/api/v0/assets/by-global-id/gid_asset_c32637e936b542769f81514dae6f2549/content' },
    { title: 'Мстители: Война бесконечности', src: '/api/v0/assets/by-global-id/gid_asset_f7d0e990baa743138b2ed711e812d4de/content' },
    { title: 'Властелин колец: Братство кольца', src: '/api/v0/assets/by-global-id/gid_asset_76084a5936cd436aaf43db96c2210a65/content' },
    { title: 'Властелин колец: Две крепости', src: '/api/v0/assets/by-global-id/gid_asset_463b552d87e548c982c484c870022faa/content' },
    { title: 'Властелин колец: Возвращение короля', src: '/api/v0/assets/by-global-id/gid_asset_b49b57d443bf4b1c8aa29ee49f563f30/content' },
    { title: 'Твоё имя', src: '/api/v0/assets/by-global-id/gid_asset_680b47003b9b46c1a373a9f6dcd831fe/content' },
    { title: 'Ходячий замок', src: '/api/v0/assets/by-global-id/gid_asset_401fce67b0404cdfad69e98bd9c32736/content' },
    { title: 'Принцесса Мононоке', src: '/api/v0/assets/by-global-id/gid_asset_cb09d7e080964986a0825549a3a27828/content' },
    { title: 'Могила светлячков', src: '/api/v0/assets/by-global-id/gid_asset_bf6e70e59b1842f8a55ba4d48cf49b35/content' },
    { title: 'Человек-паук: Через вселенные', src: '/api/v0/assets/by-global-id/gid_asset_2c76f61fad224736b5a4d96b9c999fbf/content' },
    { title: 'Человек-паук: Паутина вселенных', src: '/api/v0/assets/by-global-id/gid_asset_206c91afe07c4cd7b4ed239401988476/content', badge: 'Хит', variant: 'madrid' },
    { title: 'Одержимость', src: '/api/v0/assets/by-global-id/gid_asset_c310f7f9fa364a27add3cc02e39fd6d2/content' },
    { title: 'Город бога', src: '/api/v0/assets/by-global-id/gid_asset_bb35d04608cb4c37a4420a510e952615/content' },
    { title: 'Пианист', src: '/api/v0/assets/by-global-id/gid_asset_fa4bf8260c4b4ea2b0b5bb34ccb4474f/content' },
    { title: 'Олдбой', src: '/api/v0/assets/by-global-id/gid_asset_41a48446df7f43e2a68b00d75d570a72/content' },
    { title: 'Семь', src: '/api/v0/assets/by-global-id/gid_asset_055faf979378422d9239aa0f9d4ce343/content' },
    { title: 'Молчание ягнят', src: '/api/v0/assets/by-global-id/gid_asset_b19fae55b217403c8e8903bb589b10a3/content' },
    { title: 'Леон', src: '/api/v0/assets/by-global-id/gid_asset_76a5ee6cfe50402fa0231a327022bcce/content' },
    { title: 'Список Шиндлера', src: '/api/v0/assets/by-global-id/gid_asset_b1d07e3d7e9d4e39817ba6505cf806e7/content' },
    { title: 'Крёстный отец 2', src: '/api/v0/assets/by-global-id/gid_asset_0c56ecfcf1b74bc4b2ebabe622281c98/content' },
    { title: 'Апокалипсис сегодня', src: '/api/v0/assets/by-global-id/gid_asset_e9c1f72f96364ac19a3ad0705dc674ed/content' },
    { title: 'Славные парни', src: '/api/v0/assets/by-global-id/gid_asset_1cd79d36b0754423abdecd03bba2ad58/content' },
    { title: 'Пролетая над гнездом кукушки', src: '/api/v0/assets/by-global-id/gid_asset_29aaf4e1a98a4eed91df879bd850348c/content' },
    { title: '12 разгневанных мужчин', src: '/api/v0/assets/by-global-id/gid_asset_4fd839b533e549ad802355078c9c8b70/content' },
    { title: 'Американская история Х', src: '/api/v0/assets/by-global-id/gid_asset_247bbac09800461ca17342ca6e2bdcf5/content' },
    { title: 'Однажды на Диком Западе', src: '/api/v0/assets/by-global-id/gid_asset_03f7c7a25a4b41198022676d3c1677ac/content' },
    { title: 'Однажды в Америке', src: '/api/v0/assets/by-global-id/gid_asset_9a3f7e7c8a64425082715b9e854e05f0/content' },
    { title: 'Психо', src: '/api/v0/assets/by-global-id/gid_asset_d10c175f73114dc6a8a843d2a7728761/content' },
    { title: 'Окно во двор', src: '/api/v0/assets/by-global-id/gid_asset_748c6a6a9352488b80cde44ac0bcef2f/content' },
    { title: 'Семь самураев', src: '/api/v0/assets/by-global-id/gid_asset_eac0345c6f2548f59f7c3b22734029ec/content' },
    { title: 'Жить', src: '/api/v0/assets/by-global-id/gid_asset_dc1aeb30362b46ea8e99ee9b0fc9b3b2/content' },
    { title: 'Харакири', src: '/api/v0/assets/by-global-id/gid_asset_a10a19062a0b44a7b4cc2263bcceae13/content' },
    { title: 'Рай и ад', src: '/api/v0/assets/by-global-id/gid_asset_a92f837c07bc464285460eb0cbbd4c1c/content' },
    { title: 'Огни большого города', src: '/api/v0/assets/by-global-id/gid_asset_d7a76771de654e90ba4cda0aedbd099a/content' },
    { title: 'Новые времена', src: '/api/v0/assets/by-global-id/gid_asset_515c6ef673134b9e81b857a3f21e15bb/content' },
    { title: 'Великий диктатор', src: '/api/v0/assets/by-global-id/gid_asset_3206ff3bf2fe4c9b9a9029b8885c5e7c/content' },
    { title: 'Бульвар Сансет', src: '/api/v0/assets/by-global-id/gid_asset_07428f912e1e4116a6c04448cf795e63/content' },
    { title: 'Тропы славы', src: '/api/v0/assets/by-global-id/gid_asset_68cf1036745148d89bd7f38de08a7223/content' },
    { title: 'Новый кинотеатр «Парадизо»', src: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content' },
    { title: 'Легенда о пианисте', src: '/api/v0/assets/by-global-id/gid_asset_d94a4040cf9846e397c7e4ecf9ff1a20/content' },
    { title: 'Жизнь прекрасна', src: '/api/v0/assets/by-global-id/gid_asset_fc558fb5700c4a6ebc1c750364bcc07d/content' },
    { title: 'Мы так любили друг друга', src: '/api/v0/assets/by-global-id/gid_asset_54af9bc0428945b58e221c18222415c7/content' },
    { title: 'Дыра', src: '/api/v0/assets/by-global-id/gid_asset_56586c3a3db64647963431312e5626e7/content' },
    { title: 'Яркий летний день', src: '/api/v0/assets/by-global-id/gid_asset_639668b6b402449fa5b8361224abe67f/content' },
    { title: 'Непохищенная невеста', src: '/api/v0/assets/by-global-id/gid_asset_f6a06c08f2444efaa8614aee6816ca46/content' },
    { title: 'Чудо в камере №7', src: '/api/v0/assets/by-global-id/gid_asset_e2c072fe32ba4a1c8d104c90aed539c1/content' },
    { title: 'Посвящается моей бывшей', src: '/api/v0/assets/by-global-id/gid_asset_5a25c8886971408991023659a1af3411/content' },
    { title: 'Как гром среди ясного неба', src: '/api/v0/assets/by-global-id/gid_asset_22223075495f4abda8e123b9f1369790/content' },
    { title: 'Легенда о Хэе', src: '/api/v0/assets/by-global-id/gid_asset_5c59a42e9639450ab96dd32b1d2c05d0/content' },
    { title: 'Триллер Майкла Джексона', src: '/api/v0/assets/by-global-id/gid_asset_ef2f7a83059e4613b564502001e0bd1b/content' },
    { title: 'Идеальная грусть', src: '/api/v0/assets/by-global-id/gid_asset_5eb9a322931d4fccaf4ef060eaa00c7b/content' },
    { title: 'Жозе, тигр и рыба', src: '/api/v0/assets/by-global-id/gid_asset_467aab1fb3dd4bc4b5d32fb4a96eaf81/content' },
    { title: 'Сообщения для Изабель', src: '/api/v0/assets/by-global-id/gid_asset_acaa4243f4254d4dae731b2ec70f9e66/content', badge: 'Новинка', variant: 'alexandria' },
    { title: 'Инферно Габриэля', src: '/api/v0/assets/by-global-id/gid_asset_ed9f00756b6e4058928ea4fed9768c18/content' },
    { title: 'Инферно Габриэля 2', src: '/api/v0/assets/by-global-id/gid_asset_f2e142505a804abca1164a00105c676f/content' },
    { title: 'Инферно Габриэля 3', src: '/api/v0/assets/by-global-id/gid_asset_dd5b14da865d4f6d94eb834654f3839a/content' },
    { title: 'Хочешь быть моим сыном?', src: '/api/v0/assets/by-global-id/gid_asset_2f77553043bd4d518f11b528b98151b7/content' },
    { title: 'Супер Марио: Галактика', src: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content', badge: 'Новинка', variant: 'alexandria' },
    { title: 'Люси и Князь мира', src: '/api/v0/assets/by-global-id/gid_asset_2db6a5c1c28b46faaf958befc0e2a497/content' },
    { title: 'Надежда', src: '/api/v0/assets/by-global-id/gid_asset_17de7c5074004f9d89b8fe464da86ea1/content' },
    { title: 'Радикал', src: '/api/v0/assets/by-global-id/gid_asset_b9d7291b7dec47349fa36fd4910030f7/content' },
    { title: 'Облака', src: '/api/v0/assets/by-global-id/gid_asset_4442b792091948a8b68d38b796dc831b/content' },
    { title: 'В лес, где мерцают светлячки', src: '/api/v0/assets/by-global-id/gid_asset_fe49c960dd7c413f9e493266dc3a5690/content' },
    { title: 'Клянусь', src: '/api/v0/assets/by-global-id/gid_asset_19f7deb33acd4b8284c813b712677820/content' },
    { title: 'Форма голоса', src: '/api/v0/assets/by-global-id/gid_asset_d5511cb70a514bce841303b2227b176c/content' },
    { title: 'Майкл', src: '/api/v0/assets/by-global-id/gid_asset_9c53a8b5392e4350b7b3d7f47fc587ca/content', badge: 'Эксклюзив', variant: 'hanoi' },
    { title: 'Невозможные вещи', src: '/api/v0/assets/by-global-id/gid_asset_ae33a195ff6c44dbbc76af0eef7a7135/content' },
    { title: 'Вайолет Эвергарден. Фильм', src: '/api/v0/assets/by-global-id/gid_asset_f57077c478d74146b3dd30ebfd8d51f9/content' },
    { title: 'Защитник', src: '/api/v0/assets/by-global-id/gid_asset_fd96943f60c94b93879c7d7b2a78abf6/content' },
    { title: 'Завещание пса', src: '/api/v0/assets/by-global-id/gid_asset_2518b5f83b01435fb501250984e29163/content' },
    { title: 'Пять невест. Фильм', src: '/api/v0/assets/by-global-id/gid_asset_75f905d9131b4e92994f344b0968372e/content' },
    { title: 'Контратака', src: '/api/v0/assets/by-global-id/gid_asset_60c7f53360c34e4b9a75f46dde3bffa2/content' },
    { title: 'Подмена', src: '/api/v0/assets/by-global-id/gid_asset_f98957f789cf4e90bc83c2e53f6bc00c/content' },
    { title: 'Удивительно умные создания', src: '/api/v0/assets/by-global-id/gid_asset_07f69baa87614d038c648594c04c3431/content' },
    { title: 'Однажды в студии', src: '/api/v0/assets/by-global-id/gid_asset_c814a2741c8c4535b65d2aa47c9fcee7/content' },
    { title: 'Одноклассники', src: '/api/v0/assets/by-global-id/gid_asset_0cca8aa939234c6990fe40f870fac0eb/content' },
    { title: 'Проект «Конец света»', src: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content', badge: 'Новинка', variant: 'alexandria' },
    { title: 'Каратель: Последнее убийство', src: '/api/v0/assets/by-global-id/gid_asset_3447abff801042e9906aa2a9fada643a/content' },
    { title: 'Всё везде и сразу', src: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content' },
    { title: 'Волк с Уолл-стрит', src: '/api/v0/assets/by-global-id/gid_asset_59b1ee738a854808b46f126d814131e3/content', badge: 'Хит', variant: 'madrid' },
    { title: 'Здравствуй снова', src: '/api/v0/assets/by-global-id/gid_asset_8084e423b51f4e62aa11a31292b93c44/content' },
    { title: 'Выбор редакции', src: '/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content' },
    { title: 'Во все тяжкие', src: '/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content' },
];

const posters = films.map((film) => ({
    imageSrc: film.src,
    textBadgeText: film.badge,
    textBadgeVariant: film.variant,
}));

function Films100Screen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation={false} />
            </Sticky>

            <Navbar size="large" style="trugu" showTitle showBackButton={false} spacingTop={4} spacingBottom={6} title="100 фильмов" />

            <CategoryTabs
                variant="default"
                items={[
                    { label: 'Все', status: 'selected', showIcon: false },
                    { label: 'Драмы', status: 'idle', showIcon: false },
                    { label: 'Комедии', status: 'idle', showIcon: false },
                    { label: 'Фантастика', status: 'idle', showIcon: false },
                    { label: 'Триллеры', status: 'idle', showIcon: false },
                    { label: 'Мультфильмы', status: 'idle', showIcon: false },
                    { label: 'Классика', status: 'idle', showIcon: false },
                ]}
            />

            <SimilarContent layout="default" header="Подборка фильмов" posters={posters} />

            <Sticky side="bottom">
                <TabBarApp
                    activeIndex={1}
                    showGradient
                    items={[
                        { icon: 'home', label: 'Главная' },
                        { icon: 'search', label: 'Поиск' },
                        { icon: 'audio', label: 'Аудио' },
                        { icon: 'favorite', label: 'Моё' },
                        { icon: 'signin', label: 'Войти' },
                    ]}
                />
            </Sticky>
        </>
    );
}

export default Films100Screen;
export { Films100Screen };
