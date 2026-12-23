Section. A vertical list of episodes to download, each with a still, title, status and a download action; not the list of finished downloads.
Episodes offered for download. Do not confuse it with DownloadsList or with ChapterCard.
Copy one of these:
- Ready to download — <EpisodeDownloadList />.
- Download states — <EpisodeDownloadList items={[ {id: 'downloading', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg', title: 'Серия 1', duration: '43 мин', state: 'downloading', progress: 25}, {id: 'paused', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg', title: 'Серия 2', duration: '43 мин', state: 'paused', progress: 60}, {id: 'completed', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: 'Серия 3', duration: '54 мин', state: 'completed'}, ]} /> (state downloading or paused or completed).
- Error and unavailable — <EpisodeDownloadList items={[ {id: 'error', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg', title: 'Серия 4', duration: '44 мин', state: 'error'}, {id: 'disabled', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg', title: 'Серия 5', duration: '46 мин', state: 'disabled'}, ]} /> (state error or disabled).
- Without action or still — <EpisodeDownloadList items={[ {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep6.jpg', title: 'Без действия', duration: '43 мин', showDownload: false}, {title: 'Без обложки', duration: '43 мин', showDownload: false}, ]} />.

## Use

`window.Ivi.EpisodeDownloadList`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Ready to download
<EpisodeDownloadList />

// Download states
(
            <EpisodeDownloadList
                items={[
                    { id: 'downloading', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg', title: 'Серия 1', duration: '43 мин', state: 'downloading', progress: 25 },
                    { id: 'paused', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg', title: 'Серия 2', duration: '43 мин', state: 'paused', progress: 60 },
                    { id: 'completed', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: 'Серия 3', duration: '54 мин', state: 'completed' },
                ]}
            />
        )

// Error and unavailable
(
            <EpisodeDownloadList
                items={[
                    { id: 'error', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg', title: 'Серия 4', duration: '44 мин', state: 'error' },
                    { id: 'disabled', posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg', title: 'Серия 5', duration: '46 мин', state: 'disabled' },
                ]}
            />
        )

// Without action or still
(
            <EpisodeDownloadList
                items={[
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep6.jpg', title: 'Без действия', duration: '43 мин', showDownload: false },
                    { title: 'Без обложки', duration: '43 мин', showDownload: false },
                ]}
            />
        )
```

## Props

```ts
type EpisodeDownloadState = 'idle' | 'downloading' | 'paused' | 'completed' | 'error' | 'disabled';

type EpisodeDownloadItem = {
    loading?: 'eager' | 'lazy';
    posterUrl?: ImagePath;
    id?: Text;
    state?: EpisodeDownloadState;
    progress?: Range<0, 100>;
    title: Text;
    duration: Text;
    showDownload?: boolean;
};

type EpisodeDownloadListProps = {
    onAction?: (item: EpisodeDownloadItem, index: number) => void;
    items?: EpisodeDownloadItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
```
