Part, not a section. One subscription bundle card: brand badges, status, feature chips and actions; not the subscriptions shelf.
It sits in MySubscriptions or MoreSubscriptions. Do not take the whole shelf.
Copy one of these:
- Default — <SubscriptionCard title="ivi" description="Фильмы, сериалы и мультфильмы без рекламы в 4K." subscriptionBadges={[{brand: "ivi"}]} textBadges={["4K", "Без рекламы", "Скачивание"]} buttonText="Подключить" />.
- Active · two buttons — <SubscriptionCard title="ivi + Amediateka" description="Подписка действует до 12 августа 2026 года." status="active" subscriptionBadges={[{brand: "ivi"}, {brand: "amediateka"}]} textBadges={["Сериалы HBO"]} showSecondButton buttonText="Продлить" secondButtonText="Управлять" />.
- Expired — <SubscriptionCard title="Кинопоиск" description="Подписка истекла. Возобновите, чтобы продолжить смотреть." status="unactive" subscriptionBadges={[{brand: "kinopoisk", style: "transparent"}]} buttonStyle="primary" buttonText="Возобновить" />.
- With posters — <SubscriptionCard title="ivi + Amediateka" description="Расширенный каталог" status="unactive" statusText="приостановлена 13 июля 2024" showPosterBlock posters={[ {imageSrc: "/asset-manager/ivi/ios/files/posters/sklif.jpg", alt: "Склиф"}, {imageSrc: "/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg", alt: "Золотое дно"}, {imageSrc: "/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg", alt: "Оперативная память"}, ]} subscriptionBadges={[{brand: "ivi", style: "brand"}, {brand: "amediateka", style: "white"}]} textBadges={["Премиальные сериалы", "Новинки"]} buttonStyle="primary" buttonText="Подключить от 299 ₽ в месяц" />.
- Unavailable — <SubscriptionCard title="Paramount+" description="Подписка временно недоступна в вашем регионе." availability="unavailable" subscriptionBadges={[{brand: "paramount"}]} />.
- Payment failed · grace period — <SubscriptionCard title="Иви" description="Доступ сохранится до 12 декабря. Обновите карту, чтобы не прерывать просмотр." status="unactive" statusText="не удалось списать 399 ₽ · осталось 3 дня" subscriptionBadges={[{brand: "ivi", style: "brand"}]} showSecondButton secondButtonText="Обновить оплату" buttonText="Другие тарифы" />.
- Cancelled · active until end of period — <SubscriptionCard title="Иви" description="Автопродление отключено. Все фильмы и сериалы доступны до конца оплаченного периода." status="active" statusText="отменена · действует до 12 декабря" subscriptionBadges={[{brand: "ivi", style: "brand"}]} buttonStyle="primary" buttonText="Возобновить за 399 ₽" />.
- Trial — <SubscriptionCard title="Иви" description="Потом 399 ₽ в месяц. Отключить можно в любой момент." status="active" statusText="пробный период до 14 октября" subscriptionBadges={[{brand: "ivi", style: "brand"}]} textBadges={["Фильмы", "Сериалы", "Детям"]} buttonText="Управлять" />.

## Use

`window.Ivi.SubscriptionCard`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Default
(
            <SubscriptionCard
                title="ivi"
                description="Фильмы, сериалы и мультфильмы без рекламы в 4K."
                subscriptionBadges={[{ brand: "ivi" }]}
                textBadges={["4K", "Без рекламы", "Скачивание"]}
                buttonText="Подключить"
            />
        )

// Active · two buttons
(
            <SubscriptionCard
                title="ivi + Amediateka"
                description="Подписка действует до 12 августа 2026 года."
                status="active"
                subscriptionBadges={[{ brand: "ivi" }, { brand: "amediateka" }]}
                textBadges={["Сериалы HBO"]}
                showSecondButton
                buttonText="Продлить"
                secondButtonText="Управлять"
            />
        )

// Expired
(
            <SubscriptionCard
                title="Кинопоиск"
                description="Подписка истекла. Возобновите, чтобы продолжить смотреть."
                status="unactive"
                subscriptionBadges={[{ brand: "kinopoisk", style: "danika" }]}
                buttonStyle="primary"
                buttonText="Возобновить"
            />
        )

// With posters
(
            <SubscriptionCard
                title="ivi + Amediateka"
                description="Расширенный каталог"
                status="unactive"
                statusText="приостановлена 13 июля 2024"
                showPosterBlock
                posters={[
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/sklif.jpg", alt: "Склиф" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg", alt: "Золотое дно" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg", alt: "Оперативная память" },
                ]}
                subscriptionBadges={[{ brand: "ivi", style: "linus" }, { brand: "amediateka", style: "azom" }]}
                textBadges={["Премиальные сериалы", "Новинки"]}
                buttonStyle="primary"
                buttonText="Подключить от 299 ₽ в месяц"
            />
        )

// Unavailable
(
            <SubscriptionCard
                title="Paramount+"
                description="Подписка временно недоступна в вашем регионе."
                availability="unavailable"
                subscriptionBadges={[{ brand: "paramount" }]}
            />
        )

// Payment failed · grace period
(
            <SubscriptionCard
                title="Иви"
                description="Доступ сохранится до 12 декабря. Обновите карту, чтобы не прерывать просмотр."
                status="unactive"
                statusText="не удалось списать 399 ₽ · осталось 3 дня"
                subscriptionBadges={[{ brand: "ivi", style: "linus" }]}
                showSecondButton
                secondButtonText="Обновить оплату"
                buttonText="Другие тарифы"
            />
        )

// Cancelled · active until end of period
(
            <SubscriptionCard
                title="Иви"
                description="Автопродление отключено. Все фильмы и сериалы доступны до конца оплаченного периода."
                status="active"
                statusText="отменена · действует до 12 декабря"
                subscriptionBadges={[{ brand: "ivi", style: "linus" }]}
                buttonStyle="primary"
                buttonText="Возобновить за 399 ₽"
            />
        )

// Trial
(
            <SubscriptionCard
                title="Иви"
                description="Потом 399 ₽ в месяц. Отключить можно в любой момент."
                status="active"
                statusText="пробный период до 14 октября"
                subscriptionBadges={[{ brand: "ivi", style: "linus" }]}
                textBadges={["Фильмы", "Сериалы", "Детям"]}
                buttonText="Управлять"
            />
        )
```

## Props

```ts
type SubscriptionBadgeItem = {
    brand: "ivi" | "amediateka" | "paramount" | "start" | "currency_ruble" | "tv" | "pull" | "reposition_ivi" | "kinopoisk" | "yandexPlus";
    style?: "brand" | "white" | "dark" | "transparent" | "linus" | "azom" | "gwyn" | "danika";
};

type StatusType = "noStatus" | "active" | "unactive";

type AvailabilityType = "available" | "unavailable";

type PosterItem = {
    imageSrc: ImagePath;
    alt?: Text;
};

type SubscriptionCardProps = {
    title: Text;
    description: Multiline;
    status?: StatusType;
    availability?: AvailabilityType;
    statusText?: Text;
    showPosterBlock?: boolean;
    posters?: PosterItem[];
    showSubscriptionBadges?: boolean;
    subscriptionBadges?: SubscriptionBadgeItem[];
    showTextBadges?: boolean;
    textBadges?: Text[];
    showButton?: boolean;
    buttonText?: Text;
    buttonStyle?: "primary" | "player" | "kioshi" | "iekichi";
    showSecondButton?: boolean;
    secondButtonText?: Text;
    onButtonClick?: () => void;
    onSecondButtonClick?: () => void;
    className?: Text;
};
```
