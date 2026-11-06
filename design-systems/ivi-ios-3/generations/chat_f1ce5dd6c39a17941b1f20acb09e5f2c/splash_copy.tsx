import React, { useEffect, useRef, useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { StatusBar } from '@ds/components/StatusBar';
import { Section } from '@ds/components/Section';
import { PosterApp } from '@ds/components/PosterApp';
import { ButtonLoader } from '@ds/components/ButtonLoader';

/**
 * ## Page: Splash
 *
 * App launch splash: a masonry of drifting posters, a two-line slogan, the ivi logo and a loader.
 * Columns drift in opposite directions for exactly 4.5 s (Web Animations API) while the app loads.
 * Top and bottom areas fade into the page background with dedicated gradient layers.
 */
const SPLASH_DURATION = 4500;

const TOP_GRADIENT: React.CSSProperties = {
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  height: 280,
  pointerEvents: 'none',
  zIndex: 1,
  background:
    'linear-gradient(180deg, rgba(16,14,25,1) 0%, rgba(16,14,25,0.95) 30%, rgba(16,14,25,0.6) 65%, rgba(16,14,25,0) 100%)',
};
const BOTTOM_GRADIENT: React.CSSProperties = {
  position: 'absolute',
  left: 0,
  right: 0,
  bottom: 0,
  height: 360,
  pointerEvents: 'none',
  zIndex: 1,
  background:
    'linear-gradient(0deg, rgba(16,14,25,1) 0%, rgba(16,14,25,0.97) 35%, rgba(16,14,25,0.6) 70%, rgba(16,14,25,0) 100%)',
};
const CONTENT_LAYER: React.CSSProperties = { zIndex: 2 };

function SplashScreen() {
  const [loaded, setLoaded] = useState(false);
  const leftRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timing: KeyframeAnimationOptions = {
      duration: reduce ? 0 : SPLASH_DURATION,
      easing: 'cubic-bezier(0.37, 0, 0.63, 1)',
      fill: 'both',
    };
    const animations: Animation[] = [];
    const run = (el: HTMLElement | null, from: string, to: string) => {
      if (!el || typeof el.animate !== 'function') return;
      animations.push(el.animate([{ transform: `translate3d(0, ${from}, 0)` }, { transform: `translate3d(0, ${to}, 0)` }], timing));
    };
    run(leftRef.current, '0%', '-30%');
    run(centerRef.current, '-30%', '0%');
    run(rightRef.current, '-8%', '-38%');
    if (logoRef.current && typeof logoRef.current.animate === 'function') {
      animations.push(
        logoRef.current.animate(
          [
            { opacity: 0, transform: 'scale(0.92)' },
            { opacity: 1, transform: 'scale(1)', offset: 0.25 },
            { opacity: 1, transform: 'scale(1)' },
          ],
          { duration: reduce ? 0 : SPLASH_DURATION, easing: 'ease-out', fill: 'both' }
        )
      );
    }
    const timer = window.setTimeout(() => setLoaded(true), SPLASH_DURATION);
    return () => {
      window.clearTimeout(timer);
      animations.forEach((a) => a.cancel());
    };
  }, []);

  const columnLeft = [
    { src: '/api/v0/assets/by-global-id/gid_asset_5f69e4166aa44fef9591737f6e0b25fb/content', alt: 'Жёлтый глаз тигра' },
    { src: '/api/v0/assets/by-global-id/gid_asset_28c55a0204454775aa484a7ed30d4d08/content', alt: 'Игра в кальмара' },
    { src: '/api/v0/assets/by-global-id/gid_asset_d1a52714d62a46e99777a5fc83f89707/content', alt: 'Дети шпионов' },
    { src: '/api/v0/assets/by-global-id/gid_asset_7d833877b4454cf3bdb56a86423d2400/content', alt: 'Уроки химии' },
    { src: '/api/v0/assets/by-global-id/gid_asset_533931549c0e4b4283531fbc2afda052/content', alt: 'Китти-Кэтс' },
    { src: '/api/v0/assets/by-global-id/gid_asset_fd96943f60c94b93879c7d7b2a78abf6/content', alt: 'Защитник' },
  ];
  const columnCenter = [
    { src: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content', alt: 'Оппенгеймер' },
    { src: '/api/v0/assets/by-global-id/gid_asset_192a4ad4ad004ab28cf06d9f0fed6580/content', alt: 'Ронин' },
    { src: '/api/v0/assets/by-global-id/gid_asset_3037f3d59f104062a13f6d5c83b3f71a/content', alt: 'Фиксики' },
    { src: '/api/v0/assets/by-global-id/gid_asset_e5aad56a4e53456abc61f6de758a6112/content', alt: 'Во все тяжкие' },
    { src: '/api/v0/assets/by-global-id/gid_asset_519541c55773480db30e05c67806cb94/content', alt: 'Партизаны' },
    { src: '/api/v0/assets/by-global-id/gid_asset_2d7a8862ccf94c11b18a4ef1f6c78b8e/content', alt: 'Последний богатырь' },
  ];
  const columnRight = [
    { src: '/api/v0/assets/by-global-id/gid_asset_12defe962c46477fb62161e0d14c269a/content', alt: 'Лысый нянь' },
    { src: '/api/v0/assets/by-global-id/gid_asset_c20596c267da4600ae5e1eada8a2a157/content', alt: 'Камбэк' },
    { src: '/api/v0/assets/by-global-id/gid_asset_f510f974d2e04ec8baff8266d33fda3a/content', alt: 'Великие звери Запретного города' },
    { src: '/api/v0/assets/by-global-id/gid_asset_2db6a5c1c28b46faaf958befc0e2a497/content', alt: 'Люси и принц мира' },
    { src: '/api/v0/assets/by-global-id/gid_asset_5ebddd52866f488aba468b48fdfaa906/content', alt: 'Маша и Медведь' },
    { src: '/api/v0/assets/by-global-id/gid_asset_7fa2627ea93c49739107139afe1fbb5b/content', alt: 'Бобр добр' },
  ];

  const column = 'flex shrink-0 flex-col gap-3 will-change-transform';

  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding>
        <StatusBar surface="transparent" />
      </Sticky>
      <Section background="Primary" sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
        <div
          className="relative h-dvh overflow-hidden bg-surface-base-page"
          aria-busy={loaded ? undefined : true}
          aria-label="Загрузка Иви"
        >
          <div className="absolute inset-0 bg-radial from-surface-brand-transparent to-transparent" />
          <div className="absolute inset-0 flex justify-center gap-3 pt-16">
            <div ref={leftRef} className={column}>
              {columnLeft.map((poster) => (
                <PosterApp key={poster.src} format="poster" imageSrc={poster.src} alt={poster.alt} width={140} loading="eager" />
              ))}
            </div>
            <div ref={centerRef} className={column}>
              {columnCenter.map((poster) => (
                <PosterApp key={poster.src} format="poster" imageSrc={poster.src} alt={poster.alt} width={140} loading="eager" />
              ))}
            </div>
            <div ref={rightRef} className={column}>
              {columnRight.map((poster) => (
                <PosterApp key={poster.src} format="poster" imageSrc={poster.src} alt={poster.alt} width={140} loading="eager" />
              ))}
            </div>
          </div>
          <div aria-hidden="true" style={TOP_GRADIENT} />
          <div aria-hidden="true" style={BOTTOM_GRADIENT} />
          <div className="absolute inset-0 flex flex-col justify-between" style={CONTENT_LAYER}>
            <div className="flex flex-col items-center px-4 pt-14 pb-24">
              <h1 className="text-center font-sans text-title-m font-bold text-text-base-primary">
                {'Кино и\u00A0сериалы,'}
                <br />
                {'которые вы\u00A0полюбите'}
              </h1>
            </div>
            <div className="flex flex-col items-center gap-4 px-4 pt-32 pb-12">
              <div ref={logoRef} className="flex h-10 w-20 shrink-0 items-center justify-center">
                <img
                  src="/api/v0/assets/by-global-id/gid_asset_66dc0b635dcd4f009307ff60312af474/content"
                  alt="Иви"
                  width={80}
                  height={40}
                  className="block h-10 w-20 max-w-20 object-contain"
                />
              </div>
              <div className="flex items-center gap-2 text-text-base-secondary" role="status">
                <ButtonLoader size={20} />
                <span className="font-sans text-callout font-medium">{loaded ? 'Готово' : 'Загружаем…'}</span>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

export default SplashScreen;
export { SplashScreen };
