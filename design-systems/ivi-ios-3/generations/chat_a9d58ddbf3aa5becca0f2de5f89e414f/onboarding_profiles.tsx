import { Navbar } from '@ds/components/Navbar'
import { Sticky } from '@ds/components/Sticky'
import { CandidateOnboardingStep } from './components/CandidateOnboardingStep'

function OnboardingProfiles() {
  const handleBack = () => {
    window.location.href = './onboarding_offline'
  }

  const handleStart = () => {
    window.localStorage.setItem('onboardingCompleted', 'true')
    window.location.href = '/'
  }

  return (
    <>
      <Sticky side="top">
        <Navbar
          surface="transparent"
          showStatusBar
          showBackButton
          showTitle={false}
          onBackClick={handleBack}
        />
      </Sticky>
      <CandidateOnboardingStep
        imageSrc="/api/v0/assets/by-global-id/gid_asset_3af2d3e7789e4b2ba18a1c2bb918b021/content"
        imageAlt="Мультфильм для всей семьи"
        title="Профили для всей семьи"
        description="У каждого — свои рекомендации. А для детей есть безопасный детский профиль."
        stepsCount={3}
        activeStep={2}
        ctaLabel="Начать смотреть"
        onCtaClick={handleStart}
      />
    </>
  )
}

export { OnboardingProfiles }
