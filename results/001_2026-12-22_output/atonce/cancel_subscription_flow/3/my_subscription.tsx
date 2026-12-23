import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { MySubscriptions } from '@ds/components/MySubscriptions';
import { Navbar } from '@ds/components/Navbar';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateCaptionedPosterShelf } from './components/CandidateCaptionedPosterShelf';

/**
 * ## Page: My subscription
 *
 * The active ivi subscription: its status, payment facts, the way to cancel it, what it includes
 * and the titles recently added to it. The cancel row opens are_you_sure.
 */
function MySubscriptionScreen() {
    const openCancelFlow = () => {
        window.location.hash = 'are_you_sure';
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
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
                        description: 'Films, series and cartoons without ads on up to 5\u00A0devices.',
                        status: 'active',
                        statusText: 'renews 18\u00A0October',
                        subscriptionBadges: [{ brand: 'ivi', style: 'brand' }],
                        textBadges: ['Films', 'Series', 'Kids'],
                        showButton: false,
                        showPosterBlock: false,
                    },
                ]}
            />

            <CellGroup title="Manage subscription" sidePadding="Default">
                <Cell
                    title="Next payment"
                    subtitle={'18\u00A0October'}
                    meta={'399\u00A0₽'}
                    iconSize={20}
                    leftSide={<DefaultIcon name="clock" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title="Payment method"
                    meta={'Visa\u00A0···\u00A04790'}
                    iconSize={20}
                    leftSide={<PaymentIcon name="card" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title="Cancel subscription"
                    iconSize={20}
                    leftSide={<DefaultIcon name="exit" size={20} />}
                    actionType="shevron"
                    onAction={openCancelFlow}
                />
            </CellGroup>

            <CellGroup title="What's included" sidePadding="Default">
                <Cell
                    title="No ads"
                    subtitle="Before or during films and series"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="no_ads" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title="Films, series and cartoons"
                    subtitle="New titles every month"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="movies" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title="Up to 4K quality"
                    subtitle="On supported titles"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="quality" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title="Kids profiles"
                    subtitle="With titles suited to their age"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="kids_avatar" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <CandidateCaptionedPosterShelf
                header="New in your subscription"
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bf67a249c2244930b454266537f49253/content',
                        title: 'Parasite',
                        caption: 'Thriller',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content',
                        title: 'The Dark Knight',
                        caption: 'Action',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_41a48446df7f43e2a68b00d75d570a72/content',
                        title: 'Oldboy',
                        caption: 'Thriller',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_1cd79d36b0754423abdecd03bba2ad58/content',
                        title: 'Goodfellas',
                        caption: 'Crime',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content',
                        title: 'The Green Mile',
                        caption: 'Drama',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bb35d04608cb4c37a4420a510e952615/content',
                        title: 'City of God',
                        caption: 'Crime',
                    },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export { MySubscriptionScreen };
