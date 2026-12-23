Section. Season tabs over a row of episode cards, with an optional new-episode button; not one episode card and not the player.
The card inside is Series and the tabs are ScrollableTabs. Do not replace it with Player or with one episode.
Copy one of these:
- One season — <SeasonsAndEpisodes />.
- Several seasons — <SeasonsAndEpisodes seasons={[ {id: 's1', title: '1 сезон'}, {id: 's2', title: '2 сезон'}, {id: 's3', title: '3 сезон'}, ]} activeIndex={1} episodes={[ {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: '1 серия', duration: '43 мин'}, {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg', title: '2 серия', duration: '44 мин', isCurrent: true}, {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg', title: '3 серия', duration: '46 мин'}, ]} />.
- Detail · notify button — <SeasonsAndEpisodes layout="detail" />.
- No episodes — <SeasonsAndEpisodes episodes={[]} />.

## Use

`window.Ivi.SeasonsAndEpisodes`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// One season
<SeasonsAndEpisodes />

// Several seasons
(
            <SeasonsAndEpisodes
                seasons={[
                    { id: 's1', title: '1 сезон' },
                    { id: 's2', title: '2 сезон' },
                    { id: 's3', title: '3 сезон' },
                ]}
                activeIndex={1}
                episodes={[
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: '1 серия', duration: '43 мин' },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg', title: '2 серия', duration: '44 мин', isCurrent: true },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg', title: '3 серия', duration: '46 мин' },
                ]}
            />
        )

// Detail · notify button
<SeasonsAndEpisodes layout="detail" notificationText="Уведомлять о новых сериях" />

// No episodes
<SeasonsAndEpisodes episodes={[]} />
```

## Props

```ts
type SeasonTab = {
    id: Text;
    title: Text;
};

type Episode = {
    posterUrl: ImagePath;
    title: Text;
    duration: Text;
    isCurrent?: boolean;
};

type SeasonsAndEpisodesProps = {
    layout?: 'default' | 'detail';
    onSeasonChange?: (index: number) => void;
    notificationText?: Text;
    onNotify?: () => void;
    seasons?: SeasonTab[];
    activeIndex?: number;
    episodes?: Episode[];
};
```
