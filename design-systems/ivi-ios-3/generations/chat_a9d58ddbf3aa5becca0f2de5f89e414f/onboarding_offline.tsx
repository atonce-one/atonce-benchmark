import { Sticky } from '@ds/components/Sticky'
import { Navbar } from '@ds/components/Navbar'
import { CandidateOnboardingStep } from './components/CandidateOnboardingStep'

const goTo = (pageId: string) => {
  if (typeof window !== 'undefined') {
    window.location.assign(`./${pageId}`)
  }
}

function OnboardingOffline() {
  return (
    <>
      <Sticky side="top">
        <Navbar
          surface="transparent"
          showStatusBar
          showBackButton
          onBackClick={() => goTo('onboarding_welcome')}
          showExtraButton
          extraButtonText="Пропустить"
          onExtraClick={() => goTo('index')}
          showTitle={false}
        />
      </Sticky>
      <CandidateOnboardingStep
        imageAlt="Человек смотрит сериал на смартфоне в дороге"
        title="Смотрите без интернета"
        description="Скачивайте фильмы и сериалы заранее и смотрите в самолёте, поезде или метро"
        stepsCount={3}
        activeStep={1}
        ctaLabel="Далее"
        onCtaClick={() => goTo('onboarding_profiles')}
      />
    </>
  )
}

export { OnboardingOffline }
