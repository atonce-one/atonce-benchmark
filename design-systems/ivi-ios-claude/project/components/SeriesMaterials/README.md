Section. A trailers-and-more shelf: a heading over a row of trailer cards; not the player and not the episode list.
Do not put the player here, and do not use it as the season episode list.
Copy one of these:
- Trailers — <SeriesMaterials header="Трейлеры и доп. материалы" materials={[ {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg', title: 'Трейлер', duration: '2 мин'}, {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg', title: 'Тизер', duration: '1 мин'}, {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg', title: 'Со съёмок', duration: '4 мин'}, ]} />.
- Detail page — <SeriesMaterials layout="detail" header="Трейлеры" materials={[ {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg', title: 'Трейлер', duration: '2 мин'}, {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: 'Тизер', duration: '1 мин'}, ]} />.
- No materials — <SeriesMaterials materials={[]} />.

## Use

`window.Ivi.SeriesMaterials`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Trailers
(
            <SeriesMaterials
                header="Трейлеры и доп. материалы"
                materials={[
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg', title: 'Трейлер', duration: '2 мин' },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg', title: 'Тизер', duration: '1 мин' },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg', title: 'Со съёмок', duration: '4 мин' },
                ]}
            />
        )

// Detail page
(
            <SeriesMaterials
                layout="detail"
                header="Трейлеры"
                materials={[
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg', title: 'Трейлер', duration: '2 мин' },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: 'Тизер', duration: '1 мин' },
                ]}
            />
        )

// No materials
<SeriesMaterials header="Трейлеры" materials={[]} />
```

## Props

```ts
type Material = {
    posterUrl: ImagePath;
    title: Text;
    duration: Text;
};

type SeriesMaterialsProps = {
    layout?: 'default' | 'detail';
    header?: Text;
    materials?: Material[];
};
```
