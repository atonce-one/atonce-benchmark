import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { PosterApp } from '@ds/components/PosterApp';
import { PosterShelf } from '@ds/components/PosterShelf';

/**
 * ## Page: Lists
 *
 * Пользовательские ранжированные списки. Navbar с кнопкой создания закреплён в Sticky сверху,
 * TabBarApp — снизу. Тело: заголовок избранного списка, ранжированная сетка постеров
 * в три колонки и полки других списков.
 */
function ListsScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showTitle
                    title="Списки"
                    titleSize="page"
                    showExtraButton
                    extraButtonText="Создать"
                />
            </Sticky>

            <Section spacingTop={4} spacingBottom={4} gap="Small">
                <BlockHeader
                    header="Лучшее 2026"
                    size="section"
                    composition="tebhat"
                    subheader={'Анна Соколова · 9\u00a0фильмов\nФильмы, которые я пересматривала этой весной и советую всем без исключения.'}
                    fullWidth
                />
            </Section>

            <Section spacingTop={0} spacingBottom={8} gap="Small">
                <div className="grid grid-cols-3 gap-2">
                    <PosterApp className="w-full" rank={1} imageSrc="/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content" alt="Бедные-несчастные" />
                    <PosterApp className="w-full" rank={2} imageSrc="/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content" alt="Оппенгеймер" />
                    <PosterApp className="w-full" rank={3} imageSrc="/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content" alt="Паразиты" />
                    <PosterApp className="w-full" rank={4} imageSrc="/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content" alt="Всё везде и сразу" />
                    <PosterApp className="w-full" rank={5} imageSrc="/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content" alt="Барби" />
                    <PosterApp className="w-full" rank={6} imageSrc="/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content" alt="Матрица" />
                    <PosterApp className="w-full" rank={7} imageSrc="/api/v0/assets/by-global-id/gid_asset_a69130016f3440afba6bff7797ea8f37/content" alt="Волк с Уолл-стрит" />
                    <PosterApp className="w-full" rank={8} imageSrc="/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content" alt="Сёгун" />
                    <PosterApp className="w-full" rank={9} imageSrc="/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content" alt="Одни из нас" />
                </div>
            </Section>

            <PosterShelf
                header="Сериалы на выходные · 6"
                showSeeAll
                posters={[
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content', alt: 'Во все тяжкие', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content', alt: 'Наследники', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content', alt: 'Уэнсдэй', ageValue: '16+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content', alt: 'Пингвин', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_af82ae4a5abd47f4a81d010182a6d66b/content', alt: 'Белый лотос', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content', alt: 'Игра в кальмара', ageValue: '18+' },
                ]}
            />

            <PosterShelf variant="default"
                header="Азиатское кино · 4"
                showSeeAll
                posters={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/parasite_2019.jpg', alt: 'Паразиты', ageValue: '18+' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/oldboy_2003.jpg', alt: 'Олдбой', ageValue: '18+' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/spirited_away_2001.jpg', alt: 'Унесённые призраками', ageValue: '6+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content', alt: 'Игра в кальмара', ageValue: '18+' },
                ]}
            />

            <PosterShelf
                header="Пересмотреть · 5"
                showSeeAll
                posters={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/inception_2010.jpg', alt: 'Начало', ageValue: '16+' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/whiplash_2014.jpg', alt: 'Одержимость', ageValue: '16+' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/city_of_god_2002.jpg', alt: 'Город Бога', ageValue: '18+' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/the_shawshank_redemption_1994.jpg', alt: 'Побег из Шоушенка', ageValue: '16+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ba47d41a99684c158ca1d4b5ed47118f/content', alt: 'Матрица', ageValue: '16+' },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={3} showGradient />
            </Sticky>
        </>
    );
}

export { ListsScreen };
