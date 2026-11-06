import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Widget } from '@ds/components/Widget';
import { Section } from '@ds/components/Section';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateDiscountTitleRow } from './components/CandidateDiscountTitleRow';

function LowRatedSaleScreen() {
    const [purchased, setPurchased] = useState<Record<string, boolean>>({});

    const buy = (id: string) => setPurchased((prev) => ({ ...prev, [id]: true }));
    const buyAll = () => setPurchased({ nyan: true, t34: true, dictator: true });
    const allBought = Boolean(purchased.nyan && purchased.t34 && purchased.dictator);

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Распродажа" />
            </Sticky>

            <Widget
                title="Фильмы, которые вам не зашли"
                subtitle="Вы оценили их низко, поэтому отдаём со скидкой до 70%."
                buttonLabel={allBought ? 'Всё куплено' : 'Купить все за 399 ₽'}
                buttonVariant="Primary"
                buttonDisabled={allBought}
                onAction={buyAll}
            />

            <Section spacingTop={4} spacingBottom={6} gap="Small">
                <CandidateDiscountTitleRow
                    posterSrc="/api/v0/assets/by-global-id/gid_asset_12defe962c46477fb62161e0d14c269a/content"
                    title="Лысый нянька: Спецзадание"
                    meta="2005 · Комедия"
                    userRating={3.2}
                    oldPrice="299 ₽"
                    price="99 ₽"
                    purchased={Boolean(purchased.nyan)}
                    onBuy={() => buy('nyan')}
                />
                <CandidateDiscountTitleRow
                    posterSrc="/api/v0/assets/by-global-id/gid_asset_96f34b25c8ce4f6fa9785506e0262242/content"
                    title="Т-34"
                    meta="2018 · Боевик"
                    userRating={4.1}
                    oldPrice="399 ₽"
                    price="149 ₽"
                    purchased={Boolean(purchased.t34)}
                    onBuy={() => buy('t34')}
                />
                <CandidateDiscountTitleRow
                    posterSrc="/api/v0/assets/by-global-id/gid_asset_3206ff3bf2fe4c9b9a9029b8885c5e7c/content"
                    title="Великий диктатор"
                    meta="1940 · Комедия"
                    userRating={2.8}
                    oldPrice="249 ₽"
                    price="79 ₽"
                    purchased={Boolean(purchased.dictator)}
                    onBuy={() => buy('dictator')}
                />
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={3} showGradient />
            </Sticky>
        </>
    );
}

export default LowRatedSaleScreen;
export { LowRatedSaleScreen };
