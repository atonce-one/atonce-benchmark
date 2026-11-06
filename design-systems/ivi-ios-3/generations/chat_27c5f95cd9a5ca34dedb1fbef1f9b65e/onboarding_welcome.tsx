import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateOnboardingStep } from './components/CandidateOnboardingStep';

const WELCOME_POSTERS = [
  { src: '/api/v0/assets/by-global-id/gid_asset_68813e82d3f84f60b7c5d07bd34b90a0/content', alt: 'Склиф' },
  { src: '/api/v0/assets/by-global-id/gid_asset_a971b0d26fcb45c69e7091e7213232d0/content', alt: 'Оппенгеймер' },
  { src: '/api/v0/assets/by-global-id/gid_asset_6615f8d817344691b4eb1be6a4a6604e/content', alt: 'Золотое дно' },
  { src: '/api/v0/assets/by-global-id/gid_asset_9319fbc5724d4464b2071d60233102ed/content', alt: 'Игра в кальмара' },
  { src: '/api/v0/assets/by-global-id/gid_asset_4ee88d9bfb2a4e9cbe9105045302e392/content', alt: 'Оперативная память' },
];

function OnboardingWelcome() {
  const finishOnboarding = () => {
    window.dispatchEvent(new CustomEvent('ivi:onboarding-finish', { detail: { from: 'onboarding_welcome' } }));
  };

  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar
          showStatusBar
          surface="transparent"
          showBackButton={false}
          showTitle={false}
          showExtraButton
          extraButtonText="Пропустить"
          onExtraClick={finishOnboarding}
        />
      </Sticky>
      <CandidateOnboardingStep
        posters={WELCOME_POSTERS}
        title="Добро пожаловать в Иви"
        description="Тысячи фильмов и сериалов — смотрите когда угодно."
        stepsCount={3}
        activeStep={0}
        ctaLabel="Далее"
        ctaHref="./onboarding_interests"
      />
      <Sticky side="bottom" disableBodyPadding stackChildren={false}>
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export default OnboardingWelcome;
export { OnboardingWelcome };
