import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionCard } from '@ds/components/SubscriptionCard';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: My subscription
 *
 * Entry screen of the subscription management flow: the current plan, billing rows
 * and the change, pause and cancel entry points.
 */
function MySubscriptionScreen() {
  return (
    <>
      <Sticky side="top">
        <Navbar showStatusBar showBackButton onBackClick={() => window.history.back()} />
      </Sticky>

      <Navbar size="large" style="trugu" titleSize="pageLarge" title="My subscription"
        showTitle showBackButton={false} spacingTop={0} spacingBottom={6} />

      <Section spacingTop={0} spacingBottom={6} gap="None">
        <SubscriptionCard
          title="Ivi"
          status="active"
          statusText="Active"
          description={'399\u00a0₽ a month. Next charge 30\u00a0November'}
          showButton={false}
          showSecondButton={false}
        />
      </Section>

      <Section sidePadding="None" spacingTop={0} spacingBottom={6} gap="None">
        <CellGroup density="subscription" title="Billing" spacingTop={0} spacingBottom={0}>
          <Cell title={'Sber ··· 4790'} subtitle="Payment method" iconSize={20}
            leftSide={<PaymentIcon name="card" size={20} />} actionType="shevron" hasDivider />
          <Cell title={'30\u00a0November'} subtitle="Next charge" meta={'399\u00a0₽'} iconSize={20}
            leftSide={<PaymentIcon name="history" size={20} />} actionType="empty" />
        </CellGroup>
      </Section>

      <Section sidePadding="None" spacingTop={0} spacingBottom={6} gap="None">
        <CellGroup density="subscription" title="Manage" spacingTop={0} spacingBottom={0}>
          <Cell title="Change plan" iconSize={20}
            leftSide={<DefaultIcon name="refresh" size={20} />} actionType="shevron" hasDivider />
          <Cell title="Pause subscription" iconSize={20}
            leftSide={<DefaultIcon name="clock" size={20} />} actionType="shevron" hasDivider />
          <Cell title="Cancel subscription" iconSize={20}
            leftSide={<DefaultIcon name="exit" size={20} />} actionType="shevron" />
        </CellGroup>
      </Section>

      <Sticky side="bottom">
        <TabBarApp variant="indicatorOnly" />
      </Sticky>
    </>
  );
}

export { MySubscriptionScreen };
