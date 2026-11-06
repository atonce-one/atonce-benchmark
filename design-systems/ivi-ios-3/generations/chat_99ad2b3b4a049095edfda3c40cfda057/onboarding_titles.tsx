import { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { TextBadge } from '@ds/components/TextBadge';
import { PosterApp } from '@ds/components/PosterApp';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { Button } from '@ds/components/Button';
import { runtimeVars } from '@ds/components/internal/runtime';

const MIN_SELECTED = 3;

const POSTERS: { src: string; alt: string }[] = [
    { src: '/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content', alt: 'Breaking Bad' },
    { src: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content', alt: 'Barbie' },
    { src: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content', alt: 'Oppenheimer' },
    { src: '/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content', alt: 'Parasite' },
    { src: '/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content', alt: 'Shōgun' },
    { src: '/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content', alt: 'Squid Game' },
    { src: '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content', alt: 'Succession' },
    { src: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content', alt: 'Wednesday' },
    { src: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content', alt: 'The Penguin' },
    { src: '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content', alt: 'The Matrix' },
    { src: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content', alt: 'Everything Everywhere All at Once' },
    { src: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content', alt: 'The Last of Us' },
    { src: '/api/v0/assets/by-global-id/gid_asset_a69130016f3440afba6bff7797ea8f37/content', alt: 'The Wolf of Wall Street' },
    { src: '/api/v0/assets/by-global-id/gid_asset_af82ae4a5abd47f4a81d010182a6d66b/content', alt: 'The White Lotus' },
    { src: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content', alt: 'Dune: Part Two' },
];

/**
 * ## Page: Onboarding — liked titles
 *
 * Taste onboarding step: mark at least three titles you liked, then continue.
 */
function OnboardingTitlesScreen() {
    const [selected, setSelected] = useState<number[]>([0, 3]);

    const toggle = (index: number) => {
        setSelected((prev) =>
            prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
        );
    };

    const count = selected.length;
    const done = count >= MIN_SELECTED;
    const progress = Math.min(count / MIN_SELECTED, 1);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    onBackClick={() => {
                        window.location.href = './onboarding_genres';
                    }}
                    showTitle
                    title="Step 2 of 2"
                />
            </Sticky>

            <Section spacingTop={4} spacingBottom={6} gap="Medium">
                <BlockHeader
                    header="Pick at least 3 you liked"
                    subheader="We'll use them to tune your recommendations"
                    size="page"
                />
                <div className="flex flex-col gap-2">
                    <div className="flex items-center">
                        <TextBadge
                            label={done ? 'Great choice!' : `${count} of ${MIN_SELECTED} selected`}
                            variant={done ? 'madrid' : 'hanoi'}
                            size="medium"
                        />
                    </div>
                    <div className="h-1 w-full rounded-full overflow-hidden bg-surface-base-selected">
                        <div
                            className="h-full rounded-full bg-surface-brand-primary w-runtime transition"
                            style={runtimeVars({ width: `${progress * 100}%` })}
                        />
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                    {POSTERS.map((poster, index) => {
                        const isSelected = selected.includes(index);
                        return (
                            <div key={poster.src} className="relative">
                                <PosterApp
                                    imageSrc={poster.src}
                                    alt={poster.alt}
                                    ariaLabel={isSelected ? `${poster.alt}, selected` : poster.alt}
                                    loading={index < 6 ? 'eager' : 'lazy'}
                                    className="w-full"
                                    onClick={() => toggle(index)}
                                />
                                {isSelected ? (
                                    <div className="absolute inset-0 rounded-md bg-scrim-base-soft pointer-events-none">
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <SymbolIcon name="success_solid" size={40} />
                                        </div>
                                    </div>
                                ) : null}
                            </div>
                        );
                    })}
                </div>
            </Section>

            <Sticky side="bottom">
                <Section spacingTop={3} spacingBottom={8} background="Primary">
                    <Button
                        label="Continue"
                        style="primary"
                        size={56}
                        fullWidth
                        disabled={!done}
                        state={done ? 'idle' : 'disabled'}
                        href={done ? './onboarding_building' : undefined}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { OnboardingTitlesScreen };
