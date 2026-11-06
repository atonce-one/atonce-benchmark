import { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { SimpleTile } from '@ds/components/SimpleTile';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Onboarding · Genres
 *
 * Step 2 of the taste onboarding: toggle favourite genres, then continue to title picks.
 */
function OnboardingGenresScreen() {
    const [selected, setSelected] = useState<string[]>(['Comedy', 'Sci-fi', 'Detective']);

    const toggle = (genre: string) => {
        setSelected((prev) =>
            prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre],
        );
    };

    const status = (genre: string): 'idle' | 'selected' =>
        selected.includes(genre) ? 'selected' : 'idle';

    const go = (href: string) => {
        window.location.href = href;
    };

    const count = selected.length;

    const genres = [
        'Comedy', 'Drama', 'Thriller', 'Sci-fi', 'Detective', 'Romance', 'Animation',
        'Anime', 'Horror', 'Adventure', 'Documentary', 'Family', 'Fantasy', 'Sport',
    ];

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <Navbar
                    size="small"
                    showStatusBar
                    showNavigation
                    showBackButton
                    onBackClick={() => go('./onboarding_welcome')}
                    showTitle
                    title="Step 2 of 4"
                    showExtraButton
                    extraButtonText="Skip"
                    onExtraClick={() => go('./onboarding_titles')}
                />
            </Sticky>
            <Section spacingTop={4} spacingBottom={6} gap="Medium">
                <BlockHeader
                    header="What do you like to watch?"
                    subheader="Pick a few genres and we’ll tune your feed."
                    size="section"
                />
                <div className="flex flex-wrap gap-2">
                    {genres.map((genre) => (
                        <SimpleTile
                            key={genre}
                            label={genre}
                            showIcon={false}
                            status={status(genre)}
                            onClick={() => toggle(genre)}
                        />
                    ))}
                </div>
            </Section>
            <Sticky side="bottom" zIndex={10}>
                <Section spacingTop={3} spacingBottom={8} background="Primary">
                    <Button
                        style="primary"
                        size={56}
                        fullWidth
                        label={count > 0 ? `Continue · ${count}` : 'Continue'}
                        disabled={count === 0}
                        state={count === 0 ? 'disabled' : 'idle'}
                        href={count > 0 ? './onboarding_titles' : undefined}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { OnboardingGenresScreen };
