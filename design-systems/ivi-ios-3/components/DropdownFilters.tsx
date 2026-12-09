import { BlockHeader } from './BlockHeader';
import { Section } from './Section';
import type { ComponentVariants, PropMeta, Range, Text } from './types';

type DropdownFilterItem = {
    header: Text;
};

type DropdownFiltersProps = {
    items?: DropdownFilterItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

const dropdownFiltersDefaultItems: DropdownFilterItem[] = [
    { header: 'Years' },
    { header: 'IVI Rating' },
    { header: 'Countries' },
    { header: 'Quality' },
];

/**
 * Section. A stack of full-width filter rows, each a heading with a downward chevron; not genre chips and not the apply button.
 * Years, rating, countries, quality. Do not confuse it with the horizontal genre row or with the show and reset buttons.
 * Copy one of these:
 * - Default filters — <DropdownFilters />.
 * - Single row — <DropdownFilters items={[{header: 'Жанры'}]} spacingBottom={0} />.
 * @labels ivi, section
 */
const DropdownFilters = ({ items = dropdownFiltersDefaultItems, spacingTop = 0, spacingBottom = 12 }: DropdownFiltersProps) => (
    <Section spacingTop={spacingTop} spacingBottom={spacingBottom} gap="Tight">
        {items.map((item, index) => (
            <div key={index} className="w-full">
                <BlockHeader
                    header={item.header}
                    size="elsys"
                    composition="tebhat"
                    arrowMode="outsideTitle"
                    arrowDirection="down"
                    fullWidth
                />
            </div>
        ))}
    </Section>
);

export const dropdownFiltersMeta = {
    items: { label: 'Filters' },
} satisfies PropMeta<DropdownFiltersProps>;

export const dropdownFiltersVariants = [
    { name: 'Default filters', element: <DropdownFilters /> },
    {
        name: 'Russian copy',
        element: (
            <DropdownFilters
                items={[{ header: 'Годы' }, { header: 'Рейтинг Иви' }, { header: 'Страны' }, { header: 'Качество' }]}
            />
        ),
    },
    { name: 'Single row', element: <DropdownFilters items={[{ header: 'Жанры' }]} spacingBottom={0} /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <DropdownFilters />
    </div>
);

export { DropdownFilters };
export { Preview as DropdownFiltersPreview };
