Artwork.

## Use

`window.Ivi.Artwork`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Price
<Artwork imageSrc="/asset-manager/ivi/ios/files/images/screens/offer_price.png" alt="2390 ₽" />

// Check
<Artwork imageSrc="/asset-manager/ivi/ios/files/images/screens/invitation_check.png" alt="" />
```

## Props

```ts
type ArtworkFrame = 'bleed' | 'mark';

type ArtworkProps = {
    imageSrc: ImagePath;
    alt?: Text;
    frame?: ArtworkFrame;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
```
