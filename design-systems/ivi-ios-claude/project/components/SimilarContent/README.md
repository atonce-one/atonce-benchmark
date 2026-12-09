Section. A «more like this» shelf: a heading over a grid of posters; not the feedback question and not one poster.
Badges are optional. Do not confuse it with RecommendationFeedback or with one PosterApp.
Copy one of these:
- Default — <SimilarContent />.
- Detail page — <SimilarContent layout="detail" />.
- Short list — <SimilarContent header="Похожие сериалы" posters={[ {imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', textBadgeText: 'Сериал Иви', textBadgeVariant: 'error'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/sklif.jpg'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/chernobyl-zona.jpg', textBadgeText: 'Хит', textBadgeVariant: 'brand'}, ]} />.

## Use

`window.Ivi.SimilarContent`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Default
<SimilarContent header="Похожие" />

// Detail page
<SimilarContent layout="detail" header="Смотрите также" />

// Short list
(
            <SimilarContent
                header="Похожие сериалы"
                posters={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', textBadgeText: 'Сериал Иви', textBadgeVariant: 'hanoi' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/sklif.jpg' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/chernobyl-zona.jpg', textBadgeText: 'Хит', textBadgeVariant: 'madrid' },
                ]}
            />
        )
```

## Props

```ts
type PosterItem = {
    imageSrc: ImagePath;
    textBadgeText?: Text;
    textBadgeVariant?: TextBadgeVariant;
};

type SimilarContentProps = {
    layout?: 'default' | 'detail';
    header?: Text;
    posters?: PosterItem[];
};
```
