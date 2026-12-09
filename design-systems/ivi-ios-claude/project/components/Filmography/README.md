Section. A person's filmography: role tabs over a grid of posters; not a cast row and not one poster.
Place it on a person page under the hero. Do not replace it with a cast row or with one PosterApp.
Copy one of these:
- Roles and posters — <Filmography tabs={[ {id: 'director', title: 'Режиссёр'}, {id: 'writer', title: 'Сценарист'}, {id: 'producer', title: 'Продюсер'}, ]} movies={[ {imageSrc: '/asset-manager/ivi/ios/files/posters/alisa.jpg', ageValue: '16+'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/ironiya-sudby.jpg', ageValue: '12+'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/domovenok.jpg', ageValue: '6+'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/lysiy-nyan.jpg', ageValue: '0+'}, ]} />.
- Second role selected — <Filmography tabs={[ {id: 'actor', title: 'Актёр'}, {id: 'director', title: 'Режиссёр'}, ]} defaultActiveIndex={1} movies={[ {imageSrc: '/asset-manager/ivi/ios/files/posters/alisa.jpg'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/domovenok.jpg'}, ]} />.
- Empty — <Filmography tabs={[]} movies={[]} />.

## Use

`window.Ivi.Filmography`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Roles and posters
(
            <Filmography
                tabs={[
                    { id: 'director', title: 'Режиссёр' },
                    { id: 'writer', title: 'Сценарист' },
                    { id: 'producer', title: 'Продюсер' },
                ]}
                movies={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/alisa.jpg', ageValue: '16+' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/ironiya-sudby.jpg', ageValue: '12+' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/domovenok.jpg', ageValue: '6+' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/lysiy-nyan.jpg', ageValue: '0+' },
                ]}
            />
        )

// Second role selected
(
            <Filmography
                tabs={[
                    { id: 'actor', title: 'Актёр' },
                    { id: 'director', title: 'Режиссёр' },
                ]}
                defaultActiveIndex={1}
                movies={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/alisa.jpg' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/domovenok.jpg' },
                ]}
            />
        )

// Empty
<Filmography tabs={[]} movies={[]} spacingBottom={0} />
```

## Props

```ts
type FilmographyTab = {
    id: Text;
    title: Text;
};

type FilmographyMovie = {
    imageSrc: ImagePath;
    ageValue?: Text;
};

type FilmographyProps = {
    tabs?: FilmographyTab[];
    activeIndex?: number;
    defaultActiveIndex?: number;
    onTabClick?: (index: number) => void;
    movies?: FilmographyMovie[];
    spacingBottom?: Range<0, 12>;
};
```
