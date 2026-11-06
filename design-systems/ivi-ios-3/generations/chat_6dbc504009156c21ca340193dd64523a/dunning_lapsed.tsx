import React from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { PosterShelf } from '@ds/components/PosterShelf';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

export default function DunningLapsed() {
  const lockedPosters = [
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_c9b1c0f6167e42fea51c37e119ea2d94/content', alt: 'Fallout' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_af82ae4a5abd47f4a81d010182a6d66b/content', alt: 'The White Lotus' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_e38ad211502f49a8b664fd3e95bcc92a/content', alt: 'The Last of Us' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_031f84fe56074b50a170ee24ac1b0566/content', alt: 'Shogun' },
    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content', alt: 'Everything Everywhere All at Once' }
  ];

  return (
    <>
      <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
        <Navbar showStatusBar surface="transparent" onBackClick={() => window.history.back()} />
      </Sticky>
      <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
        <Section spacingTop={12} spacingBottom={6} gap="Small">
          <div className="flex flex-col items-center gap-3 pt-14 text-center text-text-base-primary">
            <div className="flex h-18 w-18 items-center justify-center rounded-full bg-surface-base-plate p-4">
              <DefaultIcon name="lock" size={40} />
            </div>
            <h1 className="text-title-s font-bold">Your subscription has ended</h1>
            <p className="text-callout opacity-60">
              Your grace period ended on 12 December, so your ivi subscription (399 ₽ / month) is now paused.
            </p>
          </div>
        </Section>

        <Section sidePadding="None" spacingTop={2} spacingBottom={0} gap="Joined">
          <CellGroup density="subscription" title="Now unavailable" titlePlacement="inside" titleTone="error" spacingBottom={0}>
            <Cell title="Thousands of movies and series" iconSize={20} leftSide={<AdvantageIcon name="movies" size={20} />} hasDivider />
            <Cell title="Exclusive ivi originals" iconSize={20} leftSide={<AdvantageIcon name="exclusive" size={20} />} hasDivider />
            <Cell title="Downloads for offline viewing" iconSize={20} leftSide={<DefaultIcon name="download" size={20} />} hasDivider />
            <Cell title="Watching without ads" iconSize={20} leftSide={<AdvantageIcon name="no_ads" size={20} />} />
          </CellGroup>
        </Section>

        <Section sidePadding="None" spacingTop={12} spacingBottom={0} gap="None">
          <PosterShelf variant="subscription" header="Locked until you renew" spacingTop={2} spacingBottom={0} posters={lockedPosters} />
        </Section>

        <Section spacingTop={12} spacingBottom={4} gap="Small">
          <Button hasBulb={true} iconMode="withLoader" textAlign="left" state="disabled" style="primary" size={56} fullWidth label="Restore for 399 ₽" />
          <Button style="secondaryOverlay" size={48} fullWidth label="See cheaper plans" />
        </Section>

        <Section spacingTop={2} spacingBottom={12} gap="None">
          <CellGroup density="subscription" appearance="outlined" spacingBottom={0}>
            <Cell
              title="Your viewing history and favourites are saved"
              subtitle="Restore access and pick up right where you left off."
              iconSize={20}
              leftSide={<DefaultIcon name="favorite" size={20} />}
            />
          </CellGroup>
        </Section>

        <Sticky side="bottom">
          <TabBarApp variant="indicatorOnly" />
        </Sticky>
      </Section>
    </>
  );
}
