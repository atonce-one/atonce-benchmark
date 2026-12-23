import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { PosterShelf } from '@ds/components/PosterShelf';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { ListIcon } from '@ds/components/ListIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: My subscription
 *
 * The active Ivi subscription: status and price, what it includes, what is new in it, and how it is
 * paid for. The last row opens the cancellation flow (retention_loss).
 */
function MySubscriptionScreen() {
    const openCancellation = () => {
        window.location.hash = 'retention_loss';
    };

    return (
        <>
            <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
                <Navbar
                    showStatusBar
                    surface="transparent"
                    showBackButton
                    backButtonStyle="default"
                    backButtonText="Back"
                    showTitle={false}
                    showExtraButton={false}
                    showCloseButton={false}
                />
            </Sticky>

            <SubscriptionHero
                title="Ivi subscription"
                layout="fan"
                artworkMode="figmaFan"
                showLogo={false}
                showNavigation={false}
                glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
                posters={[
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_830dd87abaee42c3909d17112ee460c5/content', alt: '' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_14691c8f0b7a4edb99e52b561e0bf7aa/content', alt: '' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content', alt: '' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content', alt: '' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_727d86ec609f48a8ba59153dd48f9bd0/content', alt: '' },
                ]}
            />

            <CellGroup appearance="plate" spacingTop={5} spacingBottom={8}>
                <Cell
                    size="regular"
                    title="Status"
                    promoText="Active"
                    promoNote={'since 18\u00a0May 2023'}
                    promoVariant="successText"
                    promoIcon={null}
                    promoLinePosition="beforeSubtitle"
                    actionType="empty"
                    hasDivider
                />
                <Cell size="regular" title="Next charge" meta={'18\u00a0November'} actionType="empty" hasDivider />
                <Cell size="regular" title="Price" meta={'399\u00a0₽ per month'} actionType="empty" />
            </CellGroup>

            <CellGroup title="What’s included" appearance="plate" spacingBottom={8}>
                <Cell
                    size="regular"
                    title="Thousands of films and series"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="movies" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    title="Ivi exclusives"
                    subtitle="Only available on Ivi"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="exclusive" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    title="No ads"
                    subtitle="Before or during viewing"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="no_ads" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    title="Full HD and 4K"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="quality" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <PosterShelf
                variant="default"
                header="New in your subscription"
                showSeeAll={false}
                spacingBottom={8}
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content',
                        alt: 'Severance',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c93a83a506fa4ea69b8efacc0bf5dffb/content',
                        alt: 'The Bear',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content',
                        alt: 'Dune: Part Two',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d6395cbc7e9c4bd79ee612d85a4b06b7/content',
                        alt: 'The Wild Robot',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content',
                        alt: 'Everything Everywhere All at Once',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
                        alt: 'Oppenheimer',
                    },
                ]}
            />

            <CellGroup appearance="plate" spacingBottom={6}>
                <Cell
                    size="regular"
                    title={'Sber ···\u00a04790'}
                    subtitle="Payment method"
                    iconSize={20}
                    leftSide={<PaymentIcon name="card" size={20} />}
                    actionType="shevron"
                    hasDivider
                />
                <Cell
                    size="regular"
                    title="Billing history"
                    iconSize={20}
                    leftSide={<ListIcon name="invoice" size={20} />}
                    actionType="shevron"
                    hasDivider
                />
                <Cell
                    size="regular"
                    title="Cancel subscription"
                    iconSize={20}
                    leftSide={<DefaultIcon name="exit" size={20} />}
                    actionType="shevron"
                    onAction={openCancellation}
                />
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export { MySubscriptionScreen };
