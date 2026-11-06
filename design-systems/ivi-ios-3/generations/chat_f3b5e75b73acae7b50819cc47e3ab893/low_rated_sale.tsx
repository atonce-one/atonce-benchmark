import React, { useEffect, useMemo, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { PosterShelf } from '@ds/components/PosterShelf';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { TextBadge } from '@ds/components/TextBadge';
import { Button } from '@ds/components/Button';
import { GradeIcon } from '@ds/components/GradeIcon';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';

type FilterId = 'all' | 'max' | 'cheap' | 'comedy' | 'action';

type Deal = {
    id: string;
    title: string;
    meta: string;
    rating: string;
    price: number;
    oldPrice: number;
    discount: number;
    genre: 'comedy' | 'action';
    imageSrc: string;
};

const deals: Deal[] = [
    {
        id: 'robots',
        title: 'Железный реванш',
        meta: 'Боевик · 2008',
        rating: '3,1',
        price: 49,
        oldPrice: 249,
        discount: 80,
        genre: 'action',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_7f8d882c51b142e98e2e381a79429cb4/content',
    },
    {
        id: 'space',
        title: 'Звёздный патруль 3',
        meta: 'Боевик · 2011',
        rating: '2,8',
        price: 39,
        oldPrice: 199,
        discount: 80,
        genre: 'action',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c9b1c0f6167e42fea51c37e119ea2d94/content',
    },
    {
        id: 'wedding',
        title: 'Свадьба на выживание',
        meta: 'Комедия · 2015',
        rating: '3,4',
        price: 79,
        oldPrice: 199,
        discount: 60,
        genre: 'comedy',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_af82ae4a5abd47f4a81d010182a6d66b/content',
    },
    {
        id: 'grandpa',
        title: 'Дедушка в отрыве 2',
        meta: 'Комедия · 2017',
        rating: '2,9',
        price: 45,
        oldPrice: 229,
        discount: 80,
        genre: 'comedy',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content',
    },
];

const filters: { id: FilterId; label: string }[] = [
    { id: 'all', label: 'Все' },
    { id: 'max', label: '−80%' },
    { id: 'cheap', label: 'До 50 ₽' },
    { id: 'comedy', label: 'Комедии' },
    { id: 'action', label: 'Боевики' },
];

const INITIAL_SECONDS = 2 * 3600 + 14 * 60 + 37;

const pad = (value: number) => String(value).padStart(2, '0');

export default function LowRatedSale() {
    const [bought, setBought] = useState<Record<string, boolean>>({});
    const [activeFilter, setActiveFilter] = useState<FilterId>('all');
    const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => window.clearInterval(timer);
    }, []);

    const countdown = `${pad(Math.floor(secondsLeft / 3600))}:${pad(Math.floor((secondsLeft % 3600) / 60))}:${pad(secondsLeft % 60)}`;

    const visibleDeals = useMemo(
        () =>
            deals.filter((deal) => {
                if (activeFilter === 'max') return deal.discount >= 80;
                if (activeFilter === 'cheap') return deal.price <= 50;
                if (activeFilter === 'comedy') return deal.genre === 'comedy';
                if (activeFilter === 'action') return deal.genre === 'action';
                return true;
            }),
        [activeFilter],
    );

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Уценка" />
            </Sticky>

            <Section spacingTop={2} spacingBottom={6} gap="None">
                <div className="relative overflow-hidden rounded-lg">
                    <img
                        className="absolute inset-0 h-full w-full object-cover"
                        src="/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content"
                        alt="Постер распродажи провалов проката"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-scrim-base-strong via-scrim-base-soft to-surface-brand-transparent" />
                    <div className="relative flex flex-col gap-3 p-4 pt-20">
                        <TextBadge variant="hanoi" size="medium" label="Распродажа" />
                        <h1 className="m-0 font-sans text-title-l font-bold text-text-base-primary">
                            Так плохо, что даже хорошо
                        </h1>
                        <p className="m-0 font-sans text-body font-medium text-text-brand-soft">
                            Скидки до −80% на провалы проката
                        </p>
                        <div className="flex items-center gap-2 self-start rounded-md bg-gradient-to-r from-surface-brand-primary to-surface-brand-dark px-3 py-2 text-text-base-primary">
                            <DefaultIcon name="clock" size={16} color="currentColor" />
                            <span className="font-sans text-caption font-medium">До конца распродажи:</span>
                            <span className="font-sans text-body font-bold tabular-nums">{countdown}</span>
                        </div>
                    </div>
                </div>
            </Section>

            <CategoryTabs
                variant="subscription"
                spacingBottom={6}
                items={filters.map((filter) => ({
                    label: filter.label,
                    status: filter.id === activeFilter ? 'selected' : 'idle',
                    showIcon: false,
                }))}
                onItemClick={(index) => setActiveFilter(filters[index].id)}
            />

            <PosterShelf
                header="Провалы недели"
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_12defe962c46477fb62161e0d14c269a/content',
                        title: 'Лысый нянька',
                        subtitle: '59 ₽ вместо 299 ₽',
                        textBadgeText: '−80%',
                        textBadgeVariant: 'hanoi',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_0b0d71f8cae84cbcba1abb36737877cc/content',
                        title: 'Домовёнок',
                        subtitle: '89 ₽ вместо 299 ₽',
                        textBadgeText: '−70%',
                        textBadgeVariant: 'hanoi',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_13bd20bbeb764cf3854e8f88da9abfb2/content',
                        title: 'Ширли-мырли',
                        subtitle: '99 ₽ вместо 249 ₽',
                        textBadgeText: '−60%',
                        textBadgeVariant: 'hanoi',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_efa8efe9e9fe4667859eda281977db98/content',
                        title: 'Том и Джерри',
                        subtitle: '49 ₽ вместо 199 ₽',
                        textBadgeText: '−75%',
                        textBadgeVariant: 'hanoi',
                    },
                ]}
            />

            <Section spacingTop={0} spacingBottom={6} gap="Small">
                <div className="flex items-center justify-between">
                    <h2 className="m-0 font-sans text-title-s font-bold text-text-base-primary">Дёшево и сердито</h2>
                    <TextBadge variant="hanoi" size="small" label={`${visibleDeals.length} шт.`} />
                </div>
                {visibleDeals.length === 0 ? (
                    <div className="rounded-lg bg-surface-base-plate p-4 font-sans text-body text-text-base-secondary">
                        В этой категории всё уже раскупили. Загляните во «Все».
                    </div>
                ) : (
                    visibleDeals.map((deal) => {
                        const isBought = !!bought[deal.id];
                        return (
                            <div key={deal.id} className="flex items-center gap-3 rounded-lg bg-surface-base-plate p-3">
                                <div className="relative h-24 w-16 shrink-0 overflow-hidden rounded-md">
                                    <img className="h-full w-full object-cover" src={deal.imageSrc} alt={`Постер «${deal.title}»`} />
                                    <div className="absolute top-1 left-1">
                                        <TextBadge variant="hanoi" size="small" label={`−${deal.discount}%`} />
                                    </div>
                                </div>
                                <div className="flex min-w-0 flex-1 flex-col gap-1">
                                    <span className="truncate font-sans text-body font-bold text-text-base-primary">{deal.title}</span>
                                    <div className="flex items-center gap-1 font-sans text-caption text-text-base-secondary">
                                        <GradeIcon name="rating_solid" size={12} />
                                        <span className="font-medium text-text-base-primary">{deal.rating}</span>
                                        <span>· {deal.meta}</span>
                                    </div>
                                    <div className="flex items-baseline gap-2">
                                        <span className="font-sans text-body font-bold text-text-brand-primary">{deal.price} ₽</span>
                                        <span className="font-sans text-caption text-text-base-tertiary line-through">{deal.oldPrice} ₽</span>
                                    </div>
                                </div>
                                {isBought ? (
                                    <Button
                                        style="secondaryOverlay"
                                        size={32}
                                        iconMode="withIcon"
                                        icon={<SymbolIcon name="check" size={16} color="currentColor" />}
                                        label="Куплено"
                                        disabled
                                    />
                                ) : (
                                    <Button
                                        style="primary"
                                        size={32}
                                        label="Купить"
                                        onClick={() => setBought((prev) => ({ ...prev, [deal.id]: true }))}
                                    />
                                )}
                            </div>
                        );
                    })
                )}
            </Section>

            <Section spacingTop={0} spacingBottom={6} gap="None">
                <div className="flex flex-col gap-3 rounded-lg bg-gradient-to-br from-surface-brand-dark to-surface-base-plate p-4">
                    <div className="flex items-center justify-between">
                        <span className="font-sans text-title-s font-bold text-text-base-primary">Ироничная подборка</span>
                        <TextBadge variant="hanoi" size="small" label="Отзыв недели" />
                    </div>
                    <p className="m-0 font-sans text-body-l font-medium text-text-base-primary">
                        «Смотрел „Звёздный патруль 3“ всей семьёй. Теперь у нас есть общий враг — сценарист. Лучшие 39 рублей в моей жизни.»
                    </p>
                    <div className="flex items-center gap-2 font-sans text-caption text-text-base-secondary">
                        <GradeIcon name="rating_solid" size={12} />
                        <span className="font-medium text-text-base-primary">2,8</span>
                        <span>· Андрей, зритель со стажем</span>
                    </div>
                </div>
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { LowRatedSale };
