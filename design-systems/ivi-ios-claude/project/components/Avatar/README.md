Part, not a section. One round photo or initial, with an optional select, edit or loading overlay; not a group and not a captioned picker tile.
One circle, used in a header, a cell or a group. Do not confuse it with AvatarGroup or with AvatarPillar, which has a caption under the circle.
Sizes (shape and pixel size): rounded-152, rounded-124, rounded-88, rounded-72, rounded-56, rounded-48, rounded-44, rounded-40, rounded-36, rounded-32, rounded-24, rounded-20, circle-124, circle-88, circle-80, circle-72. Older codenames still work: raffle = rounded-152, rona = rounded-124, cloven = rounded-88, sheza = rounded-72, eros = rounded-56, kira = rounded-48, esprit = rounded-44, toric = rounded-40, dolby = rounded-36, snowey = rounded-32, athena = rounded-24, lugano = rounded-20, raven = circle-124, gatsby = circle-88, essen = circle-80, flare = circle-72.
Copy one of these:
- Photo · rounded-88 — <Avatar size="rounded-88" imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
- Initial · rounded-72 — <Avatar size="rounded-72" />.
- Initial · brand colour — <Avatar size="rounded-56" letterColor="#f30745" />.
- Circle · circle-88 — <Avatar size="circle-88" imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
- Selected — <Avatar size="rounded-88" imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png" hasSelectOverlay />.
- Edit — <Avatar size="rounded-88" imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png" hasEditOverlay />.
- Loading — <Avatar size="rounded-88" imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png" hasLoadingOverlay />.
- Name badge — <Avatar size="rounded-124" imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png" name="Жанна" />.

## Use

`window.Ivi.Avatar`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Photo · cloven
<Avatar size="cloven" imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png" />

// Initial · sheza
<Avatar size="sheza" letter="М" />

// Initial · brand colour
<Avatar size="eros" letter="А" letterColor="#f30745" />

// Circle · gatsby
<Avatar size="gatsby" imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png" />

// Selected
(
            <Avatar
                size="cloven"
                imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png"
                hasSelectOverlay
            />
        )

// Edit
(
            <Avatar
                size="cloven"
                imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png"
                hasEditOverlay
            />
        )

// Loading
(
            <Avatar
                size="cloven"
                imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png"
                hasLoadingOverlay
            />
        )

// Name badge
(
            <Avatar
                size="rona"
                imageSrc="/asset-manager/ivi/ios/files/images/avatar-preview.png"
                name="Жанна"
            />
        )
```

## Props

```ts
type AvatarSizeCodename =
    | 'raffle'
    | 'rona'
    | 'cloven'
    | 'sheza'
    | 'eros'
    | 'kira'
    | 'esprit'
    | 'toric'
    | 'dolby'
    | 'snowey'
    | 'athena'
    | 'lugano'
    | 'raven'
    | 'gatsby'
    | 'essen'
    | 'flare';

type AvatarProps = {
    loading?: 'eager' | 'lazy';
    alt?: Text;
    fallbackImageSrc?: ImagePath;
    size?: AvatarSize;
    imageSrc?: ImagePath;
    letter?: Text;
    letterColor?: Color;
    name?: Text;
    hasSelectOverlay?: boolean;
    hasEditOverlay?: boolean;
    hasLoadingOverlay?: boolean;
    className?: Text;
};

type AvatarSizeName = keyof typeof AVATAR_SIZE_CODENAME;

type AvatarSize = AvatarSizeName | AvatarSizeCodename;
```
