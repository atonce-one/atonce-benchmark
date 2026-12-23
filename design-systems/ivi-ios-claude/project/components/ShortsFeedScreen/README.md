A screen of the product, composed from this system's components: `shorts_feed.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { useState } from 'react';
import { StatusBar } from './components/StatusBar';
import { TabBarApp } from './components/TabBarApp';
import { ShortsFeed } from './components/ShortsFeed';
import { Sticky } from './components/Sticky';

/**
 * ## Page: shorts_feed
 *
 * Полноэкранная лента коротких видео Иви: одна секция `ShortsFeed` на всю высоту
 * вьюпорта с вертикальным снап-скроллом. Хром закреплён поверх кадра:
 * прозрачный `StatusBar` сверху и `TabBarApp` снизу, оба с `disableBodyPadding`.
 *
 * Видео и постеры — пары из Asset Manager `ivi/ios/files/cinema-tiktok/videos`
 * и `cinema-tiktok/covers`. Переключатель «Для вас / Подписки» выключен через `tabs={[]}`.
 */

export function ShortsFeedScreen() {
    const [activeSlide, setActiveSlide] = useState(0);
    const [liked, setLiked] = useState(false);

    return (
        <>
            <Sticky side="top" disableBodyPadding zIndex={20}>
                <StatusBar layout="compact" surface="transparent" />
            </Sticky>

            <ShortsFeed
                activeIndex={activeSlide}
                onSlideChange={(index) => setActiveSlide(index)}
                tabs={[]}
                isLiked={liked}
                onLikeToggle={(value) => setLiked(value)}
                onCommentsClick={(index) => setActiveSlide(index)}
                onShare={(index) => setActiveSlide(index)}
                onFavoriteToggle={() => undefined}
                onCtaClick={(index) => setActiveSlide(index)}
                spacingTop={0}
                spacingBottom={0}
                sidePadding="None"
                slides={[
                    {
                        id: "dva-kapitana",
                        posterSrc: "/asset-manager/ivi/ios/files/cinema-tiktok/covers/02_neon_light_man.jpg",
                        videoSrc: "/asset-manager/ivi/ios/files/cinema-tiktok/videos/02_neon_light_man.mp4",
                        alt: "Кадр из сериала «Два капитана»",
                        title: "Два капитана",
                        meta: "2024 · 12+ · приключения, драма",
                        badgeText: "Новинка",
                        description: "Мальчик из маленького города даёт себе клятву найти пропавшую полярную экспедицию — и держит слово всю жизнь.",
                        ctaTitle: "Смотреть",
                        ctaSubtitle: "Сезон 1, серия 3",
                        likesText: "76,4 тыс",
                        commentsText: "1 128"
                    },
                    {
                        id: "zhelty-glaz-tigra",
                        posterSrc: "/asset-manager/ivi/ios/files/cinema-tiktok/covers/03_city_night_01.jpg",
                        videoSrc: "/asset-manager/ivi/ios/files/cinema-tiktok/videos/03_city_night_01.mp4",
                        alt: "Кадр из сериала «Жёлтый глаз тигра»",
                        title: "Жёлтый глаз тигра",
                        meta: "2019 · 18+ · криминал, драма",
                        badgeText: "Хит",
                        description: "История дружбы, любви и большой беды вокруг янтаря, за которым идёт охота на всём побережье Балтики.",
                        ctaTitle: "Смотреть",
                        ctaSubtitle: "Сезон 1, серия 1",
                        likesText: "54,1 тыс",
                        commentsText: "913"
                    },
                    {
                        id: "operativnaya-pamyat",
                        posterSrc: "/asset-manager/ivi/ios/files/cinema-tiktok/covers/04_portrait_02.jpg",
                        videoSrc: "/asset-manager/ivi/ios/files/cinema-tiktok/videos/04_portrait_02.mp4",
                        alt: "Кадр из фильма «Оперативная память»",
                        title: "Оперативная память",
                        meta: "2024 · 16+ · фантастика, триллер",
                        badgeText: "Только в Иви",
                        description: "Герой теряет память каждые сутки и по обрывкам записей пытается понять, кто и зачем стёр его прошлое.",
                        ctaTitle: "Смотреть",
                        ctaSubtitle: "Фильм, 1 ч 47 мин",
                        likesText: "39,8 тыс",
                        commentsText: "648"
                    },
                    {
                        id: "po-bratski",
                        posterSrc: "/asset-manager/ivi/ios/files/cinema-tiktok/covers/06_couple_park.jpg",
                        videoSrc: "/asset-manager/ivi/ios/files/cinema-tiktok/videos/06_couple_park.mp4",
                        alt: "Кадр из сериала «По-братски»",
                        title: "По-братски",
                        meta: "2023 · 16+ · комедия",
                        badgeText: "Новый сезон",
                        description: "Два брата, которые не выносят друг друга, вынуждены вместе вести семейное дело — и каждый день это заканчивается скандалом.",
                        ctaTitle: "Смотреть",
                        ctaSubtitle: "Сезон 2, серия 5",
                        likesText: "21,6 тыс",
                        commentsText: "402"
                    },
                    {
                        id: "nochnoy-gorod",
                        posterSrc: "/asset-manager/ivi/ios/files/cinema-tiktok/covers/09_street_mood.jpg",
                        videoSrc: "/asset-manager/ivi/ios/files/cinema-tiktok/videos/09_street_mood.mp4",
                        alt: "Кадр из сериала «Ночной город»",
                        title: "Ночной город",
                        meta: "2025 · 18+ · триллер",
                        badgeText: "Премьера",
                        description: "Курьер ночной смены случайно становится свидетелем сделки, после которой его ищут все — и полиция, и те, кто платит полиции.",
                        ctaTitle: "Смотреть",
                        ctaSubtitle: "Сезон 1, серия 2",
                        likesText: "12,3 тыс",
                        commentsText: "231"
                    },
                    {
                        id: "svoy-krug",
                        posterSrc: "/asset-manager/ivi/ios/files/cinema-tiktok/covers/07_fashion_portrait.jpg",
                        videoSrc: "/asset-manager/ivi/ios/files/cinema-tiktok/videos/07_fashion_portrait.mp4",
                        alt: "Кадр из сериала «Свой круг»",
                        title: "Свой круг",
                        meta: "2024 · 16+ · драма",
                        badgeText: "Эксклюзив",
                        description: "Молодая стилистка попадает в закрытый мир модного дома и понимает, что за красивой картинкой держат друг друга за горло.",
                        ctaTitle: "Смотреть",
                        ctaSubtitle: "Сезон 1, серия 4",
                        likesText: "9 870",
                        commentsText: "164"
                    }
                ]}
            />

            <Sticky side="bottom" disableBodyPadding>
                <TabBarApp
                    activeIndex={0}
                    showGradient={false}
                />
            </Sticky>
        </>
    );
}
```
