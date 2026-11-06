import { Navbar } from '@ds/components/Navbar'
import { Sticky } from '@ds/components/Sticky'
import { CandidateOnboardingStep } from './components/CandidateOnboardingStep'

/**
 * ## Page: Onboarding — Welcome (1/3)
 *
 * Первый шаг онбординга: картинка, заголовок, короткий текст, точки 1/3, кнопка «Далее».
 * «Далее» ведёт на onboarding_offline, «Пропустить» завершает онбординг.
 */
function OnboardingWelcome() {
    const goNext = () => {
        window.location.assign('./onboarding_offline')
    }

    const finishOnboarding = () => {
        window.location.assign('./')
    }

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
                    onExtraClick={finishOnboarding}
                />
            </Sticky>
            <CandidateOnboardingStep
                imageSrc="/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content"
                imageAlt="Коллаж из постеров фильмов и сериалов"
                title="Добро пожаловать в ivi"
                description="Тысячи фильмов, сериалов и мультфильмов — смотрите когда угодно и где угодно."
                stepsCount={3}
                activeStep={0}
                ctaLabel="Далее"
                onCtaClick={goNext}
                spacingTop={4}
                spacingBottom={8}
            />
        </>
    )
}

export { OnboardingWelcome }
