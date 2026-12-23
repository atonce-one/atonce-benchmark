Section. A headed row of genre tiles with an icon and a name; not the genre glyph alone and not category chips.
A genres heading over a horizontal row of tiles. Each item takes a genre (any GenreIcon name); the tile picks the icon file itself. Do not pick one GenreIcon, and do not use CategoryTabs.
Copy one of these:
- Default genres — <GenresFilter />.
- Short row — <GenresFilter header="Популярные жанры" genres={[ {title: 'Детективы', genre: 'detective'}, {title: 'Приключения', genre: 'adventure'}, ]} />.

## Use

`window.Ivi.GenresFilter`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Default genres
<GenresFilter />

// Russian copy
(
            <GenresFilter
                header="Жанры"
                genres={[
                    { title: 'Комедии', genre: 'comedy' },
                    { title: 'Драмы', genre: 'drama' },
                    { title: 'Боевики', genre: 'action' },
                    { title: 'Ужасы', genre: 'horror' },
                    { title: 'Фантастика', genre: 'fantastic' },
                ]}
            />
        )

// Short row
(
            <GenresFilter
                header="Популярные жанры"
                genres={[
                    { title: 'Детективы', genre: 'detective' },
                    { title: 'Приключения', genre: 'adventure' },
                ]}
            />
        )
```

## Props

```ts
type GenreItem = {
    title: Text;
    genre?: GenreName;
    iconSrc?: ImagePath;
};

type GenresFilterProps = {
    header?: Text;
    genres?: GenreItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
```
