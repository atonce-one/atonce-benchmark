Part, not a section. A horizontal bar of favorite, download and share on a poster; not a playback row and not one button.
Dock it to the edge of a poster. Do not confuse it with player controls or with a single Button.
Copy one of these:
- Medium — <CardActions />.
- Small — <CardActions size="small" />.
- Large · favorite active — <CardActions size="large" isFavorite />.
- Docked — <CardActions layout="docked" />.
- Favorite + share — <CardActions actions={['favorite', 'share']} />.
- Vertical · playing — <CardActions layout="vertical" actions={['favorite', 'share', 'play']} isFavorite playing />.

## Use

`window.Ivi.CardActions`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Medium
<CardActions />

// Small
<CardActions size="small" />

// Large · favorite active
<CardActions size="large" isFavorite />

// Docked
<CardActions layout="docked" />

// Favorite + share
<CardActions actions={['favorite', 'share']} />

// Vertical · playing
<CardActions layout="vertical" actions={['favorite', 'share', 'play']} isFavorite playing />
```

## Props

```ts
type CardActionsSize = 'small' | 'medium' | 'large';

type ActionType = 'favorite' | 'download' | 'share' | 'play';

type CardActionsProps = {
    playing?: boolean;
    onPlayClick?: () => void;
    layout?: 'default' | 'docked' | 'vertical';
    size?: CardActionsSize;
    actions?: ActionType[];
    isFavorite?: boolean;
    onFavoriteClick?: () => void;
    onDownloadClick?: () => void;
    onShareClick?: () => void;
};

type ButtonProps = ComponentProps<typeof Button>;
```
