import React, { useCallback } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CandidateOnboardingStep } from './components/CandidateOnboardingStep';

/**
 * ## Page: Онбординг — приветствие (шаг 1 из 3)
 *
 * Иллюстрация, заголовок, короткое описание, точки шагов и одна кнопка «Далее».
 */
function OnboardingWelcome() {
    const handleNext = useCallback(() => {
        window.location.href = 'onboarding_interests';
    }, []);

    const handleSkip = useCallback(() => {
        // Завершение онбординга: пользователь переходит сразу в приложение.
        window.dispatchEvent(new CustomEvent('onboarding:finish', { detail: { skipped: true } }));
    }, []);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    surface="transparent"
                    showStatusBar
                    showTitle={false}
                    showBackButton={false}
                    showExtraButton
                    extraButtonText="Пропустить"
                    onExtraClick={handleSkip}
                />
            </Sticky>
            <CandidateOnboardingStep
                imageSrc="/api/v0/assets/by-global-id/gid_asset_78e9dce0660342538a75767850bae2d4/content"
                imageAlt="Постеры фильмов, сериалов и мультфильмов"
                title="Добро пожаловать в ivi"
                description="Фильмы, сериалы и мультфильмы — смотрите, где и когда удобно"
                stepsCount={3}
                activeStep={0}
                primaryLabel="Далее"
                onPrimaryClick={handleNext}
            />
        </>
    );
}

export { OnboardingWelcome };
