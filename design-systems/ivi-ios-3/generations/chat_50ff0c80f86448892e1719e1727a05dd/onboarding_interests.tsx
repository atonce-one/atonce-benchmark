import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Section } from '@ds/components/Section';
import { SimpleTile } from '@ds/components/SimpleTile';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Onboarding interests
 *
 * First impression flow, step 3 of 3: the viewer picks favourite genres for a personal feed.
 * The primary button shows the selected count and stays disabled until three genres are chosen.
 */
export default function OnboardingInterestsScreen() {
    const genres = [
        'Комедии',
        'Драмы',
        'Детективы',
        'Триллеры',
        'Фантастика',
        'Мелодрамы',
        'Аниме',
        'Дорамы',
        'Мультфильмы',
        'Ужасы',
        'Документальное',
        'Спорт',
    ];
    const [selected, setSelected] = useState<string[]>([]);
    const toggle = (genre: string) =>
        setSelected((prev) => (prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]));
    const count = selected.length;
    const ready = count >= 3;

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar title="Интересы" showTitle onBackClick={() => window.history.back()} />
                <Section spacingTop={0} spacingBottom={2} gap="None">
                    <SlidePoints count={3} activeIndex={2} label="Шаг 3 из 3" />
                </Section>
            </Sticky>
            <Section spacingTop={6} spacingBottom={0} gap="Small">
                <h1 className="font-sans font-bold text-title-m text-text-base-primary">Что любишь смотреть?</h1>
                <p className="font-sans font-regular text-body text-text-base-secondary">
                    Выбери хотя бы три жанра — подберём кино под тебя
                </p>
            </Section>
            <Section spacingTop={6} spacingBottom={12} gap="None">
                <div className="flex flex-wrap gap-2">
                    {genres.map((genre) => (
                        <SimpleTile
                            key={genre}
                            label={genre}
                            showIcon={false}
                            status={selected.includes(genre) ? 'selected' : 'idle'}
                            onClick={() => toggle(genre)}
                        />
                    ))}
                </div>
            </Section>
            <Sticky side="bottom">
                <Section spacingTop={2} spacingBottom={8} gap="None">
                    <Button
                        style="primary"
                        size={56}
                        fullWidth
                        label={count > 0 ? `Готово · ${count}` : 'Готово'}
                        disabled={!ready}
                        state={ready ? 'idle' : 'disabled'}
                        onClick={() => undefined}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { OnboardingInterestsScreen };
