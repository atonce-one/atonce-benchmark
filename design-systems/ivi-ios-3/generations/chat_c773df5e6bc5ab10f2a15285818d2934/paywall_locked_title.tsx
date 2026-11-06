import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Paywall — locked title
 *
 * Step 1 of Paywall → Plan comparison → Checkout → Success.
 * A trailer still of the locked title, its facts, one 'Choose a plan' action and a quiet 'Not now'.
 */
function PaywallLockedTitleScreen() {
  const goBack = () => window.history.back();
  const goToPlans = () => window.location.assign('plan_comparison');

  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar showStatusBar showBackButton surface="transparent" onBackClick={goBack} />
      </Sticky>
      <PlayerAndActions
        pinned={false}
        variant="series"
        videoSrc=""
        posterSrc="/api/v0/assets/by-global-id/gid_asset_fc984f9e2d5d4786acc728eb9b554612/content"
        autoPlay={false}
        actions={[]}
        showBackButton={false}
        showVolumeButton={false}
        showBadge={false}
        title="Northern Lights"
      />
      <SeriesMetadataAndCta
        layout="detail"
        overline="Included with a subscription"
        title="Northern Lights"
        rating=""
        meta={['2025', '16+', '1 season']}
        description="Two strangers stranded in a polar town chase the aurora and the truth about a winter that never ends."
        ctaTitle="Choose a plan"
        ctaSubtitle="From $4.99/month"
        onPlay={goToPlans}
      />
      <Section spacingTop={2} spacingBottom={8}>
        <Button style="tertiary" size={48} fullWidth label="Not now" onClick={goBack} />
      </Section>
      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export { PaywallLockedTitleScreen };
export default PaywallLockedTitleScreen;
