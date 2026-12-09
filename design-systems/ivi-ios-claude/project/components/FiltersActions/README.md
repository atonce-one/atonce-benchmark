Section, bottom of the screen only (filter sheet). A primary apply button stacked over a secondary reset; not the filter rows.
Show above, reset below. Do not put it in the middle of the page, and do not use it instead of DropdownFilters.
Copy one of these:
- Apply and reset — <FiltersActions />.
- Apply only — <FiltersActions actions={[{label: 'Показать 248 фильмов', style: 'primary'}]} />.

## Use

`window.Ivi.FiltersActions`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Apply and reset
<FiltersActions />

// Russian copy
(
            <FiltersActions
                actions={[
                    { label: 'Показать результаты', style: 'primary' },
                    { label: 'Сбросить фильтры', style: 'player' },
                ]}
            />
        )

// Apply only
<FiltersActions actions={[{ label: 'Показать 248 фильмов', style: 'primary' }]} />
```

## Props

```ts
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
```
