Section. Full-width shelf: a heading over a sideways row of wide episode cards with time left and a progress bar; not the video player.
The card inside the shelf is Series. Do not put Player here.
Copy one of these:
- Shelf — <ContinueWatching header="Продолжить просмотр" items={[ {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg', title: '13 клиническая', subtitle: 'Сезон 1, серия 2', remainingTime: 'осталось 12 мин', progress: 65}, {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg', title: '13 клиническая', subtitle: 'Сезон 1, серия 5', remainingTime: 'осталось 28 мин', progress: 35}, ]} />.
- Feed · new episode — <ContinueWatching variant="feed" header="Продолжить просмотр" items={[ {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg', title: '13 клиническая', subtitle: 'Сезон 1, серия 2', progress: 25, newLabel: 'New',}, ]} />.
- Feed · empty — <ContinueWatching variant="feed" items={[]} />.

## Use

`window.Ivi.ContinueWatching`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Shelf
(
            <ContinueWatching
                header="Продолжить просмотр"
                items={[
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg', title: '13 клиническая', subtitle: 'Сезон 1, серия 2', remainingTime: 'осталось 12 мин', progress: 65 },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg', title: '13 клиническая', subtitle: 'Сезон 1, серия 5', remainingTime: 'осталось 28 мин', progress: 35 },
                ]}
            />
        )

// Feed · new episode
(
            <ContinueWatching
                variant="feed"
                header="Продолжить просмотр"
                items={[
                    {
                        posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg',
                        title: '13 клиническая',
                        subtitle: 'Сезон 1, серия 2',
                        progress: 25,
                        newLabel: 'New',
                    },
                ]}
            />
        )

// Feed · several titles
(
            <ContinueWatching
                variant="feed"
                header="Продолжить просмотр"
                items={[
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: '13 клиническая', subtitle: 'Сезон 1, серия 3', progress: 60 },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg', title: '13 клиническая', subtitle: 'Сезон 1, серия 4', progress: 10 },
                ]}
            />
        )

// Feed · empty
<ContinueWatching variant="feed" header="Продолжить просмотр" items={[]} />
```

## Props

```ts
type ContinueItem = {
    newLabel?: Text;
    posterUrl: ImagePath;
    title: Text;
    subtitle?: Text;
    remainingTime?: Text;
    progress?: Range<0, 100>;
};

type ContinueWatchingVariant = 'default' | 'feed';

type ContinueWatchingProps = {
    variant?: ContinueWatchingVariant;
    onItemClick?: (index: number) => void;
    onItemAction?: (index: number) => void;
    header?: Text;
    items?: ContinueItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
```
