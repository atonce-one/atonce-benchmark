import type { CSSProperties } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Navbar } from '@ds/components/Navbar';
import { PosterApp } from '@ds/components/PosterApp';
import { Section } from '@ds/components/Section';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Sticky } from '@ds/components/Sticky';

type CollagePoster = { imageSrc: string; alt: string };

const POSTERS: CollagePoster[] = [
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content', alt: 'Интерстеллар' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_efa8efe9e9fe4667859eda281977db98/content', alt: 'Том и Джерри' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_76084a5936cd436aaf43db96c2210a65/content', alt: 'Властелин колец: Братство кольца' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_6615f8d817344691b4eb1be6a4a6604e/content', alt: 'Золотое дно' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_c32637e936b542769f81514dae6f2549/content', alt: 'Мстители: Финал' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_5ebddd52866f488aba468b48fdfaa906/content', alt: 'Маша и Медведь' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content', alt: 'Тёмный рыцарь' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_192a4ad4ad004ab28cf06d9f0fed6580/content', alt: 'Ронин' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content', alt: 'Супер Марио: Галактическое кино' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_911a9bf932084f38b0976a46dc4f0581/content', alt: 'Крёстный отец' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content', alt: 'Зелёная миля' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_680b47003b9b46c1a373a9f6dcd831fe/content', alt: 'Твоё имя' },
];

const ROWS = 3;
const POSTERS_PER_ROW = 7;
// Neighbouring rows are shifted horizontally by about half a poster.
const ROW_SHIFT_CLASS = ['-ml-[22px]', '-ml-[70px]', '-ml-[22px]'];
const ROW_SHIFT_PX = [-22, -70, -22];

const TILT_STYLE: CSSProperties = {
    transform: 'rotate(-6deg) scale(1.12)',
    transformOrigin: 'center',
    paddingTop: 24,
    paddingBottom: 24,
};

// The bottom of the collage dissolves into whatever is behind it — the page background.
const FADE_MASK = 'linear-gradient(to bottom, #000 0%, #000 50%, transparent 100%)';
const MASK_STYLE: CSSProperties = {
    maskImage: FADE_MASK,
    WebkitMaskImage: FADE_MASK,
};

const collageRows: CollagePoster[][] = Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: POSTERS_PER_ROW }, (_, k) => POSTERS[(k * ROWS + r) % POSTERS.length]),
);

/**
 * ## Page: Onboarding · Welcome
 *
 * Step 1 of 3: a poster collage, one heading, one line of copy, step dots and the Start button.
 */
function OnboardingWelcomeScreen() {
    return (
        <>
            <Sticky side="top" disableBodyPadding>
                <Navbar showStatusBar surface="transparent" showNavigation={false} />
            </Sticky>

            <Section spacingTop={0} spacingBottom={0} sidePadding="None" gap="None">
                <div className="relative isolate w-full overflow-hidden" style={MASK_STYLE}>
                    <div className="flex flex-col gap-2 -rotate-6 py-6" style={TILT_STYLE}>
                        {collageRows.map((row, r) => (
                            <div
                                key={r}
                                className={['flex flex-nowrap gap-2', ROW_SHIFT_CLASS[r]].join(' ')}
                                style={{ marginLeft: ROW_SHIFT_PX[r] }}
                            >
                                {row.map((poster, k) => (
                                    <PosterApp
                                        key={`${r}-${k}-${poster.imageSrc}`}
                                        loading="eager"
                                        imageSrc={poster.imageSrc}
                                        alt={poster.alt}
                                    />
                                ))}
                            </div>
                        ))}
                    </div>
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-3/5 bg-gradient-to-t from-[var(--surface-base-page)] to-transparent"
                    />
                </div>
            </Section>

            <Section gap="Tight" spacingTop={2} spacingBottom={2}>
                <BlockHeader header="Тысячи фильмов и сериалов" size="page" arrowMode="none" />
                <BlockHeader
                    header="Блокбастеры, комедии, мультфильмы и сериалы — смотрите где угодно"
                    size="elsys"
                    arrowMode="none"
                />
                <SlidePoints count={3} activeIndex={0} />
            </Section>

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={4} spacingBottom={4}>
                    <Button style="primary" size={48} fullWidth label="Начать" href="./onboarding_genres" />
                    <Button style="player" size={48} fullWidth label="Уже есть аккаунт" />
                </Section>
            </Sticky>
        </>
    );
}

export { OnboardingWelcomeScreen };
