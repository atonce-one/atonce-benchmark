Section. A popular-filters block: a heading over a two-column grid of pill buttons; not a stack of dropdown rows.
A popular heading and a two-column pill grid. Do not confuse it with DropdownFilters.
Copy one of these:
- Default filters — <PopularFilters />.
- Two filters — <PopularFilters header="Быстрый выбор" items={[{label: 'Бесплатные'}, {label: 'Новинки'}]} />.

## Use

`window.Ivi.PopularFilters`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Default filters
<PopularFilters />

// Russian copy
(
            <PopularFilters
                header="Популярные"
                items={[
                    { label: 'Входит в подписку' },
                    { label: 'На языке оригинала' },
                    { label: 'С субтитрами' },
                    { label: 'Можно скачать' },
                ]}
            />
        )

// Two filters
<PopularFilters header="Быстрый выбор" items={[{ label: 'Бесплатные' }, { label: 'Новинки' }]} />
```

## Props

```ts
type PopularFilterItem = {
    label: Text;
};

type PopularFiltersProps = {
    header?: Text;
    items?: PopularFilterItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
```
