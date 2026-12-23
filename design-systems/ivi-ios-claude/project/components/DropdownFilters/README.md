Section. A stack of full-width filter rows, each a heading with a downward chevron; not genre chips and not the apply button.
Years, rating, countries, quality. Do not confuse it with the horizontal genre row or with the show and reset buttons.
Copy one of these:
- Default filters — <DropdownFilters />.
- Single row — <DropdownFilters items={[{header: 'Жанры'}]} spacingBottom={0} />.

## Use

`window.Ivi.DropdownFilters`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Default filters
<DropdownFilters />

// Russian copy
(
            <DropdownFilters
                items={[{ header: 'Годы' }, { header: 'Рейтинг Иви' }, { header: 'Страны' }, { header: 'Качество' }]}
            />
        )

// Single row
<DropdownFilters items={[{ header: 'Жанры' }]} spacingBottom={0} />
```

## Props

```ts
type DropdownFilterItem = {
    header: Text;
};

type DropdownFiltersProps = {
    items?: DropdownFilterItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
```
