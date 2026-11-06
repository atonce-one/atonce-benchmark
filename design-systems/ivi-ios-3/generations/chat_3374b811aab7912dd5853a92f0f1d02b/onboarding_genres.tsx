import { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SimpleTile } from '@ds/components/SimpleTile';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Sticky } from '@ds/components/Sticky';

function goTo(pageId: string) {
    if (typeof window !== 'undefined') {
        window.location.assign(`./${pageId}`);
    }
}

function genresWord(n: number): string {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return 'жанр';
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'жанра';
    return 'жанров';
}

/**
 * ## Page: Onboarding · Genres
 *
 * Шаг 2 из 3: пользователь отмечает любимые жанры, чтобы настроить рекомендации.
 */
function OnboardingGenresScreen() {
    const [selected, setSelected] = useState<string[]>([]);

    const toggle = (genre: string) => {
        setSelected((prev) =>
            prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre],
        );
    };

    const status = (genre: string): 'idle' | 'selected' =>
        selected.includes(genre) ? 'selected' : 'idle';

    const count = selected.length;
    const subheader =
        count === 0
            ? 'Рекомендации подстроятся под ваш выбор'
            : `Рекомендации подстроятся под ваш выбор · выбрано ${count} ${genresWord(count)}`;

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    showBackButton
                    backButtonText="Назад"
                    onBackClick={() => goTo('onboarding_welcome')}
                    showExtraButton
                    extraButtonText="Пропустить"
                    onExtraClick={() => goTo('onboarding_trial')}
                />
            </Sticky>

            <Section spacingTop={4} spacingBottom={4} gap="Medium">
                <BlockHeader
                    header="Что вам нравится?"
                    size="page"
                    arrowMode="none"
                />
                <BlockHeader
                    header={subheader}
                    size="elsys"
                    arrowMode="none"
                />
                <SlidePoints count={3} activeIndex={1} label="Шаг 2 из 3" />
            </Section>

            <Section spacingBottom={8}>
                <div className="flex flex-wrap gap-2">
                    <SimpleTile label="Комедии" showIcon={false} status={status('Комедии')} onClick={() => toggle('Комедии')} />
                    <SimpleTile label="Драмы" showIcon={false} status={status('Драмы')} onClick={() => toggle('Драмы')} />
                    <SimpleTile label="Боевики" showIcon={false} status={status('Боевики')} onClick={() => toggle('Боевики')} />
                    <SimpleTile label="Ужасы" showIcon={false} status={status('Ужасы')} onClick={() => toggle('Ужасы')} />
                    <SimpleTile label="Фантастика" showIcon={false} status={status('Фантастика')} onClick={() => toggle('Фантастика')} />
                    <SimpleTile label="Мелодрамы" showIcon={false} status={status('Мелодрамы')} onClick={() => toggle('Мелодрамы')} />
                    <SimpleTile label="Детективы" showIcon={false} status={status('Детективы')} onClick={() => toggle('Детективы')} />
                    <SimpleTile label="Приключения" showIcon={false} status={status('Приключения')} onClick={() => toggle('Приключения')} />
                    <SimpleTile label="Мультфильмы" showIcon={false} status={status('Мультфильмы')} onClick={() => toggle('Мультфильмы')} />
                    <SimpleTile label="Документальные" showIcon={false} status={status('Документальные')} onClick={() => toggle('Документальные')} />
                    <SimpleTile label="Триллеры" showIcon={false} status={status('Триллеры')} onClick={() => toggle('Триллеры')} />
                    <SimpleTile label="Аниме" showIcon={false} status={status('Аниме')} onClick={() => toggle('Аниме')} />
                </div>
            </Section>

            <Sticky side="bottom" zIndex={30}>
                <Section spacingTop={2} spacingBottom={4} background="Primary">
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label={count > 0 ? `Продолжить · ${count}` : 'Продолжить'}
                        disabled={count === 0}
                        onClick={() => goTo('onboarding_trial')}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { OnboardingGenresScreen };
