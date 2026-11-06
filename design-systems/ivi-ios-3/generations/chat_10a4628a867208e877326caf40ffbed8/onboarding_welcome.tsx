import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateOnboardingStep } from './components/CandidateOnboardingStep';

type OnboardingWelcomeProps = {
  /** Host callback: leave onboarding. */
  onSkip?: () => void;
  /** Host callback: go to onboarding_downloads. When absent, the button links there. */
  onNext?: () => void;
};

function OnboardingWelcome({ onSkip, onNext }: OnboardingWelcomeProps) {
  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar
          showStatusBar
          surface="transparent"
          showBackButton={false}
          showExtraButton
          extraButtonText="Пропустить"
          onExtraClick={onSkip}
        />
      </Sticky>
      <CandidateOnboardingStep
        imageSrc="/api/v0/assets/by-global-id/gid_asset_3b9bec4d073349909e561919aa44473d/content"
        imageAlt="Постеры фильмов, сериалов и мультфильмов"
        title="Добро пожаловать в Иви"
        description="Тысячи фильмов, сериалов и мультфильмов для всей семьи — в одном приложении"
        stepCount={3}
        activeStep={0}
        ctaLabel="Далее"
        onCtaClick={onNext}
        ctaHref={onNext ? undefined : 'onboarding_downloads'}
      />
      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export default OnboardingWelcome;
export { OnboardingWelcome };
