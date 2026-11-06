import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';
import { CandidateOnboardingStepHeader } from './components/CandidateOnboardingStepHeader';

/**
 * Онбординг · Шаг 3 из 3 · Пробная подписка Иви.
 * Обе кнопки завершают онбординг; оплата не проводится.
 */
function OnboardingTrialScreen() {
  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar
          showStatusBar
          surface="transparent"
          showBackButton
          onBackClick={() => {
            window.location.hash = 'onboarding_genres';
          }}
        />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <SubscriptionHero
          posters={[
            { imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-1.png', alt: '' },
            { imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-2.png', alt: '' },
            { imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-3.png', alt: 'Первый отдел' },
            { imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-4.png', alt: '' },
            { imageSrc: '/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-5.png', alt: '' },
          ]}
          artworkMode="figmaFan"
          glowImageSrc="/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-glow.png"
          showLogo={false}
        />
      </Section>
      <CandidateOnboardingStepHeader
        stepCount={3}
        activeStep={3}
        title={'30\u00a0дней Иви бесплатно'}
        text={'Потом 399\u00a0₽ в\u00a0месяц, отменить можно в\u00a0любой момент'}
        background="Primary"
        spacingTop={4}
        spacingBottom={6}
      />
      <Section background="Primary" spacingTop={0} spacingBottom={8} gap="Small">
        <Button
          style="primary"
          size={48}
          fullWidth
          label="Попробовать бесплатно"
          onClick={() => {
            window.location.hash = '';
          }}
        />
        <Button
          style="tertiary"
          size={48}
          fullWidth
          label="Не сейчас"
          onClick={() => {
            window.location.hash = '';
          }}
        />
      </Section>
    </>
  );
}

export { OnboardingTrialScreen };
