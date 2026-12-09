Part, not a section. A genre pictogram (comedy, drama, anime, sport and the rest); not a content-type mark and not a general icon.
Sits on a GenresFilter tile. Do not use it for a feed content type or as DefaultIcon.
name is any glyph from this component's union. Copy a row for the size or the tint:
- Comedy · 24 — <GenreIcon name="comedy" />.
- Small · 16 — <GenreIcon name="horror" size={16} />.
- Large · 64 — <GenreIcon name="drama" size={64} />.
- Tinted · tertiary — <GenreIcon name="sport" color="currentColor" className="text-icon-base-tertiary" />.

## Use

`window.Ivi.GenreIcon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Comedy · 24
<GenreIcon name="comedy" />

// Anime · 24
<GenreIcon name="anime" />

// Small · 16
<GenreIcon name="horror" size={16} />

// Large · 64
<GenreIcon name="drama" size={64} />

// Tinted · tertiary
<GenreIcon name="sport" color="currentColor" className="text-icon-base-tertiary" />
```

## Props

```ts
type GenreName = "action" | "adult" | "adventure" | "american" | "anime" | "arthouse" | "biography" | "classic" | "comedy" | "comics" | "criminal" | "detective" | "disaster" | "documentary" | "dorama" | "drama" | "erotica" | "family" | "fantastic" | "fantasy" | "feature_length" | "foreign" | "historical" | "horror" | "interview" | "kids" | "latino" | "learning" | "medicine" | "melodrama" | "military" | "minidrama" | "multiseries" | "music" | "musical" | "mute" | "mystic" | "noir" | "russian" | "screening" | "short_length" | "soviet" | "spectacle" | "sport" | "thriller" | "turkish" | "tv_show" | "western";

type GenreIconSize = 16 | 24 | 32 | 64;

type GenreIconProps = {
    name: GenreName;
    size?: GenreIconSize;
    className?: Text;
    color?: Color;
};
```
