import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Button } from '@ds/components/Button';

const goTo = (pageId: string) => {
  window.location.href = `./${pageId}`;
};

const premieres = [
  { imageSrc: '/api/v0/assets/by-global-id/gid_asset_519541c55773480db30e05c67806cb94/content', alt: 'Premiere poster' },
  { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ee5cbfb92a7e46eaad5443ac18b8e89e/content', alt: 'Shogun poster' },
  { imageSrc: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content', alt: 'The Last of Us poster' },
  { imageSrc: '/api/v0/assets/by-global-id/gid_asset_c93a83a506fa4ea69b8efacc0bf5dffb/content', alt: 'The Bear poster' },
  { imageSrc: '/api/v0/assets/by-global-id/gid_asset_78e9dce0660342538a75767850bae2d4/content', alt: 'Premiere poster' },
];

export default function CancelWhatYouLose() {
  return <>
    <Sticky side="top" zIndex={20} stackChildren={false}>
      <Navbar
        showStatusBar
        showNavigation
        size="large"
        style="qikk"
        showBackButton
        showTitle
        title="Are you sure?"
        onBackClick={() => window.history.back()}
      />
    </Sticky>
    <Section background="Primary" sidePadding="None" spacingTop={0} spacingBottom={0} gap="None">
      <Section sidePadding="None" spacingTop={4} spacingBottom={0} gap="None">
        <CellGroup density="subscription" title="What you'll lose" spacingBottom={0}>
          <Cell
            title="Personal recommendations"
            subtitle="Picked for your taste, based on 340 titles watched"
            subtitleLines="two"
            iconSize={20}
            leftSide={<DefaultIcon name="similar" size={20} />}
            actionType="empty"
            hasDivider
          />
          <Cell
            title="Downloads"
            subtitle="8 titles saved on this device will be removed"
            iconSize={20}
            leftSide={<DefaultIcon name="download" size={20} />}
            meta="8"
            actionType="empty"
            hasDivider
          />
          <Cell
            title="No-ads viewing"
            subtitle="Ads will appear before and during titles"
            iconSize={20}
            leftSide={<AdvantageIcon name="no_ads" size={20} />}
            actionType="empty"
            hasDivider
          />
          <Cell
            title="Days left on your subscription"
            subtitle="Access ends when they run out"
            iconSize={20}
            leftSide={<DefaultIcon name="clock" size={20} />}
            meta="12 days"
            actionType="empty"
          />
        </CellGroup>
      </Section>
      <Section sidePadding="None" spacingTop={12} spacingBottom={0} gap="None">
        <PosterShelf variant="subscription" header="Coming this month" spacingTop={2} spacingBottom={0} posters={premieres} />
      </Section>
      <Section spacingTop={12} spacingBottom={8} gap="Small">
        <Button style="primary" size={48} fullWidth label="Keep subscription" onClick={() => goTo('my_subscription')} />
        <Button style="secondaryOverlay" size={48} fullWidth label="Continue cancelling" onClick={() => goTo('cancel_reason')} />
      </Section>
    </Section>
  </>;
}

export { CancelWhatYouLose };
