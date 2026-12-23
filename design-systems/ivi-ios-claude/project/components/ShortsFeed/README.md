Section only, always full width. A full-screen vertical snap feed of short videos with a side action column and a watch button; not a wide player and not a poster shelf.
Only as this full-screen feed. Do not drop it into a shelf as a card, and do not confuse it with the wide Player.
Copy one of these:
- First slide with video — <ShortsFeed />.
- Second slide · liked — <ShortsFeed activeIndex={1} isLiked activeTabIndex={1} />.
- Without tabs — <ShortsFeed activeIndex={2} tabs={[]} />.
- Frame only — <ShortsFeed tabs={[]} slides={[ {id: 'zhenskoe-delo', posterSrc: '/asset-manager/ivi/ios/files/posters/zhenskoe-delo.jpg', alt: 'Кадр из сериала «Женское дело»', title: 'Женское дело', meta: '2022, 16+, детектив, драма',}, ]} />.

## Use

`window.Ivi.ShortsFeed`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// First slide with video
(
            <div className="shorts-viewport-preview">
                <ShortsFeed />
            </div>
        )

// Second slide · liked
(
            <div className="shorts-viewport-preview">
                <ShortsFeed activeIndex={1} isLiked activeTabIndex={1} />
            </div>
        )

// Without tabs
(
            <div className="shorts-viewport-preview">
                <ShortsFeed activeIndex={2} tabs={[]} />
            </div>
        )

// Frame only
(
            <div className="shorts-viewport-preview">
                <ShortsFeed
                    tabs={[]}
                    slides={[
                        {
                            id: 'zhenskoe-delo',
                            posterSrc: '/asset-manager/ivi/ios/files/posters/zhenskoe-delo.jpg',
                            alt: 'Кадр из сериала «Женское дело»',
                            title: 'Женское дело',
                            meta: '2022, 16+, детектив, драма',
                        },
                    ]}
                />
            </div>
        )
```

## Props

```ts
type ShortsFeedSlide = {
    id: Text;
    posterSrc: ImagePath;
    videoSrc?: ImagePath;
    alt: Text;
    title: Text;
    meta?: Text;
    badgeText?: Text;
    description?: Multiline;
    ctaTitle?: Text;
    ctaSubtitle?: Text;
    likesText?: Text;
    commentsText?: Text;
};

type ShortsFeedProps = {
    slides?: ShortsFeedSlide[];
    activeIndex?: Range<0, 99>;
    onSlideChange?: (index: number) => void;
    tabs?: Text[];
    activeTabIndex?: Range<0, 3>;
    onTabChange?: (index: number) => void;
    isLiked?: boolean;
    onLikeToggle?: (value: boolean) => void;
    onCommentsClick?: (index: number) => void;
    onShare?: (index: number) => void;
    onFavoriteToggle?: (value: boolean) => void;
    onCtaClick?: (index: number) => void;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
};
```
