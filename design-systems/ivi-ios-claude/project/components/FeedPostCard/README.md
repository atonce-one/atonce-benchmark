Section. One full-width feed card: wide artwork, a synopsis, a favourite mark and a metric badge; not a promo card.
It can sit on the page background or on a plate. Do not use PromoCard or a wide poster row instead.
Copy one of these:
- Plain · viewers — <FeedPostCard imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами." age="18+" metadata={['фантастика', '1 сезон']} metric={{kind: 'viewers', text: '35 тыс сейчас смотрят'}} /> (kind viewers).
- In favourites · rating — <FeedPostCard imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами." selected metric={{kind: 'rating', text: '8,5'}} />.
- Plate · from favourites — <FeedPostCard imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами." variant="plate" contextLabel="Из избранного" age="18+" />.
- No artwork · feature — <FeedPostCard /> (kind feature).
- Loading — <FeedPostCard title="13 клиническая" imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами." inProgress />.
- Disabled · editorial — <FeedPostCard title="13 клиническая" imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами." enabled={false} metric={{kind: 'editorial', text: 'Выбор Иви'}} /> (kind editorial).

## Use

`window.Ivi.FeedPostCard`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Plain · viewers
(
            <FeedPostCard
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами."
                age="18+"
                metadata={['фантастика', '1 сезон']}
                metric={{ kind: 'viewers', text: '35 тыс сейчас смотрят' }}
            />
        )

// In favourites · rating
(
            <FeedPostCard
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами."
                selected
                metric={{ kind: 'rating', text: '8,5' }}
            />
        )

// Plate · from favourites
(
            <FeedPostCard
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами."
                variant="plate"
                contextLabel="Из избранного"
                age="18+"
            />
        )

// No artwork · feature
(
            <FeedPostCard
                title="История с очень длинным названием"
                text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами."
                metric={{ kind: 'feature', text: 'Сразу интересно', icon: 'magnet' }}
            />
        )

// Loading
(
            <FeedPostCard
                title="13 клиническая"
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами."
                inProgress
            />
        )

// Disabled · editorial
(
            <FeedPostCard
                title="13 клиническая"
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами."
                enabled={false}
                metric={{ kind: 'editorial', text: 'Выбор Иви' }}
            />
        )
```

## Props

```ts
type FeedPostMetric = {
    text: Text;
    kind: 'viewers' | 'rating' | 'feature' | 'editorial';
    icon?: 'blinking_eyes' | 'magnet' | 'balloon' | 'wreath_duo';
};

type FeedPostCardVariant = 'plain' | 'plate';

type FeedPostCardProps = {
    title?: Text;
    imageSrc?: ImagePath;
    text?: Multiline;
    variant?: FeedPostCardVariant;
    age?: '0+' | '6+' | '12+' | '16+' | '18+';
    selected?: boolean;
    onChange?: (selected: boolean) => void;
    onClick?: () => void;
    contextLabel?: Text;
    onContextClick?: () => void;
    metric?: FeedPostMetric;
    metadata?: Text[];
    enabled?: boolean;
    inProgress?: boolean;
    loading?: 'eager' | 'lazy';
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};
```
