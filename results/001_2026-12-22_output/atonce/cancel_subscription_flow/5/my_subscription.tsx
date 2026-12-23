import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { MySubscriptions } from '@ds/components/MySubscriptions';
import { Navbar } from '@ds/components/Navbar';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: My subscription
 *
 * The active ivi plan, its billing facts, the new titles in the subscription and a quiet
 * Cancel subscription link that opens confirm_loss. Always shows the starting state of the plan.
 */
function MySubscriptionScreen() {
    const openConfirmLoss = () => {
        window.location.hash = 'confirm_loss';
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    size="small"
                    showBackButton
                    backButtonText="Back"
                    showTitle={false}
                    showExtraButton={false}
                    showCloseButton={false}
                />
            </Sticky>

            <MySubscriptions
                header="My subscription"
                cards={[
                    {
                        title: 'ivi',
                        description: 'Films, series and cartoons without ads on 5\u00A0devices',
                        status: 'active',
                        statusText: 'active · renews 14\u00A0June',
                        subscriptionBadges: [{ brand: 'ivi', style: 'brand' }],
                        textBadges: ['Films', 'Series', 'Kids'],
                        showButton: false,
                        showPosterBlock: false,
                    },
                ]}
            />

            <CellGroup appearance="plate" sidePadding="Default" title="" footer={null}>
                <Cell
                    title="Next charge"
                    subtitle={'14\u00A0June'}
                    meta={'399\u00A0₽'}
                    iconSize={20}
                    leftSide={<PaymentIcon name="payment" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title="Payment method"
                    meta={'Card\u00A0···\u00A04790'}
                    iconSize={20}
                    leftSide={<PaymentIcon name="card" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title="Billing history"
                    subtitle={'Last charge 14\u00A0May'}
                    meta={'399\u00A0₽'}
                    iconSize={20}
                    leftSide={<PaymentIcon name="history" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <PosterShelf
                header="New in your subscription"
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content',
                        alt: 'Dune: Part Two',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d6395cbc7e9c4bd79ee612d85a4b06b7/content',
                        alt: 'The Wild Robot',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
                        alt: 'Oppenheimer',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content',
                        alt: 'The Penguin',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content',
                        alt: 'Severance',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content',
                        alt: 'Poor Things',
                    },
                ]}
            />

            <Section spacingTop={0} spacingBottom={4}>
                <Button
                    label="Cancel subscription"
                    style="tertiary"
                    size={48}
                    textAlign="center"
                    iconMode="noIcon"
                    fullWidth
                    onClick={openConfirmLoss}
                />
            </Section>

            <Sticky side="bottom">
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export { MySubscriptionScreen };
