import { PromoCard } from './PromoCard';
import { TextBadge } from './TextBadge';
import type { Color, ComponentVariants, ImagePath, Multiline, PropMeta, Text } from './types';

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

const promoSliderSlides: PromoSlide[] = [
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
    {
        id: '3',
        image: '/asset-manager/ivi/ios/files/promo/promo-slide-3.webp',
        logo: '/asset-manager/ivi/ios/files/promo/promo-logo-3.webp',
        title: 'Кино',
        synopsis: 'Только в этом месяце — эксклюзивная премьера.',
        link: '#',
        synopsisColor: '#bff1d2',
    },
];

/**
 * Section. A sideways carousel of promo cards that snaps to each slide; not one promo card.
 * The first slide is immediate and the rest load as it moves. Do not replace it with one PromoCard.
 * Copy one of these:
 * - Premieres — <PromoSlider slides={[ {id: '1', image: '/asset-manager/ivi/ios/files/promo/promo-slide-1.webp', logo: '/asset-manager/ivi/ios/files/promo/promo-logo-1.webp', title: 'Премьера', synopsis: 'Захватывающая история о приключениях героя в новом сезоне.', link: '#', badge: 'Новинка',}, {id: '2', image: '/asset-manager/ivi/ios/files/promo/promo-slide-2.webp', logo: '/asset-manager/ivi/ios/files/promo/promo-logo-2.webp', title: 'Сериал', synopsis: 'Драма года уже доступна для просмотра по подписке.', link: '#', buttonText: 'Подробнее',}, ]} />.
 * - Custom synopsis colour — <PromoSlider slides={[ {id: '3', image: '/asset-manager/ivi/ios/files/promo/promo-slide-3.webp', logo: '/asset-manager/ivi/ios/files/promo/promo-logo-3.webp', title: 'Кино', synopsis: 'Только в этом месяце — эксклюзивная премьера.', link: '#', synopsisColor: '#bff1d2',}, ]} /> (synopsisColor).
 * - Live · no button — <PromoSlider slides={[ {id: 'live', variant: 'live', image: '/asset-manager/ivi/ios/files/promo/promo-slide-2.webp', logo: '/asset-manager/ivi/ios/files/promo/promo-logo-2.webp', title: 'ЦСКА — Спартак', synopsis: 'Мир РПЛ. Прямая трансляция', link: '#', badge: 'Сегодня в 20:00', showButton: false,}, ]} /> (variant live; showButton false).
 * @labels ivi, section
 */
const PromoSlider = ({ slides }: PromoSliderProps) => (
    <div className="relative overflow-hidden pt-4 font-sans">
        <div className="snap-x snap-mandatory scrollbar-none overflow-x-auto overflow-y-hidden">
            <div className="flex gap-4 px-4">
                {slides.map((slide, index) => (
                    <div key={slide.id} className="relative max-w-promo-slider-item-max shrink-0 grow-0 basis-promo-slider-item snap-center">
                        {slide.badge && (
                            <div className="pointer-events-none absolute inset-x-0 top-3 z-3 flex justify-center">
                                <TextBadge variant={slide.variant === 'live' ? 'beirut' : 'madrid'} size="medium" rounding="square">
                                    {slide.badge}
                                </TextBadge>
                            </div>
                        )}
                        <PromoCard
                            density="slider"
                            title={slide.title}
                            imageSrc={slide.image}
                            logoSrc={slide.logo}
                            text={slide.synopsis}
                            href={slide.link}
                            textColor={slide.synopsisColor}
                            variant={slide.variant}
                            actionTitle={slide.showButton === false ? undefined : slide.buttonText || 'Смотреть'}
                            loading={index === 0 ? 'eager' : 'lazy'}
                        />
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export const promoSliderMeta = {
    slides: { label: 'Slides' },
} satisfies PropMeta<PromoSliderProps>;

export const promoSliderVariants = [
    {
        name: 'Premieres',
        element: (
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
        ),
    },
    {
        name: 'Custom synopsis colour',
        element: (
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
        ),
    },
    {
        name: 'Live · no button',
        element: (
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
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="flex flex-col gap-3 bg-surface-base-page p-6">
        <span className="font-sans text-callout font-medium text-text-base-tertiary">Promo Slider</span>
        <PromoSlider slides={promoSliderSlides} />
    </div>
);

export { PromoSlider };
export { Preview as PromoSliderPreview };
