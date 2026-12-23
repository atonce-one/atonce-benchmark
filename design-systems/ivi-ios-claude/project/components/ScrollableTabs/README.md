Part, not a section. A sideways row of tab buttons with edge arrows; not the seasons block and not a category-chip row.
Seasons and filmography put their tabs in this row. Do not replace SeasonsAndEpisodes or CategoryTabs with it.
Copy one of these:
- Small · with count and extra — <ScrollableTabs tabs={[ {id: 'all', title: 'Все'}, {id: 'films', title: 'Фильмы', subscription: '120'}, {id: 'series', title: 'Сериалы', extra: '+5', extraColor: 'green'}, {id: 'cartoons', title: 'Мультфильмы'}, {id: 'soon', title: 'Скоро на Иви', disabled: true}, ]} />.
- Large — <ScrollableTabs size="large" defaultActiveIndex={1} tabs={[ {id: 'season-1', title: '1 сезон'}, {id: 'season-2', title: '2 сезон'}, {id: 'season-3', title: '3 сезон', extra: 'Новый', extraColor: 'green'}, ]} />.
- Without arrows — <ScrollableTabs showArrows={false} defaultActiveIndex={2} tabs={[ {id: 'actor', title: 'Актёр', subscription: '48'}, {id: 'producer', title: 'Продюсер', subscription: '6'}, {id: 'director', title: 'Режиссёр', subscription: '3'}, ]} />.
- All disabled — <ScrollableTabs tabs={[ {id: 'films', title: 'Фильмы', disabled: true}, {id: 'series', title: 'Сериалы', disabled: true}, ]} /> (every tab disabled).
- Empty — <ScrollableTabs tabs={[]} />.

## Use

`window.Ivi.ScrollableTabs`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Small · with count and extra
(
            <ScrollableTabs
                tabs={[
                    { id: 'all', title: 'Все' },
                    { id: 'films', title: 'Фильмы', subscription: '120' },
                    { id: 'series', title: 'Сериалы', extra: '+5', extraColor: 'green' },
                    { id: 'cartoons', title: 'Мультфильмы' },
                    { id: 'soon', title: 'Скоро на Иви', disabled: true },
                ]}
            />
        )

// Large
(
            <ScrollableTabs
                size="large"
                defaultActiveIndex={1}
                tabs={[
                    { id: 'season-1', title: '1 сезон' },
                    { id: 'season-2', title: '2 сезон' },
                    { id: 'season-3', title: '3 сезон', extra: 'Новый', extraColor: 'green' },
                ]}
            />
        )

// Without arrows
(
            <ScrollableTabs
                showArrows={false}
                defaultActiveIndex={2}
                tabs={[
                    { id: 'actor', title: 'Актёр', subscription: '48' },
                    { id: 'producer', title: 'Продюсер', subscription: '6' },
                    { id: 'director', title: 'Режиссёр', subscription: '3' },
                ]}
            />
        )

// All disabled
(
            <ScrollableTabs
                tabs={[
                    { id: 'films', title: 'Фильмы', disabled: true },
                    { id: 'series', title: 'Сериалы', disabled: true },
                ]}
            />
        )

// Empty
<ScrollableTabs tabs={[]} />
```

## Props

```ts
type ScrollableTabsSize = 'small' | 'large';

type TabExtraColor = 'default' | 'green';

type TabItem = {
    id: Text;
    title: Text;
    subscription?: Text;
    extra?: Text;
    extraColor?: TabExtraColor;
    disabled?: boolean;
    panelId?: Text;
};

type ScrollableTabsProps = {
    tabs: TabItem[];
    size?: ScrollableTabsSize;
    activeIndex?: number;
    defaultActiveIndex?: number;
    onTabClick?: (index: number) => void;
    showArrows?: boolean;
    ariaLabel?: Text;
    id?: Text;
};

type TabItemStandaloneProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'title' | 'style'> & {
    title: Text;
    subscription?: Text;
    extra?: Text;
    extraColor?: TabExtraColor;
    active?: boolean;
    disabled?: boolean;
    size?: ScrollableTabsSize;
};
```
