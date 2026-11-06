import React, { useEffect, useRef, useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { PosterShelf } from '@ds/components/PosterShelf';
import { GenresFilter } from '@ds/components/GenresFilter';
import { CastAndCrew } from '@ds/components/CastAndCrew';
import { Button } from '@ds/components/Button';

const IMG = {
    oppenheimer: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
    lastOfUs: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content',
    poor: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content',
    shogun: '/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content',
    parasite: '/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content',
    barbie: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content',
    pedro: '/api/v0/assets/by-global-id/gid_asset_7fff1bf534d746fa893342559b719904/content',
};

const SLIDE_DURATION = 5000;
const SLIDE_COUNT = 7;

const overlay = 'linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.92) 100%)';

function SlideBg({ src }: { src: string }) {
    return (
        <>
            <img src={src} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: overlay }} />
        </>
    );
}

function SlideBody({ children }: { children: React.ReactNode }) {
    return (
        <div
            className="flex flex-col gap-2"
            style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '24px 20px 40px', zIndex: 1 }}
        >
            {children}
        </div>
    );
}

function Kicker({ children }: { children: React.ReactNode }) {
    return <span className="text-caption font-medium text-text-base-secondary">{children}</span>;
}

/**
 * ## Page: Year Review
 *
 * Personal ivi year in review as an interactive stories-style carousel
 * (swipe, tap zones, autoplay with progress bars, dots), followed by
 * detailed shelves: top-10, favourite genres, series and actors.
 */
