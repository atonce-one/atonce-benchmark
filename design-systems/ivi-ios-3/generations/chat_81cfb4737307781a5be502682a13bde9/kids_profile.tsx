import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { AvatarGroup } from '@ds/components/AvatarGroup';
import { ContinueWatching } from '@ds/components/ContinueWatching';
import { PosterShelf } from '@ds/components/PosterShelf';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { GenreIcon } from '@ds/components/GenreIcon';
import { SymbolIcon } from '@ds/components/SymbolIcon';

/**
 * ## Page: Kids Profile
 *
 * Детский профиль: кто смотрит, продолжить просмотр, любимые мультфильмы,
 * родительский контроль и переключение профилей семьи.
 */
function KidsProfileScreen() {
    const [timeLimit, setTimeLimit] = useState(true);
    const [noPurchases, setNoPurchases] = useState(true);

    return (
        <>
            <style>{`
                .kids-continue-watching img {
                    object-fit: cover !important;
                    object-position: center 30% !important;
                }
            `}</style>

            <Sticky side="top">
                <Navbar
                    showStatusBar
                    account={{
                        title: 'Маша',
                        letter: 'М',
                    }}
                />
            </Sticky>

            <CellGroup spacingTop={1}>
                <Cell
                    title="Детский профиль"
                    subtitle="Маша, 5 лет"
                    leftSideType="avatar"
                    leftSide={
                        <Avatar
                            size="lugano"
                            letter="М"
                            imageSrc=""
                            alt="Аватар Маши"
                            fallbackImageSrc=""
                        />
                    }
                    promoText="6+"
                    promoVariant="shendi"
                    promoNote="мультфильмы и сказки"
                    promoIcon={null}
                    promoLinePosition="beforeSubtitle"
                    actionType="buttonRight"
                    buttonText="Сменить профиль"
                    buttonStyle="tertiary"
                />
            </CellGroup>

            <div className="kids-continue-watching">
                <ContinueWatching
                    header="Продолжить просмотр"
                    items={[
                        {
                            posterUrl: '/api/v0/assets/by-global-id/gid_asset_1df2387d7f744950aa9f27be6d7786a1/content',
                            title: 'Три кота',
                            subtitle: 'Сезон 2, серия 14',
                            remainingTime: 'осталось 4 мин',
                            progress: 60,
                        },
                        {
                            posterUrl: '/api/v0/assets/by-global-id/gid_asset_2832b9c941f94fac8edeff2cddafb66f/content',
                            title: 'Маша и Медведь',
                            subtitle: 'Песенки для малышей, серия 3',
                            remainingTime: 'осталось 2 мин',
                            progress: 75,
                        },
                        {
                            posterUrl: '/api/v0/assets/by-global-id/gid_asset_224fe22bf63e4ca89b12cb6acbd8cc7d/content',
                            title: 'Буба',
                            subtitle: 'Сезон 1, серия 7',
                            remainingTime: 'осталось 6 мин',
                            progress: 30,
                        },
                    ]}
                />
            </div>

            <PosterShelf
                header="Любимые мультфильмы"
                posters={[
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_a3129db50b33436bb3702a73fddc4f8d/content', alt: 'Котёнок Котэ', ageValue: '0+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_05be2b08396042f2b35f5f061681d1bf/content', alt: 'Малышарики. Умные песенки', ageValue: '0+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_1006d325050b46deaf355fded68e0ab3/content', alt: 'Акулёнок Шарки', ageValue: '0+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_08a3aecfcb2c4131ab743e7047de176c/content', alt: 'Грузовичок Лёва', ageValue: '0+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_0838293949534b79b93d540a07be5b3b/content', alt: 'Домики', ageValue: '0+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_0749a908c1b04cd2b15ff868bc8aff87/content', alt: 'ТракТЫРишка', ageValue: '0+' },
                ]}
            />

            <PosterShelf
                header="Новое для детей"
                posters={[
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_2423584630154c37b29fdb68a5ded1a5/content', alt: 'Мини-воины разума', ageValue: '6+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_1df2387d7f744950aa9f27be6d7786a1/content', alt: 'Три кота', ageValue: '0+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_224fe22bf63e4ca89b12cb6acbd8cc7d/content', alt: 'Буба', ageValue: '6+' },
                ]}
            />

            <CellGroup title="Родительский контроль">
                <Cell
                    title="Возрастное ограничение"
                    meta="до 6+"
                    iconSize={20}
                    leftSide={<SymbolIcon name="age_limit_06" size={20} />}
                    actionType="shevron"
                    hasDivider
                />
                <Cell
                    title="Лимит времени"
                    subtitle="1 час в день"
                    iconSize={20}
                    leftSide={<DefaultIcon name="clock" size={20} />}
                    actionType="switcher"
                    checked={timeLimit}
                    onCheckedChange={setTimeLimit}
                    hasDivider
                />
                <Cell
                    title="PIN-код для выхода"
                    subtitle="Нужен, чтобы выйти из детского профиля"
                    iconSize={20}
                    leftSide={<DefaultIcon name="lock" size={20} />}
                    actionType="shevron"
                    hasDivider
                />
                <Cell
                    title="Запрет покупок"
                    subtitle="Покупки только после ввода PIN-кода"
                    iconSize={20}
                    leftSide={<DefaultIcon name="settings" size={20} />}
                    actionType="switcher"
                    checked={noPurchases}
                    onCheckedChange={setNoPurchases}
                />
            </CellGroup>

            <CellGroup title="Семья">
                <Cell
                    title="Сменить профиль"
                    subtitle="Кто смотрит?"
                    iconSize={20}
                    leftSide={<GenreIcon name="family" size={24} />}
                    trailingView={<AvatarGroup emptySlots={2} showAdd surface="plate" />}
                    hasDivider
                />
                <Cell
                    title="Выйти из детского профиля"
                    iconSize={20}
                    leftSide={<DefaultIcon name="exit" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp activeIndex={4} />
            </Sticky>
        </>
    );
}

export { KidsProfileScreen };
