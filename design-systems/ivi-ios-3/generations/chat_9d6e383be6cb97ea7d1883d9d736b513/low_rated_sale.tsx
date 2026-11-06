import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { PosterShelf } from '@ds/components/PosterShelf';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { RatingPlate } from '@ds/components/RatingPlate';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

function LowRatedSaleScreen() {
    const [bought, setBought] = useState<Record<string, boolean>>({});
    const buy = (id: string) => setBought((prev) => ({ ...prev, [id]: true }));
    const openTitle = () => {};

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Распродажа"
                    onBackClick={() => {}}
                />
            </Sticky>
            <PosterShelf
                header="Вы оценили ниже 5"
                spacingTop={4}
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
                        alt: 'Оппенгеймер',
                        textBadgeText: '−80%',
                        textBadgeVariant: 'madrid',
                        onClick: openTitle,
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content',
                        alt: 'Паразиты',
                        textBadgeText: '−70%',
                        textBadgeVariant: 'madrid',
                        onClick: openTitle,
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_e2f5791b9ee84dc2922b8c4d58506dfb/content',
                        alt: 'Всё везде и сразу',
                        textBadgeText: '−90%',
                        textBadgeVariant: 'madrid',
                        onClick: openTitle,
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content',
                        alt: 'Спорное кино',
                        textBadgeText: '−80%',
                        textBadgeVariant: 'madrid',
                        onClick: openTitle,
                    },
                ]}
            />
            <CellGroup title="Купить навсегда" spacingBottom={8}>
                <Cell
                    title="Барби"
                    subtitle="Ваша оценка 3 — дадим второй шанс"
                    trailingView={<RatingPlate source="ivi" rating={3.2} />}
                    actionType="buttonRight"
                    buttonText={bought.barbie ? 'Куплено' : '49 ₽'}
                    state={bought.barbie ? 'disabled' : 'idle'}
                    onAction={() => buy('barbie')}
                    hasDivider
                />
                <Cell
                    title="Бедные-несчастные"
                    subtitle="Ваша оценка 3 — пересмотрите со скидкой"
                    trailingView={<RatingPlate source="ivi" rating={4.1} />}
                    actionType="buttonRight"
                    buttonText={bought.poor ? 'Куплено' : '49 ₽'}
                    state={bought.poor ? 'disabled' : 'idle'}
                    onAction={() => buy('poor')}
                    hasDivider
                />
                <Cell
                    title="Во все тяжкие"
                    subtitle="Ваша оценка 3 — смелое мнение"
                    trailingView={<RatingPlate source="ivi" rating={2.8} />}
                    actionType="buttonRight"
                    buttonText={bought.bad ? 'Куплено' : '49 ₽'}
                    state={bought.bad ? 'disabled' : 'idle'}
                    onAction={() => buy('bad')}
                />
            </CellGroup>
            <Sticky side="bottom">
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
}

export default LowRatedSaleScreen;
export { LowRatedSaleScreen };
