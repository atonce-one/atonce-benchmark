Part, not a section. One promo card for a title, a collection or a live event, with artwork, synopsis and an optional button; not the carousel.
PromoSlider pages through these cards. Do not place the carousel when one card is enough, and do not use a feed card.
Copy one of these:
- Title · badge — <PromoCard title="13 клиническая" imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" badgeText="Сериал Иви" text="Хирург попадает в больницу, где врачи борются со сверхъестественными силами." />.
- Editorial collection — <PromoCard variant="editorial" title="Больницы с секретами" imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" text="Медицинские драмы и триллеры" badgeText="Подборка редакции" />.
- Live event — <PromoCard variant="live" />.
- Slider · CTA — <PromoCard title="13 клиническая" imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" text="Медицинский триллер" actionTitle="Смотреть" density="slider" />.
- Disabled · long title — <PromoCard enabled={false} />.

## Use

`window.Ivi.PromoCard`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Title · badge
(
            <PromoCard
                title="13 клиническая"
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                badgeText="Сериал Иви"
                text="Хирург попадает в больницу, где врачи борются со сверхъестественными силами."
            />
        )

// Editorial collection
(
            <PromoCard
                variant="editorial"
                title="Больницы с секретами"
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                text="Медицинские драмы и триллеры"
                badgeText="Подборка редакции"
            />
        )

// Live event
<PromoCard variant="live" title="ЦСКА — Спартак" text="Мир РПЛ. Прямая трансляция" badgeText="Сегодня в 20:00 по МСК" />

// Slider · CTA
(
            <PromoCard
                title="13 клиническая"
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                text="Медицинский триллер"
                actionTitle="Смотреть"
                density="slider"
            />
        )

// Disabled · long title
(
            <PromoCard
                title="История с очень длинным названием для всей семьи"
                text="Длинное описание проверяет переносы строк и высоту карточки."
                actionTitle="Смотреть"
                enabled={false}
            />
        )
```

## Props

```ts
type PromoCardVariant = 'content' | 'editorial' | 'live';

type PromoCardDensity = 'feed' | 'slider';

type PromoCardProps = {
    title?: Text;
    imageSrc?: ImagePath;
    logoSrc?: ImagePath;
    text?: Multiline;
    variant?: PromoCardVariant;
    badgeText?: Text;
    actionTitle?: Text;
    href?: Text;
    onClick?: () => void;
    enabled?: boolean;
    loading?: 'eager' | 'lazy';
    density?: PromoCardDensity;
    textColor?: Color;
    className?: Text;
};
```
