# ivi Icons

Icons are not referenced by path and not by a free-form string. ivi ships a family of typed
components, one file per category. Each takes a `name` from a fixed string union and an optional
`size` from a fixed number union, and resolves the asset itself.

**The name lists are closed.** Nothing checks a name before it runs here, and one outside the list throws and blanks the whole screen.
Never invent an icon name, never build an `/asset-manager/.../images/icons/...` path by
hand, never pass an asset address to an icon component, and never inline an SVG
or use an emoji in place of an icon.

Components that show a genre icon take its name, not a path: `Tile genre="comedy"`,
`GenresFilter` items `{ title, genre }`, `SlimPosterBlock genre`. The name is any `GenreIcon` name.

`size` is forgiving: if the chosen name has no asset at that size the component snaps to the
nearest available one.

```tsx
const { DefaultIcon, SymbolIcon, ArrowIcon } = window.Ivi;

<DefaultIcon name="search" size={20} />
<SymbolIcon name="close" size={16} />
<ArrowIcon name="left" size={20} color="currentColor" className="text-icon-base-tertiary" />
```

Each family is its own component on `window.Ivi`. `Icon` is a thin alias of `DefaultIcon`.

## The 17 components

| Component | Allowed `size` | Default | Icons |
|---|---|---|---|
| `GenreIcon` | 16 / 24 / 32 / 64 | `24` | 48 names |
| `EmotionIcon` | 16 / 20 / 32 / 40 / 56 / 64 / 72 | `32` | 6 names |
| `ArrowIcon` | 8 / 12 / 16 / 20 / 32 / 40 / 56 / 64 / 72 | `16` | 21 names |
| `PlayerIcon` | 12 / 16 / 20 / 32 / 40 / 56 / 72 | `16` | 7 names |
| `PlayerSecondaryIcon` | 12 / 16 / 20 / 32 | `16` | 38 names |
| `QualityIcon` | 32 / 56 | `32` | 11 names |
| `SymbolIcon` | 8 / 12 / 16 / 20 / 32 / 40 / 56 / 72 | `16` | 27 names |
| `PaymentIcon` | 12 / 16 / 20 / 32 / 40 / 56 / 64 / 72 | `16` | 14 names |
| `AdvantageIcon` | 12 / 16 / 20 / 32 / 40 / 56 / 72 | `16` | 7 names |
| `ListIcon` | 16 / 20 / 32 / 40 / 56 | `16` | 3 names |
| `DeviceIcon` | 16 / 20 / 32 / 40 / 56 / 72 | `16` | 11 names |
| `KeyIcon` | 16 / 20 / 32 | `20` | 5 names |
| `GradeIcon` | 12 / 16 / 20 / 32 / 40 / 56 | `16` | 9 names |
| `SharingIcon` | 16 / 20 / 32 / 40 / 56 / 64 / 72 | `16` | 3 names |
| `ContentTypeIcon` | 12 / 16 / 20 / 32 / 40 / 56 / 64 / 72 | `16` | 15 names |
| `DefaultIcon` | 8 / 12 / 16 / 20 / 32 / 40 / 56 / 64 / 72 | `16` | 63 names · extra prop: `bg` |
| `OtherIcon` | 8 / 12 / 16 / 20 / 24 / 32 / 40 / 56 / 64 / 72 | `16` | 37 names |

## Getting the names

The 325 names are not in this file. Before you write your first icon, read them in
ivi icon names.

Then pick `name` verbatim from the union of the component you are using. If the icon you want is
not there, choose the closest one that exists.

## Colour

- Without `color` the icon renders its asset as drawn.
- With `color` it renders as a mask filled with that colour. To use a theme colour, pass
  `color="currentColor"` and set the colour with a token class on the icon:
  `className="text-icon-base-tertiary"`. Never pass `var(--…)` strings.
- A `Color` value from props (a user-chosen accent) may be passed directly.
- `className` is for layout and that colour only.
