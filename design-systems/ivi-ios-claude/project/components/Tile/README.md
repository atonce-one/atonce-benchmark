Part, not a section. One small fixed-width tile with a centred avatar or icon above a title; not a poster and not a category chip.
Do not confuse it with a poster or with the chip SimpleTile.
For an icon tile pass genre (any GenreIcon name); the tile picks the icon file itself.
Types: compact, regular, small. Older codename still works: tornor = small.
Copy one of these:
- Compact · letter — <Tile type="compact" />.
- Regular · two lines — <Tile type="regular" avatarColor="#a869f0" />.
- Small — <Tile type="small" avatarColor="#00a5ff" />.
- Image avatar — <Tile title="Анна" avatarImage="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
- Icon — <Tile contentType="icon" />.
- Genre icon — <Tile type="small" contentType="icon" genre="comedy" title="Комедии" />.
- Notification — <Tile showNotification />.
- Disabled — <Tile enabled={false} />.

## Use

`window.Ivi.Tile`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Compact · letter
<Tile type="compact" title="Профиль" avatarLetter="А" />

// Regular · two lines
<Tile type="regular" title="Настройки детского профиля" avatarLetter="Д" avatarColor="#a869f0" />

// Tornor
<Tile type="tornor" title="Мои покупки" avatarLetter="М" avatarColor="#00a5ff" />

// Image avatar
(
            <Tile title="Анна" avatarImage="/asset-manager/ivi/ios/files/images/avatar-preview.png" />
        )

// Icon
<Tile contentType="icon" title="Добавить профиль" />

// Notification
<Tile title="Уведомления" avatarLetter="У" showNotification />

// Disabled
<Tile title="Открыть профиль" avatarLetter="А" enabled={false} onClick={() => {}} />
```

## Props

```ts
type TileTypeCodename = 'compact' | 'regular' | 'tornor';

type TileProps = {
    type?: TileType;
    contentType?: 'avatar' | 'icon';
    title?: Text;
    avatarLetter?: Text;
    avatarColor?: Color;
    avatarImage?: ImagePath;
    genre?: GenreName;
    iconSrc?: ImagePath;
    showNotification?: boolean;
    className?: Text;
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
};

type TileTypeName = keyof typeof TILE_TYPE_CODENAME;

type TileType = TileTypeName | TileTypeCodename;
```
