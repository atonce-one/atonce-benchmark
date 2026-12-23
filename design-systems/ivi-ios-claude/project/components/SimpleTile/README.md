Part, not a section. One compact chip with an optional leading icon and a label; not the category row.
No icon unless iconName or iconSrc is set. matchstick is one content-type picture, not a filler. CategoryTabs is the row of these chips.
Copy one of these:
- Idle — <SimpleTile label="Комедии" iconName="happy_face" />.
- Selected — <SimpleTile label="Награды" iconName="medal" status="selected" />.
- No icon — <SimpleTile label="Все жанры" showIcon={false} />.
- Feed · selected — <SimpleTile variant="feed" label="Всё" status="selected" showIcon={false} />.
- Feed · outlined — <SimpleTile variant="feed" emphasis="outlined" label="Мини-драмы" showIcon={false} />.
- Disabled — <SimpleTile label="Выбрать жанр" enabled={false} onClick={() => {}} />.

## Use

`window.Ivi.SimpleTile`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Idle
<SimpleTile label="Комедии" iconName="happy_face" />

// Selected
<SimpleTile label="Награды" iconName="medal" status="selected" />

// No icon
<SimpleTile label="Все жанры" showIcon={false} />

// Feed · selected
<SimpleTile variant="feed" label="Всё" status="selected" showIcon={false} />

// Feed · outlined
<SimpleTile variant="feed" emphasis="outlined" label="Мини-драмы" showIcon={false} />

// Disabled
<SimpleTile label="Выбрать жанр" enabled={false} onClick={() => {}} />
```

## Props

```ts
type ContentTypeIconName =
    | 'magnet'
    | 'balloon'
    | 'puzzle'
    | 'blinking_eyes'
    | 'unicorn'
    | 'meteorite'
    | 'matchstick'
    | 'happy_face'
    | 'whirlpool'
    | 'cookie'
    | 'cherry'
    | 'medal'
    | 'parchment'
    | 'oscar'
    | 'wreath_duo';

type SimpleTileVariant = 'default' | 'feed';

type SimpleTileStatus = 'idle' | 'selected';

type SimpleTileProps = {
    variant?: SimpleTileVariant;
    emphasis?: 'default' | 'outlined';
    label: Text;
    status?: SimpleTileStatus;
    showIcon?: boolean;
    iconName?: ContentTypeIconName;
    iconSrc?: ImagePath;
    className?: Text;
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
};
```
