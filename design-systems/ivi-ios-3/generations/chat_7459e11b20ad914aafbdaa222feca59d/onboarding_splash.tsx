import { StatusBar } from '@ds/components/StatusBar';
import { Section } from '@ds/components/Section';
import { SubscriptionBadge } from '@ds/components/SubscriptionBadge';
import { ButtonLoader } from '@ds/components/ButtonLoader';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Onboarding splash
 *
 * Шаг 1 из 8 first impression flow: сплэш при первом запуске.
 * Прозрачный статус-бар, по центру знак Иви и индикатор загрузки. Без навигации и tab bar.
 */
function OnboardingSplashScreen() {
  return (
    <>
      <Sticky side="top">
        <StatusBar surface="transparent" />
      </Sticky>
      <Section sidePadding="Default" spacingTop={12} spacingBottom={12} gap="None">
        <div
          className="flex flex-col items-center justify-center gap-8 py-16"
          aria-busy="true"
          aria-label="Иви загружается"
        >
          <div className="py-16">
            <SubscriptionBadge brand="ivi" style="linus" size="azom" imageAlt="Иви" />
          </div>
          <ButtonLoader size={20} />
        </div>
      </Section>
    </>
  );
}

export { OnboardingSplashScreen };