function YearReviewScreen() {
    const [index, setIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const [paused, setPaused] = useState(false);
    const [dragX, setDragX] = useState(0);
    const touchStart = useRef<number | null>(null);
    const moved = useRef(false);

    const goTo = (i: number) => {
        const next = Math.max(0, Math.min(SLIDE_COUNT - 1, i));
        setIndex(next);
        setProgress(0);
    };

    useEffect(() => {
        if (paused) return;
        const step = 50;
        const t = setInterval(() => {
            setProgress((p) => {
                const np = p + step / SLIDE_DURATION;
                if (np >= 1) {
                    if (index < SLIDE_COUNT - 1) {
                        setIndex(index + 1);
                        return 0;
                    }
                    return 1;
                }
                return np;
            });
        }, step);
        return () => clearInterval(t);
    }, [paused, index]);

    const onPointerDown = (x: number) => {
        touchStart.current = x;
        moved.current = false;
        setPaused(true);
    };
    const onPointerMove = (x: number) => {
        if (touchStart.current === null) return;
        const dx = x - touchStart.current;
        if (Math.abs(dx) > 6) moved.current = true;
        setDragX(dx);
    };
    const onPointerUp = (x: number, width: number, offsetX: number) => {
        if (touchStart.current === null) return;
        const dx = x - touchStart.current;
        touchStart.current = null;
        setDragX(0);
        setPaused(false);
        if (moved.current && Math.abs(dx) > 50) {
            goTo(dx < 0 ? index + 1 : index - 1);
        } else if (!moved.current) {
            goTo(offsetX < width / 3 ? index - 1 : index + 1);
        }
    };

    const slides: React.ReactNode[] = [
        <>
            <SlideBg src={IMG.oppenheimer} />
            <SlideBody>
                <Kicker>{'Анна, это был отличный год'}</Kicker>
                <h1 className="text-title-xl font-bold text-text-base-primary">{'Ваш 2024 на\u00a0Иви'}</h1>
                <span className="text-display font-bold text-text-base-primary">{'312\u00a0ч'}</span>
                <span className="text-body text-text-base-secondary">{'вы провели с\u00a0Иви. Листайте, чтобы узнать, как прошёл ваш год в\u00a0кино'}</span>
            </SlideBody>
        </>,
        <>
            <SlideBg src={IMG.poor} />
            <SlideBody>
                <Kicker>{'Год в цифрах'}</Kicker>
                <h2 className="text-title-l font-bold text-text-base-primary">{'Вы не\u00a0теряли времени зря'}</h2>
                <div className="grid grid-cols-2 gap-2 pt-2">
                    {[
                        ['312', 'часов просмотра'],
                        ['148', 'фильмов и сериалов'],
                        ['864', 'серии'],
                        ['21', 'день подряд — рекорд'],
                    ].map(([v, l]) => (
                        <div key={l} className="flex flex-col gap-1 rounded-md bg-surface-base-plate p-4">
                            <span className="text-title-l font-bold text-text-base-primary">{v}</span>
                            <span className="text-caption text-text-base-secondary">{l}</span>
                        </div>
                    ))}
                </div>
            </SlideBody>
        </>,
        <>
            <SlideBg src={IMG.oppenheimer} />
            <SlideBody>
                <Kicker>{'Фильм года №1'}</Kicker>
                <h2 className="text-title-xl font-bold text-text-base-primary">{'Оппенгеймер'}</h2>
                <span className="text-body text-text-base-secondary">{'Пересмотрели 3\u00a0раза — это больше 9\u00a0часов с\u00a0Ноланом'}</span>
            </SlideBody>
        </>,
        <>
            <SlideBg src={IMG.parasite} />
            <SlideBody>
                <Kicker>{'Любимый жанр'}</Kicker>
                <div className="flex items-center gap-3">
                    <img src="/asset-manager/ivi/ios/files/images/icons/genre_drama_32.svg" alt="Драмы" style={{ width: 48, height: 48 }} />
                    <h2 className="text-title-xl font-bold text-text-base-primary">{'Драмы'}</h2>
                </div>
                <span className="text-display font-bold text-text-base-primary">{'42%'}</span>
                <span className="text-body text-text-base-secondary">{'всего времени просмотра. Следом — детективы и\u00a0фантастика'}</span>
            </SlideBody>
        </>,
        <>
            <SlideBg src={IMG.lastOfUs} />
            <SlideBody>
                <Kicker>{'Сериал года'}</Kicker>
                <h2 className="text-title-xl font-bold text-text-base-primary">{'Одни из\u00a0нас'}</h2>
                <span className="text-body text-text-base-secondary">{'Оба сезона за\u00a011\u00a0дней. Вы\u00a0в\u00a0топ-5% самых преданных зрителей'}</span>
            </SlideBody>
        </>,
        <>
            <SlideBg src={IMG.pedro} />
            <SlideBody>
                <Kicker>{'Актёр года'}</Kicker>
                <h2 className="text-title-xl font-bold text-text-base-primary">{'Педро Паскаль'}</h2>
                <span className="text-body text-text-base-secondary">{'4\u00a0тайтла с\u00a0его участием — от\u00a0«Одних из\u00a0нас» до\u00a0«Мандалорца»'}</span>
            </SlideBody>
        </>,
        <>
            <SlideBg src={IMG.barbie} />
            <SlideBody>
                <Kicker>{'Это был ваш 2024'}</Kicker>
                <h2 className="text-title-xl font-bold text-text-base-primary">{'Год получился насыщенным'}</h2>
                <span className="text-body text-text-base-secondary">
                    {'Поделитесь итогами с\u00a0друзьями — пусть узнают, что вы\u00a0смотрели в\u00a02024 году'}
                </span>
                <div
                    className="flex flex-col gap-2 pt-2"
                    onMouseDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                    onMouseUp={(e) => e.stopPropagation()}
                    onTouchEnd={(e) => e.stopPropagation()}
                >
                    <Button label="Поделиться итогами" style="primary" size={56} fullWidth />
                    <button
                        onClick={() => goTo(0)}
                        className="text-callout font-medium text-text-base-secondary"
                        style={{ background: 'transparent', border: 'none', padding: 8, cursor: 'pointer' }}
                    >
                        {'Смотреть заново'}
                    </button>
                </div>
            </SlideBody>
        </>,
    ];

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton />
            </Sticky>

            <Section spacingTop={2} spacingBottom={8} gap="Small">
                <div
                    style={{ position: 'relative', height: 560, borderRadius: 16, overflow: 'hidden', userSelect: 'none', touchAction: 'pan-y' }}
                    className="bg-surface-base-plate"
                    onMouseDown={(e) => onPointerDown(e.clientX)}
                    onMouseMove={(e) => onPointerMove(e.clientX)}
                    onMouseUp={(e) => {
                        const r = e.currentTarget.getBoundingClientRect();
                        onPointerUp(e.clientX, r.width, e.clientX - r.left);
                    }}
                    onMouseLeave={() => {
                        touchStart.current = null;
                        setDragX(0);
                        setPaused(false);
                    }}
                    onTouchStart={(e) => onPointerDown(e.touches[0].clientX)}
                    onTouchMove={(e) => onPointerMove(e.touches[0].clientX)}
                    onTouchEnd={(e) => {
                        const r = e.currentTarget.getBoundingClientRect();
                        const x = e.changedTouches[0].clientX;
                        onPointerUp(x, r.width, x - r.left);
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            height: '100%',
                            transform: `translateX(calc(${-index * 100}% + ${dragX}px))`,
                            transition: dragX !== 0 ? 'none' : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                    >
                        {slides.map((s, i) => (
                            <div
                                key={i}
                                style={{
                                    position: 'relative',
                                    flex: '0 0 100%',
                                    height: '100%',
                                    overflow: 'hidden',
                                    opacity: i === index ? 1 : 0.6,
                                    transform: i === index ? 'scale(1)' : 'scale(0.94)',
                                    transition: 'opacity 420ms ease, transform 420ms ease',
                                }}
                            >
                                {s}
                            </div>
                        ))}
                    </div>

                    <div style={{ position: 'absolute', top: 12, left: 12, right: 12, display: 'flex', gap: 4, zIndex: 2 }}>
                        {slides.map((_, i) => (
                            <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.3)', overflow: 'hidden' }}>
                                <div
                                    style={{
                                        height: '100%',
                                        background: '#fff',
                                        width: `${i < index ? 100 : i === index ? progress * 100 : 0}%`,
                                    }}
                                />
                            </div>
                        ))}
                    </div>

                    <div style={{ position: 'absolute', top: 24, right: 16, zIndex: 2 }}>
                        <span className="text-caption font-medium text-text-base-primary">{`${index + 1} / ${SLIDE_COUNT}`}</span>
                    </div>
                </div>

                <div className="flex items-center justify-center gap-2 pt-2">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            aria-label={`Слайд ${i + 1}`}
                            onClick={() => goTo(i)}
                            style={{
                                width: i === index ? 24 : 8,
                                height: 8,
                                borderRadius: 4,
                                border: 'none',
                                padding: 0,
                                cursor: 'pointer',
                                background: i === index ? '#fff' : 'rgba(255,255,255,0.3)',
                                transition: 'width 300ms ease, background 300ms ease',
                            }}
                        />
                    ))}
                </div>
                <span className="text-caption text-text-base-secondary" style={{ textAlign: 'center' }}>
                    {'Листайте или нажимайте по\u00a0краям карточки'}
                </span>
            </Section>

            <PosterShelf
                variant="top10"
                header="Топ-10 года"
                posters={[
                    { imageSrc: IMG.oppenheimer, alt: 'Оппенгеймер' },
                    { imageSrc: IMG.lastOfUs, alt: 'Одни из нас' },
                    { imageSrc: IMG.poor, alt: 'Бедные-несчастные' },
                    { imageSrc: IMG.shogun, alt: 'Сёгун' },
                    { imageSrc: IMG.parasite, alt: 'Паразиты' },
                    { imageSrc: IMG.barbie, alt: 'Барби' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content', alt: 'Пингвин' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content', alt: 'Матрица' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content', alt: 'Всё везде и сразу' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_a69130016f3440afba6bff7797ea8f37/content', alt: 'Волк с Уолл-стрит' },
                ]}
            />

            <GenresFilter
                header="Любимые жанры"
                spacingBottom={8}
                genres={[
                    { title: 'Драмы', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_drama_32.svg' },
                    { title: 'Детективы', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_detective_32.svg' },
                    { title: 'Фантастика', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_fantastic_32.svg' },
                    { title: 'Комедии', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_comedy_32.svg' },
                    { title: 'Приключения', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_adventure_32.svg' },
                ]}
            />

            <PosterShelf
                header="Любимые сериалы"
                posters={[
                    { imageSrc: IMG.lastOfUs, alt: 'Одни из нас', ageValue: '18+' },
                    { imageSrc: IMG.shogun, alt: 'Сёгун', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content', alt: 'Наследники', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content', alt: 'Уэнсдэй', ageValue: '16+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content', alt: 'Во все тяжкие', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content', alt: 'Игра в кальмара', ageValue: '18+' },
                ]}
            />

            <CastAndCrew
                header="Любимые актёры"
                people={[
                    { name: 'Педро', surname: 'Паскаль', quantity: '4 тайтла', photoUrl: IMG.pedro },
                    { name: 'Мэтт', surname: 'Деймон', quantity: '5 фильмов', photoUrl: '/api/v0/assets/by-global-id/gid_asset_bb3152b9787745aca56b145d067b8751/content' },
                    { name: 'Дженна', surname: 'Ортега', quantity: '3 тайтла', photoUrl: '/api/v0/assets/by-global-id/gid_asset_0f53145b72b14b5ca51bc2b5096ef669/content' },
                    { name: 'Энн', surname: 'Хэтэуэй', quantity: '4 фильма', photoUrl: '/api/v0/assets/by-global-id/gid_asset_b7edd3c208d1428aaf8837c9ed830163/content' },
                    { name: 'Анастасия', surname: 'Шестакова', quantity: '3 сериала', photoUrl: '/api/v0/assets/by-global-id/gid_asset_77155992ac9645a2845311f815c06d0d/content' },
                    { name: 'Генри', surname: 'Кавилл', quantity: '3 тайтла', photoUrl: '/api/v0/assets/by-global-id/gid_asset_348ebca6b02646b8b4b163384dae7a27/content' },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={3} showGradient />
            </Sticky>
        </>
    );
}

export default YearReviewScreen;
export { YearReviewScreen };
