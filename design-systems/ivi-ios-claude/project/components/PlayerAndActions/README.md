Section only, always full width. Player plus status, slide dots and actions; not the video frame alone and not a shorts feed.
On a title page it includes the status bar and slide dots; in a feed it includes the side actions. Do not replace it with a bare Player or with ShortsFeed.
Copy one of these:
- Trailer · detail page — <PlayerAndActions pinned={false} videoSrc="" autoPlay={false} />.
- Series · slides — <PlayerAndActions pinned={false} variant="series" slides={[ {posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg'}, {posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg'}, {posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg'}, {posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg'}, ]} />.
- Series · no actions — <PlayerAndActions pinned={false} variant="series" videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg" actions={[]} />.
- Feed · with copy — <PlayerAndActions variant="feed" videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" subtitle="Сезон 1, серия 1" text="Больница с необычными пациентами" viewsText="4,4 млн просмотров" actions={['favorite', 'share']} autoPlay={false} />.
- Feed · logo — <PlayerAndActions variant="feed" videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" logoSrc="/asset-manager/ivi/ios/files/images/home/surgeon-logo.png" title="Хирург" subtitle="Сезон 1, серия 1" actions={['favorite', 'share']} autoPlay={false} />.

## Use

`window.Ivi.PlayerAndActions`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Trailer · detail page
<PlayerAndActions pinned={false} videoSrc="" autoPlay={false} />

// Series · slides
(
            <PlayerAndActions
                pinned={false}
                variant="series"
                slides={[
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg' },
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg' },
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg' },
                    { posterSrc: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg' },
                ]}
            />
        )

// Series · no actions
(
            <PlayerAndActions
                pinned={false}
                variant="series"
                videoSrc=""
                posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg"
                actions={[]}
            />
        )

// Feed · with copy
(
            <PlayerAndActions
                variant="feed"
                videoSrc=""
                posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                subtitle="Сезон 1, серия 1"
                text="Больница с необычными пациентами"
                viewsText="4,4 млн просмотров"
                actions={['favorite', 'share']}
                autoPlay={false}
            />
        )

// Feed · logo
(
            <PlayerAndActions
                variant="feed"
                videoSrc=""
                posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                logoSrc="/asset-manager/ivi/ios/files/images/home/surgeon-logo.png"
                title="Хирург"
                subtitle="Сезон 1, серия 1"
                actions={['favorite', 'share']}
                autoPlay={false}
            />
        )
```

## Props

```ts
type PlayerAndActionsProps = {
    logoSrc?: ImagePath;
    title?: Text;
    subtitle?: Text;
    text?: Multiline;
    viewsText?: Text;
    playing?: boolean;
    onPlayingChange?: (playing: boolean) => void;
    pinned?: boolean;
    statusBarLayout?: 'default' | 'compact';
    videoSrc?: ImagePath;
    posterSrc?: ImagePath;
    progress?: Range<0, 100>;
    actions?: ('favorite' | 'download' | 'share')[];
    isFavorite?: boolean;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    variant?: 'default' | 'series' | 'feed';
    slides?: { posterSrc: ImagePath; videoSrc?: ImagePath }[];
    activeIndex?: number;
    onSlideChange?: (index: number) => void;
    showBackButton?: boolean;
    showVolumeButton?: boolean;
    showBadge?: boolean;
    autoPlay?: boolean;
    onBack?: () => void;
    onFavoriteClick?: () => void;
    onDownloadClick?: () => void;
    onShareClick?: () => void;
};
```
