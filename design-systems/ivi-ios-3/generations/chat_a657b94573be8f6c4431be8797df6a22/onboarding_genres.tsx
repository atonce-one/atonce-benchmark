import React, { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { CheckOption } from '@ds/components/CheckOption';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Sticky } from '@ds/components/Sticky';

const genres = ['Комедии', 'Драмы', 'Детективы', 'Фантастика', 'Мультфильмы', 'Ужасы', 'Мелодрамы', 'Боевики'];

type OnboardingGenresProps = {
    onBackClick?: () => void;
    onSkipClick?: () => void;
    onContinueClick?: (selected: string[]) => void;
};

/**
 * ## Page: Onboarding — favourite genres
 *
 * Step 2 of 3. The person ticks several genres; Continue is enabled once at least one is selected.
 */
function OnboardingGenresScreen({ onBackClick, onSkipClick, onContinueClick }: OnboardingGenresProps = {}) {
    const [selected, setSelected] = useState<string[]>([]);

    const toggle = (genre: string, checked: boolean) => {
        setSelected((prev) => (checked ? (prev.includes(genre) ? prev : [...prev, genre]) : prev.filter((g) => g !== genre)));
    };

    const count = selected.length;

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="transparent"
                    showBackButton
                    onBackClick={onBackClick}
                    showExtraButton
                    extraButtonText="Пропустить"
                    onExtraClick={onSkipClick}
                />
            </Sticky>

            <Section gap="Small" spacingTop={2} spacingBottom={4}>
                <BlockHeader
                    header="Что вы любите смотреть"
                    subheader="Отметьте жанры, и мы подберём рекомендации"
                    size="page"
                    composition="chep"
                    arrowMode="none"
                />
                <SlidePoints count={3} activeIndex={1} label="Шаг 2 из 3" />
            </Section>

            <Section gap="Tight" spacingBottom={8}>
                {genres.map((genre) => (
                    <CheckOption
                        key={genre}
                        label={genre}
                        checked={selected.includes(genre)}
                        onChange={(checked) => toggle(genre, checked)}
                    />
                ))}
            </Section>

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={2} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Продолжить"
                        secondaryText={count > 0 ? `Выбрано ${count}` : undefined}
                        disabled={count === 0}
                        onClick={() => onContinueClick?.(selected)}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export default OnboardingGenresScreen;
export { OnboardingGenresScreen };
