A screen of the product, composed from this system's components: `download.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { useState } from 'react';
import type { ComponentProps } from 'react';
import { Navbar } from './components/Navbar';
import { TabBarApp } from './components/TabBarApp';
import { SeriesDownloadHeader } from './components/SeriesDownloadHeader';
import { EpisodeDownloadList } from './components/EpisodeDownloadList';
import { Section } from './components/Section';
import { Sticky } from './components/Sticky';

/**
 * ## Page: Episodes
 *
 * App download screen from Figma 1:27789. Preview interactions do not download video.
 * Episode thumbnails use stable Asset Manager URLs.
 */
export function EpisodesScreen() {
    const [season, setSeason] = useState(0);
    const [activeTab, setActiveTab] = useState(0);
    const [items, setItems] = useState<NonNullable<ComponentProps<typeof EpisodeDownloadList>['items']>>([
        {
            "id": "s1-e1",
            "posterUrl": "/asset-manager/ivi/ios/files/images/episodes/episode-1.png",
            "title": "Серия 1",
            "duration": "43 мин",
            "state": "completed"
        },
        {
            "id": "s1-e2",
            "posterUrl": "/asset-manager/ivi/ios/files/images/episodes/episode-2.png",
            "title": "Серия 2",
            "duration": "43 мин",
            "state": "idle"
        },
        {
            "id": "s1-e3",
            "posterUrl": "/asset-manager/ivi/ios/files/images/episodes/episode-3.png",
            "title": "Серия 3",
            "duration": "54 мин",
            "state": "idle"
        },
        {
            "id": "s1-e4",
            "posterUrl": "/asset-manager/ivi/ios/files/images/episodes/episode-4.png",
            "title": "Серия 4",
            "duration": "51 мин",
            "state": "idle"
        },
        {
            "id": "s1-e5",
            "posterUrl": "/asset-manager/ivi/ios/files/images/episodes/episode-5.png",
            "title": "Серия 5",
            "duration": "45 мин",
            "state": "downloading",
            "progress": 25
        },
        {
            "id": "s1-e6",
            "posterUrl": "/asset-manager/ivi/ios/files/images/episodes/episode-6.png",
            "title": "Серия 6",
            "duration": "45 мин",
            "state": "idle"
        },
        {
            "id": "s1-e7",
            "posterUrl": "/asset-manager/ivi/ios/files/images/episodes/episode-7.png",
            "title": "Серия 7",
            "duration": "45 мин",
            "state": "idle"
        },
        {
            "id": "s1-e8",
            "posterUrl": "/asset-manager/ivi/ios/files/images/episodes/episode-8.png",
            "title": "Серия 8",
            "duration": "45 мин",
            "state": "idle"
        },
        {
            "id": "s1-e9",
            "posterUrl": "/asset-manager/ivi/ios/files/images/episodes/episode-9.png",
            "title": "Серия 9",
            "duration": "45 мин",
            "state": "idle"
        }
    ]);
    return <>
        <Sticky side="top">
            <Navbar showStatusBar showBackButton onBackClick={() => window.history.back()} />
        </Sticky>
        <SeriesDownloadHeader layout="settings" title="Эпизоды" seriesTitle="Блеск"
            subtitle="Full HD 1080, Русский" settingsLabel="Качество видео и язык"
            description="Загрузка включает в себя все доступные субтитры. Офлайн-просмотр будет доступен только с выбранным качеством видео и языком"
            seasons={[{ id: 's1', label: '1 сезон' }, { id: 's2', label: '2 сезон' }, { id: 's3', label: '3 сезон' }]}
            activeIndex={season} onSeasonChange={setSeason} spacingBottom={6} />
        {season === 0 ? <EpisodeDownloadList items={items} spacingBottom={6}
            onAction={(_, index) => setItems(current => current.map((item, itemIndex) => itemIndex !== index ? item : {
                ...item,
                state: item.state === 'downloading' ? 'paused' : 'downloading',
                progress: item.progress || 0
            }))} /> : <Section spacingBottom={6}>
                <p role="status" className="m-0 font-sans text-body text-text-base-tertiary">
                    Серии этого сезона пока не добавлены
                </p>
            </Section>}
        <Sticky side="bottom">
            <TabBarApp
                activeIndex={activeTab}
                onItemClick={setActiveTab}
                showGradient
            />
        </Sticky>
    </>;
}
```
