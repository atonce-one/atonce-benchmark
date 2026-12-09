import { useEffect, useRef, useState } from 'react';
import { Button } from './Button';
import { DefaultIcon } from './DefaultIcon';
import { GradeIcon } from './GradeIcon';
import { OtherIcon } from './OtherIcon';
import { PlayerIcon } from './PlayerIcon';
import { Section } from './Section';
import { TextBadge } from './TextBadge';
import type { ComponentVariants, ImagePath, Multiline, PropMeta, Range, Text } from './types';

type ShortsFeedSlide = {
    id: Text;
    posterSrc: ImagePath;
    videoSrc?: ImagePath;
    alt: Text;
    title: Text;
    meta?: Text;
    badgeText?: Text;
    description?: Multiline;
    ctaTitle?: Text;
    ctaSubtitle?: Text;
    likesText?: Text;
    commentsText?: Text;
};

type ShortsFeedProps = {
    slides?: ShortsFeedSlide[];
    activeIndex?: Range<0, 99>;
    onSlideChange?: (index: number) => void;
    tabs?: Text[];
    activeTabIndex?: Range<0, 3>;
    onTabChange?: (index: number) => void;
    isLiked?: boolean;
    onLikeToggle?: (value: boolean) => void;
    onCommentsClick?: (index: number) => void;
    onShare?: (index: number) => void;
    onFavoriteToggle?: (value: boolean) => void;
    onCtaClick?: (index: number) => void;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
};

const defaultSlides: ShortsFeedSlide[] = [
    {
        id: 'zhelty-glaz-tigra',
        posterSrc: '/asset-manager/ivi/ios/files/posters/zhelty-glaz-tigra.jpg',
        videoSrc: '/asset-manager/ivi/ios/files/video/trailer.mp4',
        alt: 'Кадр из сериала «Жёлтый глаз тигра»',
        title: 'Жёлтый глаз тигра',
        meta: '2021, 16+, драма, криминал',
        badgeText: 'Новинка',
        description: 'Друзья с янтарного промысла попадают в криминальный оборот и понимают, что выйти из игры уже не получится.',
        ctaTitle: 'Смотреть',
        ctaSubtitle: 'Сезон 1, серия 1',
        likesText: '12,4 тыс',
        commentsText: '856',
    },
    {
        id: 'operativnaya-pamyat',
        posterSrc: '/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg',
        alt: 'Кадр из фильма «Оперативная память»',
        title: 'Оперативная память',
        meta: '2023, 18+, триллер, фантастика',
        badgeText: 'Эксклюзив',
        description: 'Наёмник теряет память каждые сутки и оставляет себе подсказки, чтобы успеть найти заказчика собственного убийства.',
        ctaTitle: 'Смотреть',
        ctaSubtitle: '1 ч 47 мин',
        likesText: '8,1 тыс',
        commentsText: '412',
    },
    {
        id: 'zhenskoe-delo',
        posterSrc: '/asset-manager/ivi/ios/files/posters/zhenskoe-delo.jpg',
        alt: 'Кадр из сериала «Женское дело»',
        title: 'Женское дело',
        meta: '2022, 16+, детектив, драма',
        description: 'Следователь возвращается в город детства и берётся за дело, которое двадцать лет считали закрытым.',
        ctaTitle: 'Смотреть',
        ctaSubtitle: 'Сезон 2, серия 4',
        likesText: '5,7 тыс',
        commentsText: '233',
    },
];

const TAB_CLASS = {
    active: 'text-text-base-primary after:absolute after:-bottom-1 after:left-1/2 after:h-0.5 after:w-4 after:-translate-x-1/2 after:rounded-sm after:bg-surface-brand-primary',
    idle: 'text-text-base-secondary',
};

const ACTION =
    'flex min-h-11 min-w-11 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-md border-0 bg-transparent p-1 tap-highlight-transparent active:bg-surface-base-plate';
const ACTION_LABEL = 'font-sans text-footnote font-medium text-text-base-primary';

/**
 * Section only, always full width. A full-screen vertical snap feed of short videos with a side action column and a watch button; not a wide player and not a poster shelf.
 * Only as this full-screen feed. Do not drop it into a shelf as a card, and do not confuse it with the wide Player.
 * Copy one of these:
 * - First slide with video — <ShortsFeed />.
 * - Second slide · liked — <ShortsFeed activeIndex={1} isLiked activeTabIndex={1} />.
 * - Without tabs — <ShortsFeed activeIndex={2} tabs={[]} />.
 * - Frame only — <ShortsFeed tabs={[]} slides={[ {id: 'zhenskoe-delo', posterSrc: '/asset-manager/ivi/ios/files/posters/zhenskoe-delo.jpg', alt: 'Кадр из сериала «Женское дело»', title: 'Женское дело', meta: '2022, 16+, детектив, драма',}, ]} />.
 * @labels ivi, section
 */
