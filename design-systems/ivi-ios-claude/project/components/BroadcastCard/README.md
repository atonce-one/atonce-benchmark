BroadcastCard.

## Use

`window.Ivi.BroadcastCard`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// On air
(
            <BroadcastCard
                imageSrc="/asset-manager/ivi/ios/files/images/screens/broadcast_zimorodok.png"
                title="Зимородок"
                badge="в эфире"
                meta="Серия 45, сезон 2"
            />
        )
```

## Props

```ts
type BroadcastBadge = 'live' | 'soon';

type BroadcastCardProps = {
    imageSrc: ImagePath;
    title: Text;
    meta?: Text;
    badge?: Text;
    badgeTone?: BroadcastBadge;
};
```
