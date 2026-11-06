import React, { useMemo, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Widget } from '@ds/components/Widget';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { GradeIcon } from '@ds/components/GradeIcon';

const PRICES: Record<string, number> = {
    'lysiy-nyan': 119,
    'operativnaya-pamyat': 89,
    'kurier': 149,
};

const formatPrice = (price: number) => `${price.toLocaleString('ru-RU')} ₽`;
const formatRating = (rating: number) => rating.toLocaleString('ru-RU', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

type ResaleTitle = {
    id: string;
    title: string;
    year: number;
    userRating: number;
    price: number;
    imageSrc: string;
};

type CandidateResaleTitleListProps = {
    items: ResaleTitle[];
    selectedIds: string[];
    onSelectionChange: (ids: string[]) => void;
    spacingTop?: number;
};

function CandidateResaleTitleList({ items, selectedIds, onSelectionChange }: CandidateResaleTitleListProps) {
    const allSelected = items.length > 0 && items.every((item) => selectedIds.includes(item.id));

    const toggle = (id: string) => {
        onSelectionChange(selectedIds.includes(id) ? selectedIds.filter((x) => x !== id) : [...selectedIds, id]);
    };

    const toggleAll = () => {
        onSelectionChange(allSelected ? [] : items.map((item) => item.id));
    };

    return (
        <section className="mt-4 rounded-lg bg-surface-base-plate p-2 font-sans text-text-base-primary">
            <div className="flex items-center justify-between px-2 pb-1 pt-2">
                <span className="text-callout font-medium text-text-base-secondary">
                    {`Выбрано ${selectedIds.length} из ${items.length}`}
                </span>
                <button
                    type="button"
                    onClick={toggleAll}
                    className="text-callout font-medium text-text-brand-primary"
                >
                    {allSelected ? 'Снять выбор' : 'Выбрать все'}
                </button>
            </div>

            <ul className="flex flex-col">
                {items.map((item, index) => {
                    const selected = selectedIds.includes(item.id);
                    return (
                        <li key={item.id}>
                            {index > 0 && (
                                <div className="pl-20 pr-2">
                                    <div className="h-px bg-border-overlay-subtle" />
                                </div>
                            )}
                            <button
                                type="button"
                                role="checkbox"
                                aria-checked={selected}
                                onClick={() => toggle(item.id)}
                                className={[
                                    'flex w-full items-center gap-4 rounded-md px-2 py-3 text-left',
                                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-base-primary',
                                    selected ? 'bg-surface-base-plate' : '',
                                ].join(' ')}
                            >
                                <img
                                    src={item.imageSrc}
                                    alt={item.title}
                                    className="aspect-poster w-14 shrink-0 rounded-sm object-cover"
                                />

                                <div className="flex min-w-0 flex-1 flex-col gap-1">
                                    <span className="line-clamp-2 text-body font-medium text-text-base-primary">
                                        {item.title}
                                    </span>
                                    <span className="flex flex-wrap items-center gap-1.5 text-footnote font-regular text-text-base-tertiary">
                                        <span>{item.year}</span>
                                        <span aria-hidden="true">·</span>
                                        <span className="inline-flex items-center gap-1 rounded-sm bg-surface-base-plate px-1.5 py-0.5 text-text-base-tertiary">
                                            <GradeIcon name="rating_solid" size={12} className="text-icon-base-tertiary" />
                                            {`Ваша оценка ${formatRating(item.userRating)}`}
                                        </span>
                                    </span>
                                </div>

                                <div className="flex shrink-0 items-center gap-3">
                                    <span
                                        className={[
                                            'text-body font-bold',
                                            selected ? 'text-text-success-primary' : 'text-text-base-tertiary',
                                        ].join(' ')}
                                    >
                                        {`+${formatPrice(item.price)}`}
                                    </span>
                                    <span
                                        aria-hidden="true"
                                        className={[
                                            'inline-flex size-5 shrink-0 items-center justify-center rounded-sm',
                                            selected ? 'bg-surface-brand-primary text-text-base-primary' : 'bg-surface-base-elevated',
                                        ].join(' ')}
                                    >
                                        {selected ? (
                                            <svg viewBox="0 0 16 16" className="size-3" fill="none">
                                                <path d="M3 8.2 6.2 11.5 13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        ) : null}
                                    </span>
                                </div>
                            </button>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

function LowRatedSaleScreen() {
    const [selectedIds, setSelectedIds] = useState<string[]>(['lysiy-nyan', 'operativnaya-pamyat']);

    const total = useMemo(
        () => selectedIds.reduce((sum, id) => sum + (PRICES[id] ?? 0), 0),
        [selectedIds],
    );
    const count = selectedIds.length;
    const nothingSelected = count === 0;

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton showTitle title="Продать фильмы" />
            </Sticky>

            <Widget
                title="Вы оценили их ниже 5"
                subtitle={
                    nothingSelected
                        ? 'Отметьте фильмы, которые хотите продать.'
                        : `За выбранные фильмы вы получите ${formatPrice(total)} на баланс.`
                }
                buttonLabel={nothingSelected ? 'Продать выбранные' : `Продать выбранные · ${count}`}
                buttonVariant="Primary"
                buttonDisabled={nothingSelected}
                onAction={() => setSelectedIds([])}
            />

            <CandidateResaleTitleList
                spacingTop={4}
                selectedIds={selectedIds}
                onSelectionChange={setSelectedIds}
                items={[
                    {
                        id: 'lysiy-nyan',
                        title: 'Лысый нянька: Спецзадание',
                        year: 2005,
                        userRating: 3.2,
                        price: 119,
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_12defe962c46477fb62161e0d14c269a/content',
                    },
                    {
                        id: 'operativnaya-pamyat',
                        title: 'Оперативная память',
                        year: 2019,
                        userRating: 2.8,
                        price: 89,
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4ee88d9bfb2a4e9cbe9105045302e392/content',
                    },
                    {
                        id: 'kurier',
                        title: 'Курьер',
                        year: 1986,
                        userRating: 4.1,
                        price: 149,
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_7f2b3f919a80408d8718a098da14edec/content',
                    },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={3} showGradient />
            </Sticky>
        </>
    );
}

export default LowRatedSaleScreen;
export { LowRatedSaleScreen };
