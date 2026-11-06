import React, { useEffect, useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { StatusBar } from '@ds/components/StatusBar';
import { Section } from '@ds/components/Section';
import { PosterApp } from '@ds/components/PosterApp';
import { ButtonLoader } from '@ds/components/ButtonLoader';

/**
 * ## Page: Splash
 *
 * Splash screen shown while the app loads: a drifting masonry of posters,
 * a short headline on top and a loader at the bottom.
 */
function SplashScreen() {
  const [drift, setDrift] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setDrift(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const motion = 'motion-safe:transition-transform motion-safe:ease-linear';

  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding>
        <StatusBar surface="transparent" />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingTop={0} spacingBottom={0} gap="None">
        <div aria-busy="true" className="relative h-dvh overflow-hidden">
          <div className="absolute inset-0 flex justify-center gap-3 overflow-hidden">
            <div className={[
              'flex shrink-0 flex-col gap-3 pt-16 motion-safe:duration-4500',
              motion,
              drift ? 'motion-safe:-translate-y-16' : 'translate-y-8',
            ].join(' ')}>
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content" alt="Барби" />
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content" alt="Во все тяжкие" />
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content" alt="Бедные-несчастные" />
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content" alt="Оппенгеймер" />
            </div>
            <div className={[
              'flex shrink-0 flex-col gap-3 motion-safe:duration-5000',
              motion,
              drift ? 'motion-safe:translate-y-4' : '-translate-y-16',
            ].join(' ')}>
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content" alt="Паразиты" />
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content" alt="Сёгун" />
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content" alt="Игра в кальмара" />
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content" alt="Наследники" />
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content" alt="Уэнсдэй" />
            </div>
            <div className={[
              'flex shrink-0 flex-col gap-3 pt-10 motion-safe:duration-4000',
              motion,
              drift ? 'motion-safe:-translate-y-14' : 'translate-y-6',
            ].join(' ')}>
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content" alt="Пингвин" />
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content" alt="Матрица" />
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content" alt="Всё везде и сразу" />
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content" alt="Одни из нас" />
            </div>
            <div className={[
              'flex shrink-0 flex-col gap-3 motion-safe:duration-4500',
              motion,
              drift ? 'motion-safe:translate-y-2' : '-translate-y-12',
            ].join(' ')}>
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_a69130016f3440afba6bff7797ea8f37/content" alt="Волк с Уолл-стрит" />
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_af82ae4a5abd47f4a81d010182a6d66b/content" alt="Белый лотос" />
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content" alt="Дюна: Часть вторая" />
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content" alt="Первый отдел" />
              <PosterApp width={112} loading="eager" imageSrc="/api/v0/assets/by-global-id/gid_asset_606b7ee6d31b477389a49c8cd0e722d7/content" alt="Далёкий город 2" />
            </div>
          </div>
          <div className="absolute inset-x-0 top-0 h-shorts-scrim-top bg-shorts-scrim-top" />
          <div className="absolute inset-x-0 bottom-0 h-shorts-scrim-bottom bg-shorts-scrim-bottom" />
          <div className="absolute inset-x-0 top-0 flex flex-col items-center px-6 pt-status-bar">
            <h1 className="mt-10 text-center font-sans text-title-l font-bold text-text-base-primary">
              {'Кино, сериалы и\u00A0мультфильмы\u00A0— в\u00A0одном касании'}
            </h1>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 pb-14">
            <ButtonLoader size={20} />
            <span className="font-sans text-caption text-text-base-secondary">Загружаем…</span>
          </div>
        </div>
      </Section>
    </>
  );
}

export default SplashScreen;
export { SplashScreen };
