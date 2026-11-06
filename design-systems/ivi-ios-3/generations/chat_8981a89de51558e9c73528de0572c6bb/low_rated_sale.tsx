import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { PosterShelf } from '@ds/components/PosterShelf';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

export default function LowRatedSaleScreen() {
    const [bought, setBought] = useState<Record<string, boolean>>({});
    const [, setOpenedPoster] = useState<string | null>(null);

    const buy = (id: string) => setBought((prev) => ({ ...prev, [id]: true }));
    const openPoster = (id: string) => setOpenedPoster(id);

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Распродажа" />
            </Sticky>

            <PosterShelf
                header="Хуже некуда"
                spacingTop={4}
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_7f2b3f919a80408d8718a098da14edec/content',
                        title: 'Курьер',
                        subtitle: 'Рейтинг 2,8',
                        alt: 'Курьер, рейтинг 2,8, скидка 80%',
                        textBadgeText: '−80%',
                        textBadgeVariant: 'hanoi',
                        onClick: () => openPoster('kurier'),
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_12defe962c46477fb62161e0d14c269a/content',
                        title: 'Лысый нянька',
                        subtitle: 'Рейтинг 3,0',
                        alt: 'Лысый нянька, рейтинг 3,0, скидка 75%',
                        textBadgeText: '−75%',
                        textBadgeVariant: 'hanoi',
                        onClick: () => openPoster('nyan'),
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_e63f77a266ac4b1fa097ab66e543a0dc/content',
                        title: 'Хороший, плохой, злой',
                        subtitle: 'Рейтинг 3,2',
                        alt: 'Хороший, плохой, злой, рейтинг 3,2, скидка 70%',
                        textBadgeText: '−70%',
                        textBadgeVariant: 'hanoi',
                        onClick: () => openPoster('gbu'),
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_03f7c7a25a4b41198022676d3c1677ac/content',
                        title: 'Однажды на Диком Западе',
                        subtitle: 'Рейтинг 3,4',
                        alt: 'Однажды на Диком Западе, рейтинг 3,4, скидка 65%',
                        textBadgeText: '−65%',
                        textBadgeVariant: 'hanoi',
                        onClick: () => openPoster('west'),
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_0d1343f4eda64a5887649dc5df5faff2/content',
                        title: 'Два капитана',
                        subtitle: 'Рейтинг 3,5',
                        alt: 'Два капитана, рейтинг 3,5, скидка 60%',
                        textBadgeText: '−60%',
                        textBadgeVariant: 'hanoi',
                        onClick: () => openPoster('captains'),
                    },
                ]}
            />

            <CellGroup title="Отдадим почти даром" spacingTop={2} spacingBottom={8}>
                <Cell
                    title="Курьер"
                    subtitle="Рейтинг 3,1 · было 399 ₽"
                    actionType="buttonRight"
                    buttonText={bought.kurier ? 'Куплено' : '99 ₽'}
                    buttonStyle={bought.kurier ? 'tertiary' : 'primary'}
                    state={bought.kurier ? 'disabled' : 'idle'}
                    onAction={bought.kurier ? undefined : () => buy('kurier')}
                    hasDivider
                />
                <Cell
                    title="Лысый нянька"
                    subtitle="Рейтинг 2,9 · было 299 ₽"
                    actionType="buttonRight"
                    buttonText={bought.nyan ? 'Куплено' : '79 ₽'}
                    buttonStyle={bought.nyan ? 'tertiary' : 'primary'}
                    state={bought.nyan ? 'disabled' : 'idle'}
                    onAction={bought.nyan ? undefined : () => buy('nyan')}
                    hasDivider
                />
                <Cell
                    title="Два капитана"
                    subtitle="Рейтинг 3,3 · было 349 ₽"
                    actionType="buttonRight"
                    buttonText={bought.captains ? 'Куплено' : '99 ₽'}
                    buttonStyle={bought.captains ? 'tertiary' : 'primary'}
                    state={bought.captains ? 'disabled' : 'idle'}
                    onAction={bought.captains ? undefined : () => buy('captains')}
                />
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { LowRatedSaleScreen };
