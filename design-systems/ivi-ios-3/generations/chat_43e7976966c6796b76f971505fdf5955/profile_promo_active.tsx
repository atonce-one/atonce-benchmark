import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { ProfileHeader } from '@ds/components/ProfileHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { SubscriptionBadge } from '@ds/components/SubscriptionBadge';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { TabBarApp } from '@ds/components/TabBarApp';

const AVATAR = '/api/v0/assets/by-global-id/gid_asset_83817964dd6a495ebc839e7524e13091/content';

function ProfilePromoActiveScreen() {
    const noop = () => undefined;

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation={false} />
            </Sticky>

            <ProfileHeader name="Andrew" balance="420 ₽ balance" avatarSrc={AVATAR} switchLabel="Switch account" />

            <CellGroup spacingTop={1}>
                <Cell
                    title="ivi subscription"
                    leftSide={<SubscriptionBadge brand="ivi" size="okita" />}
                    promoText="Bank promo active"
                    promoVariant="shendi"
                    promoNote="6 months free until 12 June 2026"
                    promoIcon={null}
                    promoLinePosition="beforeSubtitle"
                    subtitle="Then 399 ₽/month. Paid with Nova Bank card"
                    actionType="empty"
                />
            </CellGroup>

            <CellGroup title="Settings" spacingTop={4} spacingBottom={6}>
                <Cell title="Account" iconSize={20} leftSide={<DefaultIcon name="person" size={20} />} actionType="shevron" onAction={noop} hasDivider />
                <Cell title="Payment methods" iconSize={20} leftSide={<PaymentIcon name="card" size={20} />} actionType="shevron" onAction={noop} hasDivider />
                <Cell title="Activate promo code" iconSize={20} leftSide={<PaymentIcon name="gift" size={20} />} actionType="shevron" onAction={noop} hasDivider />
                <Cell title="Notifications" iconSize={20} leftSide={<DefaultIcon name="pull" size={20} />} actionType="shevron" onAction={noop} hasDivider />
                <Cell title="Support" iconSize={20} leftSide={<DefaultIcon name="support" size={20} />} actionType="shevron" onAction={noop} />
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp activeIndex={4} />
            </Sticky>
        </>
    );
}

export default ProfilePromoActiveScreen;
export { ProfilePromoActiveScreen };
