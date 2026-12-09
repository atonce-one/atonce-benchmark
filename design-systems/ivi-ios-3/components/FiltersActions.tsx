import { Button } from './Button';
import { Section } from './Section';
import type { ComponentVariants, PropMeta, Range, Text } from './types';

type FiltersActionStyle = 'primary' | 'player';

type FiltersAction = {
    label: Text;
    style?: FiltersActionStyle;
};

type FiltersActionsProps = {
    actions?: FiltersAction[];
    primaryLabel?: Text;
    secondaryLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

/**
 * Section, bottom of the screen only (filter sheet). A primary apply button stacked over a secondary reset; not the filter rows.
 * Show above, reset below. Do not put it in the middle of the page, and do not use it instead of DropdownFilters.
 * Copy one of these:
 * - Apply and reset — <FiltersActions />.
 * - Apply only — <FiltersActions actions={[{label: 'Показать 248 фильмов', style: 'primary'}]} />.
 * @labels ivi, section
 */
const FiltersActions = ({
    actions,
    primaryLabel = 'Показать результаты',
    secondaryLabel = 'Сбросить фильтры',
    spacingTop = 0,
    spacingBottom = 6,
}: FiltersActionsProps) => {
    const items = actions ?? [
        { label: primaryLabel, style: 'primary' as const },
        { label: secondaryLabel, style: 'player' as const },
    ];
    return (
        <Section spacingTop={spacingTop} spacingBottom={spacingBottom} gap="Tight">
            <div className="flex flex-col gap-3 *:w-full">
                {items.map((item, index) => (
                    <Button
                        key={index}
                        style={item.style ?? (index === 0 ? 'primary' : 'player')}
                        size={48}
                        textAlign="center"
                        fullWidth
                        label={item.label}
                    />
                ))}
            </div>
        </Section>
    );
};

export const filtersActionsMeta = {
    primaryLabel: { hidden: true },
    secondaryLabel: { hidden: true },
    actions: { label: 'Actions' },
} satisfies PropMeta<FiltersActionsProps>;

export const filtersActionsVariants = [
    { name: 'Apply and reset', element: <FiltersActions /> },
    {
        name: 'Russian copy',
        element: (
            <FiltersActions
                actions={[
                    { label: 'Показать результаты', style: 'primary' },
                    { label: 'Сбросить фильтры', style: 'player' },
                ]}
            />
        ),
    },
    { name: 'Apply only', element: <FiltersActions actions={[{ label: 'Показать 248 фильмов', style: 'primary' }]} /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <FiltersActions />
    </div>
);

export { FiltersActions };
export { Preview as FiltersActionsPreview };
