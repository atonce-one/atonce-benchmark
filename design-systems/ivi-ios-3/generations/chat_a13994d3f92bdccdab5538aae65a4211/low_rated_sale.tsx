import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Section } from '@ds/components/Section';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';

function LowRatedSaleScreen() {
    const [filter, setFilter] = useState<number>(2);
    const [purchase, setPurchase] = useState<'idle' | 'loading' | 'done'>('idle');

    const maxRating = filter === 0 ? 3 : filter === 1 ? 5 : 10;

    const handleBuy = () => {
        if (purchase !== 'idle') return;
        setPurchase('loading');
        setTimeout(() => setPurchase('done'), 1500);
    };

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <Navbar showStatusBar showBackButton showTitle title="Распродажа" surface="opaque" />
            </Sticky>

            <CategoryTabs
                spacingTop={2}
                spacingBottom={4}
                onItemClick={(index) => setFilter(index)}
                items={[
                    { label: 'Оценка до 3', status: filter === 0 ? 'selected' : 'idle', showIcon: false },
                    { label: 'До 5', status: filter === 1 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Все', status: filter === 2 ? 'selected' : 'idle', showIcon: false },
                ]}
            />

            <Section sidePadding="Default" gap="Medium" spacingTop={2} spacingBottom={8}>
                {2 <= maxRating && (
                    <BroadPosterBlock
                        posterImage="/api/v0/assets/by-global-id/gid_asset_3206ff3bf2fe4c9b9a9029b8885c5e7c/content"
                        title="Великий диктатор"
                        subtitle="Ваша оценка 2 · 99 ₽ вместо 399 ₽"
                        status="default"
                        statusText="−75%"
                    />
                )}
                {3 <= maxRating && (
                    <BroadPosterBlock
                        posterImage="/api/v0/assets/by-global-id/gid_asset_e63f77a266ac4b1fa097ab66e543a0dc/content"
                        title="Хороший, плохой, злой"
                        subtitle="Ваша оценка 3 · 99 ₽ вместо 399 ₽"
                        status="default"
                        statusText="−75%"
                    />
                )}
                {5 <= maxRating && (
                    <BroadPosterBlock
                        posterImage="/api/v0/assets/by-global-id/gid_asset_03f7c7a25a4b41198022676d3c1677ac/content"
                        title="Однажды на Диком Западе"
                        subtitle="Ваша оценка 5 · 99 ₽ вместо 399 ₽"
                        status="default"
                        statusText="−75%"
                    />
                )}
            </Section>

            <Sticky side="bottom">
                <Section sidePadding="Default" spacingTop={4} spacingBottom={6} background="Primary">
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label={purchase === 'done' ? 'Куплено' : 'Купить все за 249 ₽'}
                        iconMode={purchase === 'loading' ? 'withLoader' : 'noIcon'}
                        disabled={purchase === 'done'}
                        onClick={handleBuy}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export default LowRatedSaleScreen;
export { LowRatedSaleScreen };