const ShortsFeed = ({
    slides = defaultSlides,
    activeIndex,
    onSlideChange,
    tabs = ['Для вас', 'Подписки'],
    activeTabIndex = 0,
    onTabChange,
    isLiked: isLikedProp = false,
    onLikeToggle,
    onCommentsClick,
    onShare,
    onFavoriteToggle,
    onCtaClick,
    spacingTop = 0,
    spacingBottom = 0,
    sidePadding = 'None',
}: ShortsFeedProps) => {
    const [localIndex, setLocalIndex] = useState<number>(0);
    const [localTabIndex, setLocalTabIndex] = useState<number>(activeTabIndex);
    const [isLiked, setIsLiked] = useState<boolean>(isLikedProp);
    const [isFavorite, setIsFavorite] = useState<boolean>(false);

    const scrollerRef = useRef<HTMLDivElement | null>(null);
    const indexRef = useRef<number>(0);
    const selectRef = useRef<(next: number) => void>(() => undefined);

    useEffect(() => {
        setIsLiked(isLikedProp);
    }, [isLikedProp]);
    useEffect(() => {
        setLocalTabIndex(activeTabIndex);
    }, [activeTabIndex]);

    const requested = activeIndex === undefined ? localIndex : activeIndex;
    const lastIndex = Math.max(0, slides.length - 1);
    const index = Number.isFinite(requested) ? Math.max(0, Math.min(lastIndex, Math.floor(requested))) : 0;
    indexRef.current = index;

    const selectSlide = (next: number) => {
        if (next === indexRef.current) return;
        indexRef.current = next;
        if (activeIndex === undefined) setLocalIndex(next);
        onSlideChange?.(next);
    };

    useEffect(() => {
        selectRef.current = selectSlide;
    });

    useEffect(() => {
        const scroller = scrollerRef.current;
        if (!scroller || typeof IntersectionObserver === 'undefined') return undefined;
        const nodes = scroller.querySelectorAll('[data-slide-index]');
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting || entry.intersectionRatio < 0.6) return;
                    const attr = entry.target.getAttribute('data-slide-index');
                    const next = attr === null ? 0 : Number.parseInt(attr, 10);
                    if (!Number.isNaN(next)) selectRef.current(next);
                });
            },
            { root: scroller, threshold: [0.6] },
        );
        nodes.forEach((node) => observer.observe(node));
        return () => observer.disconnect();
    }, [slides.length]);

    useEffect(() => {
        const scroller = scrollerRef.current;
        if (!scroller) return;
        const node: HTMLElement | null = scroller.querySelector(`[data-slide-index="${index}"]`);
        if (node && Math.abs(scroller.scrollTop - node.offsetTop) > 4) scroller.scrollTop = node.offsetTop;
    }, [index]);

    const handleLike = () => {
        const next = !isLiked;
        setIsLiked(next);
        onLikeToggle?.(next);
    };

    const handleFavorite = () => {
        const next = !isFavorite;
        setIsFavorite(next);
        onFavoriteToggle?.(next);
    };

    const handleTab = (next: number) => {
        setLocalTabIndex(next);
        onTabChange?.(next);
    };

    return (
        <Section spacingTop={spacingTop} spacingBottom={spacingBottom} sidePadding={sidePadding} gap="None">
            <div
                className="h-shorts-viewport snap-y snap-mandatory overflow-x-hidden overflow-y-auto scrollbar-none bg-surface-base-page"
                ref={scrollerRef}
            >
                {slides.map((slide, slideIndex) => {
                    const isActive = slideIndex === index;
                    return (
                        <div className="relative h-shorts-viewport w-full snap-start snap-always overflow-hidden" key={slide.id} data-slide-index={slideIndex}>
                            <div className="absolute inset-0 bg-surface-base-page">
                                {isActive && slide.videoSrc ? (
                                    <video className="block size-full object-cover" src={slide.videoSrc} poster={slide.posterSrc} muted autoPlay loop playsInline />
                                ) : (
                                    <img className="block size-full object-cover" src={slide.posterSrc} alt={slide.alt} />
                                )}
                            </div>

                            <div className="pointer-events-none absolute inset-x-0 top-0 h-shorts-scrim-top bg-shorts-scrim-top" />
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-shorts-scrim-bottom bg-shorts-scrim-bottom" />

                            {tabs.length > 0 && (
                                <div className="absolute inset-x-0 top-5 flex items-center justify-center gap-5">
                                    {tabs.map((tab, tabIndex) => (
                                        <button
                                            key={`${slide.id}-${tab}`}
                                            type="button"
                                            className={`relative cursor-pointer rounded-md border-0 bg-transparent px-2 py-1 font-sans text-body font-medium tap-highlight-transparent active:bg-surface-base-plate ${TAB_CLASS[tabIndex === localTabIndex ? 'active' : 'idle']}`}
                                            onClick={() => handleTab(tabIndex)}
                                        >
                                            {tab}
                                        </button>
                                    ))}
                                </div>
                            )}

                            <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 px-4 pt-4 pb-shorts-content-bottom">
                                <div className="flex min-w-0 flex-auto flex-col gap-2 font-sans">
                                    <span className="text-subtitle font-medium text-text-base-primary">{slide.title}</span>

                                    {(slide.meta || slide.badgeText) && (
                                        <div className="flex flex-wrap items-center gap-2">
                                            {slide.badgeText && (
                                                <TextBadge variant="madrid" size="small">
                                                    {slide.badgeText}
                                                </TextBadge>
                                            )}
                                            {slide.meta && <span className="text-caption font-regular text-text-base-secondary">{slide.meta}</span>}
                                        </div>
                                    )}

                                    {slide.description && (
                                        <span className="line-clamp-2 text-callout font-regular text-text-base-secondary">{slide.description}</span>
                                    )}

                                    {slide.ctaTitle && (
                                        <div className="pt-1">
                                            <Button
                                                style="primary"
                                                size={48}
                                                fullWidth
                                                assetSize="medium"
                                                secondaryText={slide.ctaSubtitle}
                                                leftSide={<PlayerIcon name="play" size={20} />}
                                                ariaLabel={slide.ctaTitle}
                                                onClick={() => onCtaClick?.(slideIndex)}
                                                label={slide.ctaTitle}
                                            />
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-none flex-col items-center gap-3 pb-2">
                                    <button type="button" className={ACTION} aria-label="Нравится" onClick={handleLike}>
                                        <GradeIcon name={isActive && isLiked ? 'heart_solid' : 'heart'} size={32} />
                                        {slide.likesText && <span className={ACTION_LABEL}>{slide.likesText}</span>}
                                    </button>

                                    <button type="button" className={ACTION} aria-label="Комментарии" onClick={() => onCommentsClick?.(slideIndex)}>
                                        <OtherIcon name="message" size={32} />
                                        {slide.commentsText && <span className={ACTION_LABEL}>{slide.commentsText}</span>}
                                    </button>

                                    <button type="button" className={ACTION} aria-label="Поделиться" onClick={() => onShare?.(slideIndex)}>
                                        <DefaultIcon name="share" size={32} />
                                        <span className={ACTION_LABEL}>Поделиться</span>
                                    </button>

                                    <button type="button" className={ACTION} aria-label="В избранное" onClick={handleFavorite}>
                                        <DefaultIcon name={isFavorite ? 'favorite_remove' : 'favorite'} size={32} />
                                        <span className={ACTION_LABEL}>Избранное</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </Section>
    );
};

export const shortsFeedMeta = {
    onSlideChange: { hidden: true },
    onTabChange: { hidden: true },
    onLikeToggle: { hidden: true },
    onCommentsClick: { hidden: true },
    onShare: { hidden: true },
    onFavoriteToggle: { hidden: true },
    onCtaClick: { hidden: true },
    slides: { label: 'Slides' },
    tabs: { hideable: true },
    activeIndex: { hideable: true, label: 'Active slide' },
    activeTabIndex: { label: 'Active tab' },
    isLiked: { label: 'Liked' },
} satisfies PropMeta<ShortsFeedProps>;

export const shortsFeedVariants = [
    {
        name: 'First slide with video',
        element: (
            <div className="shorts-viewport-preview">
                <ShortsFeed />
            </div>
        ),
    },
    {
        name: 'Second slide · liked',
        element: (
            <div className="shorts-viewport-preview">
                <ShortsFeed activeIndex={1} isLiked activeTabIndex={1} />
            </div>
        ),
    },
    {
        name: 'Without tabs',
        element: (
            <div className="shorts-viewport-preview">
                <ShortsFeed activeIndex={2} tabs={[]} />
            </div>
        ),
    },
    {
        name: 'Frame only',
        element: (
            <div className="shorts-viewport-preview">
                <ShortsFeed
                    tabs={[]}
                    slides={[
                        {
                            id: 'zhenskoe-delo',
                            posterSrc: '/asset-manager/ivi/ios/files/posters/zhenskoe-delo.jpg',
                            alt: 'Кадр из сериала «Женское дело»',
                            title: 'Женское дело',
                            meta: '2022, 16+, детектив, драма',
                        },
                    ]}
                />
            </div>
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="flex max-w-shorts-preview flex-col gap-4 bg-surface-base-page pt-6 font-sans">
        <span className="px-4 text-callout leading-preview-label font-medium text-text-base-secondary">Лента, активен первый слайд</span>
        <div className="shorts-viewport-preview">
            <ShortsFeed />
        </div>

        <span className="px-4 text-callout leading-preview-label font-medium text-text-base-secondary">Активен второй слайд, отметка «нравится» поставлена</span>
        <div className="shorts-viewport-preview">
            <ShortsFeed activeIndex={1} isLiked activeTabIndex={1} />
        </div>
    </div>
);

export { ShortsFeed };
export { Preview as ShortsFeedPreview };
