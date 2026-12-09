import { BlockHeader } from './BlockHeader';
import { Button } from './Button';
import { Section } from './Section';
import type { ComponentVariants, PropMeta, Range, Text } from './types';

type PopularFilterItem = {
    label: Text;
};

type PopularFiltersProps = {
    header?: Text;
    items?: PopularFilterItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

const popularFiltersDefaultItems: PopularFilterItem[] = [
    { label: 'Included with plan' },
    { label: 'Original language' },
    { label: 'With subtitles' },
    { label: 'Downloadable' },
];

/**
 * Section. A popular-filters block: a heading over a two-column grid of pill buttons; not a stack of dropdown rows.
 * A popular heading and a two-column pill grid. Do not confuse it with DropdownFilters.
 * Copy one of these:
 * - Default filters — <PopularFilters />.
 * - Two filters — <PopularFilters header="Быстрый выбор" items={[{label: 'Бесплатные'}, {label: 'Новинки'}]} />.
 * @labels ivi, section
 */
const PopularFilters = ({
    header = 'Popular',
    items = popularFiltersDefaultItems,
    spacingTop = 0,
    spacingBottom = 8,
}: PopularFiltersProps) => (
    <Section spacingTop={spacingTop} spacingBottom={spacingBottom} gap="Small">
        <BlockHeader header={header} size="elsys" composition="tebhat" arrowMode="none" />
        <div className="grid grid-cols-2 gap-2 *:w-full">
            {items.map((item, index) => (
                <Button key={index} style="secondaryOverlay" size={40} label={item.label} />
            ))}
        </div>
    </Section>
);

export const popularFiltersMeta = {
    header: { hideable: true },
    items: { label: 'Filters' },
} satisfies PropMeta<PopularFiltersProps>;

export const popularFiltersVariants = [
    { name: 'Default filters', element: <PopularFilters /> },
    {
        name: 'Russian copy',
        element: (
            <PopularFilters
                header="Популярные"
                items={[
                    { label: 'Входит в подписку' },
                    { label: 'На языке оригинала' },
                    { label: 'С субтитрами' },
                    { label: 'Можно скачать' },
                ]}
            />
        ),
    },
    { name: 'Two filters', element: <PopularFilters header="Быстрый выбор" items={[{ label: 'Бесплатные' }, { label: 'Новинки' }]} /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <PopularFilters />
    </div>
);

export { PopularFilters };
export { Preview as PopularFiltersPreview };
