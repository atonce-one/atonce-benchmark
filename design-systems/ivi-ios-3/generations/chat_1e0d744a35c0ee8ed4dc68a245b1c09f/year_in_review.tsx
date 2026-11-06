import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { PosterShelf } from '@ds/components/PosterShelf';
import { GenresFilter } from '@ds/components/GenresFilter';
import { CastAndCrew } from '@ds/components/CastAndCrew';
import { Widget } from '@ds/components/Widget';

/**
 * ## Page: Year in review
 *
 * Personal 2024 summary of an ivi viewer: hero with hours watched, a 2×2 stats grid,
 * top-10 shelf, favourite genres, actors of the year and a share widget.
 */
function YearInReviewScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton backButtonText="Назад" />
            </Sticky>

            <Navbar size="large" style="trugu" showTitle showBackButton={false} spacingTop={4} spacingBottom={2} title="Ваш 2024 на ivi" />

            <Section spacingTop={0} spacingBottom={6} gap="Tight">
                <p className="font-sans text-body-l text-text-base-secondary">
                    {'Анна, вот каким был ваш год в\u00A0кино и\u00A0сериалах'}
                </p>
            </Section>

            <Section spacingTop={0} spacingBottom={6}>
                <div className="flex flex-col gap-2 rounded-lg bg-surface-base-plate p-6 font-sans">
                    <span className="text-callout text-text-base-secondary">Вы смотрели ivi</span>
                    <span className="text-display font-bold text-text-base-primary">312</span>
                    <span className="text-subtitle font-medium text-text-base-primary">{'часов за\u00A02024\u00A0год'}</span>
                </div>
            </Section>

            <Section spacingTop={0} spacingBottom={8} gap="Small">
                <BlockHeader header="Год в цифрах" size="elsys" composition="tebhat" arrowMode="none" />
                <div className="grid grid-cols-2 gap-2 font-sans">
                    <div className="flex flex-col gap-1 rounded-lg bg-surface-base-plate p-4">
                        <span className="text-title-m font-bold text-text-base-primary">87</span>
                        <span className="text-caption text-text-base-secondary">{'фильмов и\u00A0сериалов'}</span>
                    </div>
                    <div className="flex flex-col gap-1 rounded-lg bg-surface-base-plate p-4">
                        <span className="text-title-m font-bold text-text-base-primary">{'1\u00A0248'}</span>
                        <span className="text-caption text-text-base-secondary">серий</span>
                    </div>
                    <div className="flex flex-col gap-1 rounded-lg bg-surface-base-plate p-4">
                        <span className="text-title-m font-bold text-text-base-primary">214</span>
                        <span className="text-caption text-text-base-secondary">{'дней с\u00A0ivi'}</span>
                    </div>
                    <div className="flex flex-col gap-1 rounded-lg bg-surface-base-plate p-4">
                        <span className="text-title-m font-bold text-text-base-primary">{'9\u00A0серий'}</span>
                        <span className="text-caption text-text-base-secondary">{'самый длинный марафон за\u00A0вечер'}</span>
                    </div>
                </div>
            </Section>

            <PosterShelf
                variant="subscription"
                header="Ваш топ-10 года"
                posters={[
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content', alt: 'Во все тяжкие' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content', alt: 'Оппенгеймер' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content', alt: 'Сёгун' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content', alt: 'Бедные-несчастные' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content', alt: 'Паразиты' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content', alt: 'Барби' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/inception_2010.jpg', alt: 'Начало' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/the_wild_robot_2024.jpg', alt: 'Дикий робот' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/whiplash_2014.jpg', alt: 'Одержимость' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/spirited_away_2001.jpg', alt: 'Унесённые призраками' },
                ]}
            />

            <GenresFilter
                header="Любимые жанры"
                spacingBottom={2}
                genres={[
                    { title: 'Драма', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_drama_32.svg' },
                    { title: 'Комедия', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_comedy_32.svg' },
                    { title: 'Фантастика', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_fantastic_32.svg' },
                    { title: 'Детектив', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_detective_32.svg' },
                    { title: 'Аниме', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_adventure_32.svg' },
                ]}
            />

            <CastAndCrew
                header="Актёры года"
                people={[
                    { name: 'Брайан', surname: 'Крэнстон', quantity: '62 серии', photoUrl: '/api/v0/assets/by-global-id/gid_asset_373c2cf55bb14939b17ef0eb29bcdaf4/content' },
                    { name: 'Киллиан', surname: 'Мёрфи', quantity: '4 фильма', photoUrl: '/api/v0/assets/by-global-id/gid_asset_373c2cf55bb14939b17ef0eb29bcdaf4/content' },
                    { name: 'Эмма', surname: 'Стоун', quantity: '3 фильма', photoUrl: '/api/v0/assets/by-global-id/gid_asset_373c2cf55bb14939b17ef0eb29bcdaf4/content' },
                    { name: 'Хироюки', surname: 'Санада', quantity: '10 серий', photoUrl: '/api/v0/assets/by-global-id/gid_asset_373c2cf55bb14939b17ef0eb29bcdaf4/content' },
                    { name: 'Марго', surname: 'Робби', quantity: '3 фильма', photoUrl: '/api/v0/assets/by-global-id/gid_asset_373c2cf55bb14939b17ef0eb29bcdaf4/content' },
                    { name: 'Ирина', surname: 'Старшенбаум', quantity: '16 серий', photoUrl: '/api/v0/assets/by-global-id/gid_asset_373c2cf55bb14939b17ef0eb29bcdaf4/content' },
                ]}
            />

            <Section spacingTop={0} spacingBottom={8}>
                <Widget title="Поделиться итогами" buttonLabel="Поделиться итогами" buttonVariant="Primary">
                    <div className="flex flex-col gap-1 font-sans">
                        <span className="text-body-l font-medium text-text-base-primary">Покажите друзьям свой 2024</span>
                        <span className="text-callout text-text-base-secondary">
                            {'312\u00A0часов, любимые жанры и\u00A0топ-10\u00A0— в\u00A0одной красивой карточке'}
                        </span>
                    </div>
                </Widget>
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={3} showGradient />
            </Sticky>
        </>
    );
}

export { YearInReviewScreen };
