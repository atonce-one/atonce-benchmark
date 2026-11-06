import React, { useMemo, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Widget } from '@ds/components/Widget';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { SimilarContent } from '@ds/components/SimilarContent';
import { Sticky } from '@ds/components/Sticky';

type SaleFilm = {
    imageSrc: string;
    rating: number;
    discount: number;
};

const FILMS: SaleFilm[] = [
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_12defe962c46477fb62161e0d14c269a/content', rating: 2.1, discount: 90 },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_7f2b3f919a80408d8718a098da14edec/content', rating: 3.4, discount: 80 },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_4b22f27f54964f00bbb1f2badc3073dd/content', rating: 2.7, discount: 85 },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_68cf1036745148d89bd7f38de08a7223/content', rating: 4.3, discount: 60 },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_d10c175f73114dc6a8a843d2a7728761/content', rating: 3.8, discount: 75 },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_3206ff3bf2fe4c9b9a9029b8885c5e7c/content', rating: 1.9, discount: 90 },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_03f7c7a25a4b41198022676d3c1677ac/content', rating: 4.7, discount: 50 },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_e63f77a266ac4b1fa097ab66e543a0dc/content', rating: 3.1, discount: 80 },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_a92f837c07bc464285460eb0cbbd4c1c/content', rating: 2.4, discount: 85 },
];

const FILTERS: { label: string; max: number }[] = [
    { label: 'Все', max: Infinity },
    { label: 'Ниже 3', max: 3 },
    { label: 'Ниже 4', max: 4 },
    { label: 'Ниже 5', max: 5 },
];

const formatRating = (value: number) => value.toFixed(1).replace('.', ',');

const WIDGET_TITLE = 'Так плохо, что даже хорошо';
const WIDGET_SUBTITLE = '12 фильмов с рейтингом ниже 4';

function LowRatingSaleScreen() {
    const [filterIndex, setFilterIndex] = useState(0);
    const [bundleAdded, setBundleAdded] = useState(false);

    const posters = useMemo(() => {
        const max = FILTERS[filterIndex].max;
        return FILMS.filter((film) => film.rating < max).map((film) => ({
            imageSrc: film.imageSrc,
            textBadgeText: `★ ${formatRating(film.rating)} · −${film.discount}%`,
            textBadgeVariant: 'madrid' as const,
        }));
    }, [filterIndex]);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Распродажа провалов"
                    showExtraButton
                    extraButtonIcon="sort"
                />
            </Sticky>

            <Widget
                title={WIDGET_TITLE}
                subtitle={WIDGET_SUBTITLE}
                config={{ title: WIDGET_TITLE, subtitle: WIDGET_SUBTITLE }}
                buttonLabel={bundleAdded ? 'Набор добавлен в корзину' : 'Купить всё за 299 ₽'}
                buttonVariant="Primary"
                onAction={() => setBundleAdded(true)}
            />

            <CategoryTabs
                spacingTop={4}
                items={FILTERS.map((filter, index) => ({
                    label: filter.label,
                    status: index === filterIndex ? 'selected' : 'idle',
                    showIcon: false,
                }))}
                onItemClick={setFilterIndex}
            />

            <SimilarContent header="Со скидкой до 90%" posters={posters} />
        </>
    );
}

export default LowRatingSaleScreen;
export { LowRatingSaleScreen };
