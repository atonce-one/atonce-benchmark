import React, { useEffect, useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { StatusBar } from '@ds/components/StatusBar';
import { Section } from '@ds/components/Section';
import { PosterApp } from '@ds/components/PosterApp';
import { ButtonLoader } from '@ds/components/ButtonLoader';

/**
 * ## Page: Splash
 *
 * Loading splash: a bright masonry of posters that zooms in and keeps drifting
 * (columns move in opposite directions, ping-pong every 5 s), a red brand glow
 * behind the posters, light scrims only at the top and bottom, a title and a loader.
 */
function SplashScreen() {
    const [started, setStarted] = useState(false);
    const [phase, setPhase] = useState(false);

    useEffect(() => {
        // setTimeout (not rAF) so the initial state is painted before transitions start
        const startTimer = window.setTimeout(() => {
            setStarted(true);
            setPhase(true);
        }, 80);
        const loop = window.setInterval(() => setPhase((p) => !p), 5000);
        return () => {
            window.clearTimeout(startTimer);
            window.clearInterval(loop);
        };
    }, []);

    const columnLeft = [
        '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content',
        '/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content',
        '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content',
        '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
        '/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content',
        '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content',
    ];
    const columnCenter = [
        '/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content',
        '/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content',
        '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content',
        '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content',
        '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content',
        '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content',
    ];
    const columnRight = [
        '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content',
        '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content',
        '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content',
        '/api/v0/assets/by-global-id/gid_asset_a69130016f3440afba6bff7797ea8f37/content',
        '/api/v0/assets/by-global-id/gid_asset_af82ae4a5abd47f4a81d010182a6d66b/content',
        '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content',
    ];

    const columnBase =
        'flex shrink-0 flex-col gap-2 motion-safe:transition-transform duration-5000 ease-in-out motion-reduce:transition-none';
    // Side columns go up while the center column goes down, then reverse — continuous drift
    const leftPosition = phase ? 'pt-16 -translate-y-1/4' : 'pt-16 translate-y-0';
    const centerPosition = phase ? 'translate-y-0' : '-translate-y-1/4';
    const rightPosition = phase ? 'mt-16 pt-16 -translate-y-1/4' : 'mt-16 pt-16 -translate-y-1/12';

    const gridState = started ? 'opacity-100 scale-100' : 'opacity-0 scale-110';
    const glowState = started ? 'opacity-60 scale-100' : 'opacity-0 scale-75';
    const titleState = started ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4';

    return (
        <>
            <Sticky side="top" zIndex={20} disableBodyPadding>
                <StatusBar surface="transparent" />
            </Sticky>
            <Section background="Primary" sidePadding="None" spacingTop={0} spacingBottom={0} gap="None">
                <div aria-busy="true" className="relative h-dvh w-full overflow-hidden">
                    <div
                        aria-hidden="true"
                        className={[
                            'absolute inset-x-0 top-1/4 h-1/2 rounded-full bg-surface-brand-primary blur-3xl pointer-events-none',
                            'motion-safe:transition-all duration-1500 ease-out motion-reduce:transition-none',
                            glowState,
                        ].join(' ')}
                    />
                    <div
                        aria-hidden="true"
                        className={[
                            'absolute inset-0 flex justify-center gap-2 pointer-events-none',
                            'motion-safe:transition-all duration-1200 ease-out motion-reduce:transition-none',
                            gridState,
                        ].join(' ')}
                    >
                        <div className={[columnBase, leftPosition].join(' ')}>
                            {columnLeft.map((src) => (
                                <PosterApp key={src} imageSrc={src} alt="" width={136} loading="eager" enabled={false} />
                            ))}
                        </div>
                        <div className={[columnBase, centerPosition].join(' ')}>
                            {columnCenter.map((src) => (
                                <PosterApp key={src} imageSrc={src} alt="" width={136} loading="eager" enabled={false} />
                            ))}
                        </div>
                        <div className={[columnBase, rightPosition].join(' ')}>
                            {columnRight.map((src) => (
                                <PosterApp key={src} imageSrc={src} alt="" width={136} loading="eager" enabled={false} />
                            ))}
                        </div>
                    </div>
                    <div className="absolute inset-x-0 top-0 h-1/4 bg-shorts-scrim-top pointer-events-none" />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-promo-card-scrim pointer-events-none" />
                    <div
                        className={[
                            'absolute inset-x-0 top-0 flex flex-col items-center px-6 pt-16',
                            'motion-safe:transition-all duration-1000 delay-300 ease-out motion-reduce:transition-none',
                            titleState,
                        ].join(' ')}
                    >
                        <h1 className="text-center text-title-l font-bold text-text-base-primary">
                            {'Кино, сериалы и\u00a0мультфильмы\u00a0— в\u00a0одном касании'}
                        </h1>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 pb-16">
                        <ButtonLoader size={20} className="text-icon-base-primary" />
                        <p className="text-callout text-text-base-secondary">Загружаем…</p>
                    </div>
                </div>
            </Section>
        </>
    );
}

export default SplashScreen;
export { SplashScreen };
