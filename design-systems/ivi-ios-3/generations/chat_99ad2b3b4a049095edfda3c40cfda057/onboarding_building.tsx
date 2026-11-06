import { Sticky } from '@ds/components/Sticky';
import { StatusBar } from '@ds/components/StatusBar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { ButtonLoader } from '@ds/components/ButtonLoader';
import { SymbolIcon } from '@ds/components/SymbolIcon';

/**
 * ## Page: Onboarding · Building your feed
 *
 * Step 4 of the taste onboarding. The user's picked titles float in a softly pulsing fan
 * while the personal feed is assembled; then the app continues to onboarding_feed.
 * The loading region carries aria-busy="true". Motion stops under prefers-reduced-motion.
 */
function OnboardingBuildingScreen() {
  return (
    <>
      <Sticky side="top" zIndex={20}>
        <StatusBar surface="opaque" />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingTop={8} spacingBottom={0} gap="None">
        <div className="w-full animate-pulse motion-reduce:animate-none">
          <SubscriptionHero
            layout="fan"
            showLogo={false}
            showNavigation={false}
            title=""
            posters={[
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: '' },
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: '' },
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: 'Первый отдел' },
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: '' },
              { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: '' },
            ]}
          />
        </div>
      </Section>
      <Section background="Primary" spacingTop={8} spacingBottom={12} gap="Wide" ariaLabelledBy="building-title">
        <div aria-busy="true" aria-live="polite" className="flex flex-col gap-8">
          <div className="flex flex-col items-center gap-2 text-center">
            <h1 id="building-title" className="font-sans font-bold text-title-s text-text-base-primary">
              Building your feed
            </h1>
            <p className="font-sans font-regular text-body text-text-base-secondary">
              Matching 3 genres and 5 titles to thousands of movies and series
            </p>
          </div>
          <ul className="flex flex-col gap-4">
            <li className="flex items-center gap-3">
              <SymbolIcon name="success" size={20} />
              <span className="font-sans font-medium text-body text-text-base-secondary">Analysing your genres</span>
            </li>
            <li className="flex items-center gap-3">
              <ButtonLoader size={20} />
              <span className="font-sans font-medium text-body text-text-base-primary">Finding similar titles</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="size-5" aria-hidden="true" />
              <span className="font-sans font-medium text-body text-text-base-tertiary">Putting your feed together</span>
            </li>
          </ul>
        </div>
      </Section>
    </>
  );
}

export { OnboardingBuildingScreen };
