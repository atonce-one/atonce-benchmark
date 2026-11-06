import { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { ShortsFeed } from '@ds/components/ShortsFeed';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: ivi_shorts
 *
 * Иви Shorts — полноэкранная лента коротких видео в стиле TikTok: одна секция `ShortsFeed`
 * на всю высоту вьюпорта с вертикальным снап-скроллом. Хром закреплён поверх кадра:
 * прозрачный `StatusBar` сверху и `TabBarApp` без градиента снизу, оба с `disableBodyPadding`.
 *
 * Видео и постеры — пары из Asset Manager `ivi/ios/files/cinema-tiktok/videos`
 * и `cinema-tiktok/covers`.
 */
function IviShortsScreen() {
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
                        id: 'dva-kapitana',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_3065372adc424511bba82e3981c51804/content',
                        videoSrc: '/api/v0/assets/by-global-id/gid_asset_56e8ef8884964d6ebfe02423fd55d5e0/content',
                        alt: 'Кадр из\u00A0сериала «Два капитана»',
                        title: 'Два капитана',
                        meta: '2024 · 12+ · приключения, драма',
                        badgeText: 'Новинка',
                        description: 'Мальчик из\u00A0маленького города даёт себе клятву найти пропавшую полярную экспедицию — и\u00A0держит слово всю жизнь.',
                        ctaTitle: 'Смотреть',
                        ctaSubtitle: 'Сезон 1, серия\u00A03',
                        likesText: '76,4\u00A0тыс',
                        commentsText: '1\u00A0128',
                    },
                    {
                        id: 'zhelty-glaz-tigra',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_e3a857121fe1489984a1f109e758f81b/content',
                        videoSrc: '/api/v0/assets/by-global-id/gid_asset_7f63121c98e748cdbeddb58493a3701b/content',
                        alt: 'Кадр из\u00A0сериала «Жёлтый глаз тигра»',
                        title: 'Жёлтый глаз тигра',
                        meta: '2019 · 18+ · криминал, драма',
                        badgeText: 'Хит',
                        description: 'История дружбы, любви и\u00A0большой беды вокруг янтаря, за\u00A0которым идёт охота на\u00A0всём побережье Балтики.',
                        ctaTitle: 'Смотреть',
                        ctaSubtitle: 'Сезон 1, серия\u00A01',
                        likesText: '54,1\u00A0тыс',
                        commentsText: '913',
                    },
                    {
                        id: 'operativnaya-pamyat',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_e35859bf9c234af7bccea8b6c69b07d1/content',
                        videoSrc: '/api/v0/assets/by-global-id/gid_asset_dbad01b91285420a8482d06d9a121b7b/content',
                        alt: 'Кадр из\u00A0фильма «Оперативная память»',
                        title: 'Оперативная память',
                        meta: '2024 · 16+ · фантастика, триллер',
                        badgeText: 'Только в\u00A0Иви',
                        description: 'Герой теряет память каждые сутки и\u00A0по\u00A0обрывкам записей пытается понять, кто и\u00A0зачем стёр его прошлое.',
                        ctaTitle: 'Смотреть',
                        ctaSubtitle: 'Фильм, 1\u00A0ч 47\u00A0мин',
                        likesText: '39,8\u00A0тыс',
                        commentsText: '648',
                    },
                    {
                        id: 'po-bratski',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_93d208a540b04ccd99bf7d3877b2a27e/content',
                        videoSrc: '/api/v0/assets/by-global-id/gid_asset_3fcd6ea7375d42869861810499364e31/content',
                        alt: 'Кадр из\u00A0сериала «По-братски»',
                        title: 'По-братски',
                        meta: '2023 · 16+ · комедия',
                        badgeText: 'Новый сезон',
                        description: 'Два брата, которые не\u00A0выносят друг друга, вынуждены вместе вести семейное дело — и\u00A0каждый день это заканчивается скандалом.',
                        ctaTitle: 'Смотреть',
                        ctaSubtitle: 'Сезон 2, серия\u00A05',
                        likesText: '21,6\u00A0тыс',
                        commentsText: '402',
                    },
                    {
                        id: 'nochnoy-gorod',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_eaecbab7526b45ef87b1c3c8e8790772/content',
                        videoSrc: '/api/v0/assets/by-global-id/gid_asset_267cb0c92fec488e93ddc3d402feab71/content',
                        alt: 'Кадр из\u00A0сериала «Ночной город»',
                        title: 'Ночной город',
                        meta: '2025 · 18+ · триллер',
                        badgeText: 'Премьера',
                        description: 'Курьер ночной смены случайно становится свидетелем сделки, после которой его ищут все — и\u00A0полиция, и\u00A0те, кто платит полиции.',
                        ctaTitle: 'Смотреть',
                        ctaSubtitle: 'Сезон 1, серия\u00A02',
                        likesText: '12,3\u00A0тыс',
                        commentsText: '231',
                    },
                    {
                        id: 'svoy-krug',
                        posterSrc: '/api/v0/assets/by-global-id/gid_asset_297cbb2306b84437a8e4ee2b743815d5/content',
                        videoSrc: '/api/v0/assets/by-global-id/gid_asset_a7aa13690e544728925310c671cc8cce/content',
                        alt: 'Кадр из\u00A0сериала «Свой круг»',
                        title: 'Свой круг',
                        meta: '2024 · 16+ · драма',
                        badgeText: 'Эксклюзив',
                        description: 'Молодая стилистка попадает в\u00A0закрытый мир модного дома и\u00A0понимает, что за\u00A0красивой картинкой держат друг друга за\u00A0горло.',
                        ctaTitle: 'Смотреть',
                        ctaSubtitle: 'Сезон 1, серия\u00A04',
                        likesText: '9\u00A0870',
                        commentsText: '164',
                    },
                ]}
            />

            <Sticky side="bottom" disableBodyPadding>
                <TabBarApp activeIndex={0} showGradient={false} />
            </Sticky>
        </>
    );
}

export { IviShortsScreen };
