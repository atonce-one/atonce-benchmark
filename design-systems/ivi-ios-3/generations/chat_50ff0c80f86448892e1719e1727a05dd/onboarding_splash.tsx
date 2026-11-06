import { Sticky } from '@ds/components/Sticky';
import { StatusBar } from '@ds/components/StatusBar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { ButtonLoader } from '@ds/components/ButtonLoader';

/**
 * ## Page: Onboarding splash
 *
 * First launch of the ivi app: the brand identity in the centre and a loader underneath.
 * No buttons, fields or tab bar — this is the first step of the first impression flow.
 */
function OnboardingSplashScreen() {
  return (
    <>
      <Sticky side="top">
        <StatusBar surface="transparent" />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingTop={12} spacingBottom={12} gap="Wide">
        <SubscriptionHero layout="titleOnly" brand="ivi" showLogo showNavigation={false} title="Иви" />
        <div aria-busy="true" role="status" aria-label="Загрузка" className="flex justify-center pt-16">
          <ButtonLoader size={20} />
        </div>
      </Section>
    </>
  );
}

export { OnboardingSplashScreen };
