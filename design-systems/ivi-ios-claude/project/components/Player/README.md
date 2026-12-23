Section only, always full width. A 16:9 video frame with back, volume, a badge and progress over the picture; never a small control.
Only as this full-width section. Do not nest it in a card, and do not confuse it with a play button.
Copy one of these:
- Trailer · full chrome — <Player videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg" progress={35} volume="min" />.
- Series · plain back arrow — <Player variant="series" videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" progress={30} showBadge={false} showVolumeButton={false} />.
- Feed — <Player variant="feed" videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" showBadge={false} showBackButton={false} progress={35} />.
- No badge or volume — <Player videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg" progress={50} showBadge={false} showVolumeButton={false} />.
- No progress or back — <Player videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg" showProgress={false} showBackButton={false} volume="off" />.
- Without artwork — <Player videoSrc="" progress={80} volume="max" />.

## Use

`window.Ivi.Player`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Trailer · full chrome
<Player videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg" progress={35} volume="min" />

// Series · plain back arrow
(
            <Player
                variant="series"
                videoSrc=""
                posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                progress={30}
                showBadge={false}
                showVolumeButton={false}
            />
        )

// Feed
(
            <Player
                variant="feed"
                videoSrc=""
                posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                showBadge={false}
                showBackButton={false}
                progress={35}
            />
        )

// No badge or volume
<Player videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg" progress={50} showBadge={false} showVolumeButton={false} />

// No progress or back
<Player videoSrc="" posterSrc="/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg" showProgress={false} showBackButton={false} volume="off" />

// Without artwork
<Player videoSrc="" progress={80} volume="max" />
```

## Props

```ts
type VolumeState = 'off' | 'min' | 'mid' | 'max';

type PlayerVariant = 'default' | 'series' | 'feed';

type PlayerProps = {
    playing?: boolean;
    onPlayingChange?: (playing: boolean) => void;
    onProgressChange?: (progress: number) => void;
    pauseOffscreen?: boolean;
    children?: ReactNode;
    variant?: PlayerVariant;
    videoSrc?: ImagePath;
    posterSrc?: ImagePath;
    progress?: Range<0, 100>;
    volume?: VolumeState;
    showBackButton?: boolean;
    showVolumeButton?: boolean;
    showBadge?: boolean;
    showProgress?: boolean;
    autoPlay?: boolean;
    loop?: boolean;
    className?: Text;
    onBack?: () => void;
    onVolumeClick?: () => void;
};
```
