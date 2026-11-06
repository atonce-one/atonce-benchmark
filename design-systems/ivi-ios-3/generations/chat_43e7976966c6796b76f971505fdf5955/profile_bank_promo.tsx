import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { ProfileHeader } from '@ds/components/ProfileHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { SubscriptionBadge } from '@ds/components/SubscriptionBadge';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { CandidatePartnerBankPromo } from './components/CandidatePartnerBankPromo';

type ProfileBankPromoScreenProps = {
    onNavigate?: (pageId: string) => void;
};

const BANK_LOGO = '/api/v0/assets/by-global-id/gid_asset_63eab2babb9742f1b5594badeedc63ad/content';
const AVATAR = '/api/v0/assets/by-global-id/gid_asset_83817964dd6a495ebc839e7524e13091/content';

function ProfileBankPromoScreen({ onNavigate }: ProfileBankPromoScreenProps) {
    const openPromo = () => onNavigate?.('promo_detail');
    const noop = () => undefined;

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation={false} />
            </Sticky>

            <ProfileHeader name="Andrew" balance="420 ₽ balance" avatarSrc={AVATAR} switchLabel="Switch account" />

            <CellGroup spacingTop={1} spacingBottom={0}>
                <Cell
                    title="ivi subscription"
                    leftSide={<SubscriptionBadge brand="ivi" size="okita" />}
                    promoText="Active"
                    promoVariant="shendi"
                    promoIcon={null}
                    promoLinePosition="beforeSubtitle"
                    subtitle="Renews on 6 June for 399 ₽/month"
                    actionType="empty"
                />
            </CellGroup>

            <CandidatePartnerBankPromo
                layout="banner"
                bankLogoSrc={BANK_LOGO}
                bankLogoAlt="TD Bank logo"
                title="Get 6 months of subscription free with a TD Bank debit card"
                subtitle="Pay with the card once and the months are added automatically."
                buttonLabel="Learn more"
                onClick={openPromo}
                onButtonClick={openPromo}
                spacingTop={4}
                spacingBottom={4}
            />

            <CellGroup title="Settings" spacingBottom={6}>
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

export default ProfileBankPromoScreen;
export { ProfileBankPromoScreen };
