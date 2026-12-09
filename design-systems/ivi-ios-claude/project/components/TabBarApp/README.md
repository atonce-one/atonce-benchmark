Section, bottom of the screen only. A row of icon-and-label tabs, one of them current; not the top app bar.
The bottom app bar. Do not put it at the top, and do not use it instead of Navbar.
Copy one of these:
- My Stuff active — <TabBarApp activeIndex={3} />.
- Home active · no gradient — <TabBarApp activeIndex={0} showGradient={false} />.
- With player · playing — <TabBarApp variant="withPlayer" activeIndex={2} animateOnScroll={false} parentBottomPadding={0} player={{title: 'Part 1', subtitle: 'Shadows of the Teutons', imageSrc: '/asset-manager/ivi/ios/files/images/mini-player-cover.png', playing: true, progress: 50,}} /> (playing true).
- With player · loading — <TabBarApp variant="withPlayer" activeIndex={2} animateOnScroll={false} parentBottomPadding={0} player={{title: 'Part 1', subtitle: 'Shadows of the Teutons', inProgress: true, progress: 0}} />.
- With player · disabled — <TabBarApp variant="withPlayer" animateOnScroll={false} parentBottomPadding={0} player={{title: 'Part 1', imageSrc: '/asset-manager/ivi/ios/files/images/mini-player-cover.png', enabled: false, playing: false, progress: 25,}} /> (enabled false; playing false).
- Home indicator only — <TabBarApp variant="indicatorOnly" />.

## Use

`window.Ivi.TabBarApp`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// My Stuff active
<TabBarApp activeIndex={3} animateOnScroll={false} parentBottomPadding={0} />

// Home active · no gradient
<TabBarApp activeIndex={0} showGradient={false} animateOnScroll={false} parentBottomPadding={0} />

// With player · playing
(
            <TabBarApp
                variant="withPlayer"
                activeIndex={2}
                animateOnScroll={false}
                parentBottomPadding={0}
                player={{
                    title: 'Part 1',
                    subtitle: 'Shadows of the Teutons',
                    imageSrc: '/asset-manager/ivi/ios/files/images/mini-player-cover.png',
                    playing: true,
                    progress: 50,
                }}
            />
        )

// With player · loading
(
            <TabBarApp
                variant="withPlayer"
                activeIndex={2}
                animateOnScroll={false}
                parentBottomPadding={0}
                player={{ title: 'Part 1', subtitle: 'Shadows of the Teutons', inProgress: true, progress: 0 }}
            />
        )

// With player · disabled
(
            <TabBarApp
                variant="withPlayer"
                animateOnScroll={false}
                parentBottomPadding={0}
                player={{
                    title: 'Part 1',
                    imageSrc: '/asset-manager/ivi/ios/files/images/mini-player-cover.png',
                    enabled: false,
                    playing: false,
                    progress: 25,
                }}
            />
        )

// Home indicator only
<TabBarApp variant="indicatorOnly" />
```

## Props

```ts
type GenreIconName = ComponentProps<typeof GenreIcon>['name'];

type DefaultIconName = ComponentProps<typeof DefaultIcon>['name'];

type TabBarAppItem = {
    icon: Text;
    iconSrc?: ImagePath;
    iconType?: Text;
    label: Text;
    href?: Text;
    isWide?: boolean;
};

type TabBarAppPlayer = {
    title: Text;
    subtitle?: Text;
    imageSrc?: ImagePath;
    playing?: boolean;
    progress?: Range<0, 100>;
    inProgress?: boolean;
    enabled?: boolean;
    onPlayingChange?: (playing: boolean) => void;
    onClick?: () => void;
};

type TabBarAppProps = {
    hrefs?: (string | undefined)[];
    variant?: 'default' | 'withPlayer' | 'indicatorOnly';
    player?: TabBarAppPlayer;
    /* @deprecated Both values use the shared app geometry and scroll behavior. Omit on pages. */
    layout?: 'adaptive' | 'fixed';
    onItemClick?: (index: number) => void;
    /* @deprecated Use hrefs. Existing item icons, labels and widths are ignored so all screens share the app navigation. */
    items?: TabBarAppItem[];
    activeIndex?: number;
    showGradient?: boolean;
    animateOnScroll?: boolean;
    collapseDistance?: number;
    compactItemWidth?: number;
    parentBottomPadding?: number;
};
```
