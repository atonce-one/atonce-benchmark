Section. A sideways carousel of promo cards that snaps to each slide; not one promo card.
The first slide is immediate and the rest load as it moves. Do not replace it with one PromoCard.
Copy one of these:
- Premieres — <PromoSlider slides={[ {id: '1', image: '/asset-manager/ivi/ios/files/promo/promo-slide-1.webp', logo: '/asset-manager/ivi/ios/files/promo/promo-logo-1.webp', title: 'Премьера', synopsis: 'Захватывающая история о приключениях героя в новом сезоне.', link: '#', badge: 'Новинка',}, {id: '2', image: '/asset-manager/ivi/ios/files/promo/promo-slide-2.webp', logo: '/asset-manager/ivi/ios/files/promo/promo-logo-2.webp', title: 'Сериал', synopsis: 'Драма года уже доступна для просмотра по подписке.', link: '#', buttonText: 'Подробнее',}, ]} />.
- Custom synopsis colour — <PromoSlider slides={[ {id: '3', image: '/asset-manager/ivi/ios/files/promo/promo-slide-3.webp', logo: '/asset-manager/ivi/ios/files/promo/promo-logo-3.webp', title: 'Кино', synopsis: 'Только в этом месяце — эксклюзивная премьера.', link: '#', synopsisColor: '#bff1d2',}, ]} /> (synopsisColor).
- Live · no button — <PromoSlider slides={[ {id: 'live', variant: 'live', image: '/asset-manager/ivi/ios/files/promo/promo-slide-2.webp', logo: '/asset-manager/ivi/ios/files/promo/promo-logo-2.webp', title: 'ЦСКА — Спартак', synopsis: 'Мир РПЛ. Прямая трансляция', link: '#', badge: 'Сегодня в 20:00', showButton: false,}, ]} /> (variant live; showButton false).

## Use

`window.Ivi.PromoSlider`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Premieres
(
            <PromoSlider
                slides={[
                    {
                        id: '1',
                        image: '/asset-manager/ivi/ios/files/promo/promo-slide-1.webp',
                        logo: '/asset-manager/ivi/ios/files/promo/promo-logo-1.webp',
                        title: 'Премьера',
                        synopsis: 'Захватывающая история о приключениях героя в новом сезоне.',
                        link: '#',
                        badge: 'Новинка',
                    },
                    {
                        id: '2',
                        image: '/asset-manager/ivi/ios/files/promo/promo-slide-2.webp',
                        logo: '/asset-manager/ivi/ios/files/promo/promo-logo-2.webp',
                        title: 'Сериал',
                        synopsis: 'Драма года уже доступна для просмотра по подписке.',
                        link: '#',
                        buttonText: 'Подробнее',
                    },
                ]}
            />
        )

// Custom synopsis colour
(
            <PromoSlider
                slides={[
                    {
                        id: '3',
                        image: '/asset-manager/ivi/ios/files/promo/promo-slide-3.webp',
                        logo: '/asset-manager/ivi/ios/files/promo/promo-logo-3.webp',
                        title: 'Кино',
                        synopsis: 'Только в этом месяце — эксклюзивная премьера.',
                        link: '#',
                        synopsisColor: '#bff1d2',
                    },
                ]}
            />
        )

// Live · no button
(
            <PromoSlider
                slides={[
                    {
                        id: 'live',
                        variant: 'live',
                        image: '/asset-manager/ivi/ios/files/promo/promo-slide-2.webp',
                        logo: '/asset-manager/ivi/ios/files/promo/promo-logo-2.webp',
                        title: 'ЦСКА — Спартак',
                        synopsis: 'Мир РПЛ. Прямая трансляция',
                        link: '#',
                        badge: 'Сегодня в 20:00',
                        showButton: false,
                    },
                ]}
            />
        )
```

## Props

```ts
type PromoSlide = {
    variant?: 'content' | 'editorial' | 'live';
    showButton?: boolean;
    id: Text;
    image: ImagePath;
    logo: ImagePath;
    title: Text;
    synopsis: Multiline;
    link: Text;
    buttonText?: Text;
    badge?: Text;
    synopsisColor?: Color;
};

type PromoSliderProps = {
    slides: PromoSlide[];
};
```
