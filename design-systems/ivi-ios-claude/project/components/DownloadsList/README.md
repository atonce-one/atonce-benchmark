Section. A vertical list of downloaded titles, each a wide poster row with size and duration; not one poster row.
Each row is BroadPosterBlock. Do not pick a single row, and do not use it for episodes that are still waiting to download.
Copy one of these:
- Two downloads — <DownloadsList />.
- Single download — <DownloadsList items={[ {posterImage: "/asset-manager/ivi/ios/files/posters/sklif.jpg", title: "Склиф", subtitle: "2,2 ГБ, русский", duration: "83 мин, 18+",}, ]} />.

## Use

`window.Ivi.DownloadsList`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Two downloads
<DownloadsList />

// Single download
(
            <DownloadsList
                items={[
                    {
                        posterImage: "/asset-manager/ivi/ios/files/posters/sklif.jpg",
                        title: "Склиф",
                        subtitle: "2,2 ГБ, русский",
                        duration: "83 мин, 18+",
                    },
                ]}
            />
        )

// Long list
(
            <DownloadsList
                items={[
                    { posterImage: "/asset-manager/ivi/ios/files/posters/sklif.jpg", title: "Склиф", subtitle: "2,2 ГБ, русский", duration: "83 мин, 18+" },
                    { posterImage: "/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg", title: "Золотое дно", subtitle: "1,8 ГБ, русский", duration: "8 серий, 16+" },
                    { posterImage: "/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg", title: "Оперативная память", subtitle: "3,1 ГБ, русский", duration: "12 серий, 16+" },
                    { posterImage: "/asset-manager/ivi/ios/files/posters/belorussky-vokzal.jpg", title: "Белорусский вокзал", subtitle: "1,4 ГБ, русский", duration: "100 мин, 12+" },
                ]}
            />
        )
```

## Props

```ts
type DownloadsListItem = {
    posterImage: ImagePath;
    title: Text;
    subtitle: Text;
    duration: Text;
};

type DownloadsListProps = {
    items?: DownloadsListItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
```
