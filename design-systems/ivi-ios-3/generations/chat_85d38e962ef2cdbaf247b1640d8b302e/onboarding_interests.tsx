import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CandidateOnboardingStep } from './components/CandidateOnboardingStep';
import { CandidateInterestPicker } from './components/CandidateInterestPicker';

const MIN_GENRES = 3;

const goTo = (pageId: string) => {
    if (typeof window !== 'undefined') {
        window.location.assign(pageId);
    }
};

/**
 * ## Page: Онбординг — выбор интересов (шаг 2 из 3)
 *
 * Пользователь отмечает минимум три жанра, чтобы ivi подобрал рекомендации.
 */
export default function OnboardingInterests() {
    const [selected, setSelected] = useState<string[]>(['comedy', 'drama']);
    const count = selected.length;
    const reached = count >= MIN_GENRES;

    return (
        <>
            <Sticky side="top">
                <Navbar
                    surface="transparent"
                    showStatusBar
                    showNavigation
                    showBackButton
                    onBackClick={() => goTo('onboarding_welcome')}
                    showExtraButton
                    extraButtonText="Пропустить"
                    onExtraClick={() => goTo('onboarding_profile')}
                    showTitle={false}
                />
            </Sticky>
            <CandidateOnboardingStep
                title="Что вам нравится?"
                description="Выберите минимум 3 жанра — мы подберём рекомендации"
                stepsCount={3}
                activeStep={1}
                primaryLabel="Продолжить"
                primaryDisabled={!reached}
                onPrimaryClick={() => {
                    if (reached) goTo('onboarding_profile');
                }}
            >
                <CandidateInterestPicker
                    sidePadding="None"
                    selected={selected}
                    onChange={setSelected}
                    minSelected={MIN_GENRES}
                    counterLabel={reached ? 'Выбрано {count}' : 'Выбрано {count} из {min}'}
                    ariaLabel="Любимые жанры"
                    options={[
                        { value: 'comedy', label: 'Комедии' },
                        { value: 'drama', label: 'Драмы' },
                        { value: 'action', label: 'Боевики' },
                        { value: 'thriller', label: 'Триллеры' },
                        { value: 'scifi', label: 'Фантастика' },
                        { value: 'melodrama', label: 'Мелодрамы' },
                        { value: 'detective', label: 'Детективы' },
                        { value: 'horror', label: 'Ужасы' },
                        { value: 'cartoons', label: 'Мультфильмы' },
                        { value: 'documentary', label: 'Документальное' },
                        { value: 'anime', label: 'Аниме' },
                        { value: 'adventure', label: 'Приключения' },
                    ]}
                />
            </CandidateOnboardingStep>
        </>
    );
}

export { OnboardingInterests };
