Section. A grid of quick-action planks with an optional heading and one wide featured plank; not a single plank.
The plank inside is QuickActionPlank. Do not pick one plank instead of the grid.
Copy one of these:
- Mosaic · featured — <QuickActionGrid spacingBottom={0} featuredItem={{title: 'Поделиться подпиской', subtitle: '4 человека могут смотреть вместе с вами'}} items={[ {title: 'Вход по коду', subtitle: 'Подключить устройство', assetType: 'vector'}, {title: 'Настройка рекомендаций', subtitle: 'Рассказать, что мне нравится', assetType: 'vector'}, {title: 'Подключить телевизор', subtitle: 'Нашли в сети Samsung QLED 65', assetType: 'vector'}, ]} />.
- Two columns — <QuickActionGrid title="Две колонки" layout="columns" spacingBottom={0} items={[ {title: 'Вход по коду', subtitle: 'Подключить устройство', assetType: 'vector'}, {title: 'Настройка рекомендаций', subtitle: 'Рассказать, что мне нравится', assetType: 'vector'}, {title: 'Подключить телевизор', subtitle: 'Нашли в сети Samsung QLED 65', assetType: 'vector'}, ]} />.
- Plank children · custom icons — <QuickActionGrid />.
- Disabled and pressed — <QuickActionGrid title="" spacingBottom={0} items={[ {title: 'Недоступно', state: 'disabled'}, {title: 'Нажатие', state: 'pressed'}, ]} /> (state disabled or pressed).
- Empty grid — <QuickActionGrid items={[]} />.

## Use

`window.Ivi.QuickActionGrid`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Mosaic · featured
(
            <QuickActionGrid
                spacingBottom={0}
                featuredItem={{ title: 'Поделиться подпиской', subtitle: '4 человека могут смотреть вместе с вами' }}
                items={[
                    { title: 'Вход по коду', subtitle: 'Подключить устройство', assetType: 'vector' },
                    { title: 'Настройка рекомендаций', subtitle: 'Рассказать, что мне нравится', assetType: 'vector' },
                    { title: 'Подключить телевизор', subtitle: 'Нашли в сети Samsung QLED 65', assetType: 'vector' },
                ]}
            />
        )

// Two columns
(
            <QuickActionGrid
                title="Две колонки"
                layout="columns"
                spacingBottom={0}
                items={[
                    { title: 'Вход по коду', subtitle: 'Подключить устройство', assetType: 'vector' },
                    { title: 'Настройка рекомендаций', subtitle: 'Рассказать, что мне нравится', assetType: 'vector' },
                    { title: 'Подключить телевизор', subtitle: 'Нашли в сети Samsung QLED 65', assetType: 'vector' },
                ]}
            />
        )

// Plank children · custom icons
(
            <QuickActionGrid title="Мои устройства" spacingBottom={0}>
                <QuickActionPlank title="Вход по коду" subtitle="Подключить устройство" assetType="vector" />
                <QuickActionPlank
                    title="Настройка рекомендаций"
                    subtitle="Рассказать, что мне нравится"
                    assetType="vector"
                    icon={<DefaultIcon name="similar" size={32} color="currentColor" className="text-text-base-tertiary" />}
                />
                <QuickActionPlank
                    title="Подключить телевизор"
                    subtitle="Нашли в сети Samsung QLED 65"
                    assetType="vector"
                    icon={<DeviceIcon name="smart_tv" size={32} />}
                />
            </QuickActionGrid>
        )

// Disabled and pressed
(
            <QuickActionGrid
                title=""
                spacingBottom={0}
                items={[
                    { title: 'Недоступно', state: 'disabled' },
                    { title: 'Нажатие', state: 'pressed' },
                ]}
            />
        )

// Empty grid
<QuickActionGrid title="Пустая сетка" spacingBottom={0} items={[]} />
```

## Props

```ts
type QuickActionItem = {
    title?: Text;
    subtitle?: Text;
    assetType?: 'empty' | 'vector' | 'raster';
    imageSrc?: ImagePath;
    imageAlt?: Text;
    state?: 'idle' | 'pressed' | 'disabled';
};

type QuickActionGridProps = {
    title?: Text;
    featured?: ReactNode;
    featuredItem?: QuickActionItem;
    items?: QuickActionItem[];
    layout?: 'mosaic' | 'columns';
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    backgroundColor?: Color;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
    children?: ReactNode;
};
```
