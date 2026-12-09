Section. A sideways row of category chips, with or without an icon; not genre tiles and not one tab button.
The chip inside the row is SimpleTile. Do not confuse it with GenresFilter or with one ScrollableTabs button.
Copy one of these:
- With icons — <CategoryTabs items={[ {label: 'Все', status: 'selected', showIcon: false}, {label: 'Сериалы', iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_crown.svg'}, {label: 'Фильмы', iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_popcorn.svg'}, {label: 'Детям', iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_dinosaur.svg'}, ]} /> (status selected).
- Subscription — <CategoryTabs variant="subscription" items={[ {label: 'Сериалы', status: 'selected', showIcon: false}, {label: 'Фильмы', showIcon: false}, {label: 'Мини-драмы', showIcon: false}, {label: 'Детям', showIcon: false}, ]} /> (status selected).
- Feed — <CategoryTabs variant="feed" items={[ {label: 'Всё', status: 'selected'}, {label: 'Сериалы'}, {label: 'Фильмы'}, {label: 'Мини-драмы', emphasis: 'outlined'}, {label: 'Мелодрамы'}, ]} /> (status selected).

## Use

`window.Ivi.CategoryTabs`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// With icons
(
            <CategoryTabs
                items={[
                    { label: 'Все', status: 'selected', showIcon: false },
                    { label: 'Сериалы', iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_crown.svg' },
                    { label: 'Фильмы', iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_popcorn.svg' },
                    { label: 'Детям', iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_dinosaur.svg' },
                ]}
            />
        )

// Subscription
(
            <CategoryTabs
                variant="subscription"
                items={[
                    { label: 'Сериалы', status: 'selected', showIcon: false },
                    { label: 'Фильмы', showIcon: false },
                    { label: 'Мини-драмы', showIcon: false },
                    { label: 'Детям', showIcon: false },
                ]}
            />
        )

// Feed
(
            <CategoryTabs
                variant="feed"
                items={[
                    { label: 'Всё', status: 'selected' },
                    { label: 'Сериалы' },
                    { label: 'Фильмы' },
                    { label: 'Мини-драмы', emphasis: 'outlined' },
                    { label: 'Мелодрамы' },
                ]}
            />
        )
```

## Props

```ts
type CategoryTabsVariant = 'default' | 'subscription' | 'feed';

type CategoryTabItem = {
    emphasis?: 'default' | 'outlined';
    label: Text;
    status?: 'idle' | 'selected';
    showIcon?: boolean;
    iconSrc?: ImagePath;
};

type CategoryTabsProps = {
    imageSrc?: ImagePath;
    variant?: CategoryTabsVariant;
    onItemClick?: (index: number) => void;
    items?: CategoryTabItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
```
