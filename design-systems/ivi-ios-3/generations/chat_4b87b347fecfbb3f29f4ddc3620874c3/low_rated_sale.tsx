import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateDiscountedFilmRow } from './components/CandidateDiscountedFilmRow';

type PurchaseState = 'idle' | 'loading' | 'purchased';

export default function LowRatedSaleScreen() {
    const [purchases, setPurchases] = useState<Record<string, PurchaseState>>({
        memory: 'idle',
        captains: 'idle',
        ronin: 'idle',
    });

    const buy = (id: string) => {
        if (purchases[id] !== 'idle') return;
        setPurchases((prev) => ({ ...prev, [id]: 'loading' }));
        window.setTimeout(() => {
            setPurchases((prev) => ({ ...prev, [id]: 'purchased' }));
        }, 1200);
    };

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <Navbar showStatusBar showBackButton showTitle title="Вам не понравилось" surface="opaque" />
            </Sticky>

            <PosterShelf
                header="Скидки до −90%"
                spacingTop={2}
                spacingBottom={6}
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_3206ff3bf2fe4c9b9a9029b8885c5e7c/content',
                        alt: 'Великий диктатор',
                        textBadgeText: '−80%',
                        textBadgeVariant: 'hanoi',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_e63f77a266ac4b1fa097ab66e543a0dc/content',
                        alt: 'Хороший, плохой, злой',
                        textBadgeText: '−90%',
                        textBadgeVariant: 'hanoi',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_f6a06c08f2444efaa8614aee6816ca46/content',
                        alt: 'Непохищенная невеста',
                        textBadgeText: '−70%',
                        textBadgeVariant: 'hanoi',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_03f7c7a25a4b41198022676d3c1677ac/content',
                        alt: 'Однажды на Диком Западе',
                        textBadgeText: '−80%',
                        textBadgeVariant: 'hanoi',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_68cf1036745148d89bd7f38de08a7223/content',
                        alt: 'Тропы славы',
                        textBadgeText: '−60%',
                        textBadgeVariant: 'hanoi',
                    },
                ]}
            />

            <Section gap="Medium" spacingBottom={8}>
                <CandidateDiscountedFilmRow
                    posterImage="/api/v0/assets/by-global-id/gid_asset_4ee88d9bfb2a4e9cbe9105045302e392/content"
                    title="Оперативная память"
                    userRating={3}
                    oldPrice="399 ₽"
                    price="79 ₽"
                    discountLabel="−80%"
                    state={purchases.memory}
                    onBuy={() => buy('memory')}
                />
                <CandidateDiscountedFilmRow
                    posterImage="/api/v0/assets/by-global-id/gid_asset_0d1343f4eda64a5887649dc5df5faff2/content"
                    title="Два капитана"
                    userRating={3}
                    oldPrice="299 ₽"
                    price="99 ₽"
                    discountLabel="−67%"
                    state={purchases.captains}
                    onBuy={() => buy('captains')}
                />
                <CandidateDiscountedFilmRow
                    posterImage="/api/v0/assets/by-global-id/gid_asset_192a4ad4ad004ab28cf06d9f0fed6580/content"
                    title="Ронин"
                    userRating={3}
                    oldPrice="349 ₽"
                    price="69 ₽"
                    discountLabel="−80%"
                    state={purchases.ronin}
                    onBuy={() => buy('ronin')}
                />
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={3} animateOnScroll={false} parentBottomPadding={0} />
            </Sticky>
        </>
    );
}

export { LowRatedSaleScreen };
