import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { MySubscriptions } from '@ds/components/MySubscriptions';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { ListIcon } from '@ds/components/ListIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';

function MySubscriptionScreen() {
  const goToCancelFlow = () => {
    window.location.assign('./cancel_what_you_lose');
  };

  return (
    <>
      <Sticky side="top" zIndex={20} stackChildren={false}>
        <Navbar
          showStatusBar
          showBackButton
          showTitle
          title="My subscription"
          onBackClick={() => window.history.back()}
        />
      </Sticky>
      <MySubscriptions
        header="Active plan"
        spacingTop={4}
        spacingBottom={8}
        cards={[
          {
            title: 'ivi Subscription, monthly',
            description: '399 ₽ / month\nRenews on 30 November',
            status: 'active',
            statusText: 'active',
            subscriptionBadges: [{ brand: 'ivi', style: 'linus' }],
            showButton: false,
          },
        ]}
      />
      <CellGroup density="subscription" spacingTop={2} spacingBottom={8}>
        <Cell
          title="Sber ··· 4790"
          subtitle="Payment method"
          iconSize={20}
          leftSide={<PaymentIcon name="card" size={20} />}
          actionType="shevron"
          hasDivider
        />
        <Cell
          title="Payment history"
          iconSize={20}
          leftSide={<ListIcon name="invoice" size={20} />}
          actionType="shevron"
          hasDivider
        />
        <Cell
          title="Cancel subscription"
          iconSize={20}
          leftSide={<DefaultIcon name="exit" size={20} />}
          actionType="shevron"
          onAction={goToCancelFlow}
        />
      </CellGroup>
    </>
  );
}

export { MySubscriptionScreen };
export default MySubscriptionScreen;
