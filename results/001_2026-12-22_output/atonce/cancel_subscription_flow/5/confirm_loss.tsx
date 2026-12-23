import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Navbar } from '@ds/components/Navbar';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Are you sure
 *
 * Second step of the cancellation flow: what stops working after the paid period ends,
 * the June premieres and a sample of the personal recommendations.
 */
function ConfirmLossScreen() {
    const openMySubscription = () => {
        window.location.hash = 'my_subscription';
    };

    const openReasonPicker = () => {
        window.location.hash = 'reason_picker';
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
                    onBackClick={openMySubscription}
                    showTitle={false}
                    showExtraButton={false}
                />
            </Sticky>

            <Section spacingTop={2} spacingBottom={5} gap="None">
                <BlockHeader
                    header="Are you sure you want to leave?"
                    size="page"
                    composition="subheader"
                    subheader={'Here is what stops working after 14\u00A0June.'}
                    arrowMode="none"
                />
            </Section>

            <CellGroup appearance="plate" sidePadding="Default">
                <Cell
                    title="Paid days left"
                    subtitle={'Access until 14\u00A0June'}
                    meta={'9\u00A0days'}
                    iconSize={20}
                    leftSide={<DefaultIcon name="clock" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title="Personal recommendations"
                    subtitle={'No new picks based on the 48\u00A0titles you watched'}
                    subtitleLines="two"
                    iconSize={20}
                    leftSide={<DefaultIcon name="similar" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title="Downloads"
                    subtitle={'They stop playing after 14\u00A0June'}
                    meta={'12\u00A0titles'}
                    iconSize={20}
                    leftSide={<DefaultIcon name="download" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <PosterShelf
                header="Premieres in June"
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_f98957f789cf4e90bc83c2e53f6bc00c/content',
                        alt: 'Swapped',
                        textBadgeText: '16\u00A0June',
                        textBadgeVariant: 'info',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                        alt: 'Project Hail Mary',
                        textBadgeText: '18\u00A0June',
                        textBadgeVariant: 'info',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
                        alt: 'The Super Mario Galaxy Movie',
                        textBadgeText: '20\u00A0June',
                        textBadgeVariant: 'info',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_07f69baa87614d038c648594c04c3431/content',
                        alt: 'Remarkably Bright Creatures',
                        textBadgeText: '23\u00A0June',
                        textBadgeVariant: 'info',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_3447abff801042e9906aa2a9fada643a/content',
                        alt: 'The Punisher: One Last Kill',
                        textBadgeText: '26\u00A0June',
                        textBadgeVariant: 'info',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_60c7f53360c34e4b9a75f46dde3bffa2/content',
                        alt: 'Counterattack',
                        textBadgeText: '30\u00A0June',
                        textBadgeVariant: 'info',
                    },
                ]}
            />

            <PosterShelf
                header="Picked for you"
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b3eea434635a427d8e3de922424016ae/content',
                        alt: 'Inception',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content',
                        alt: 'The Dark Knight',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_055faf979378422d9239aa0f9d4ce343/content',
                        alt: 'Se7en',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bf67a249c2244930b454266537f49253/content',
                        alt: 'Parasite',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c310f7f9fa364a27add3cc02e39fd6d2/content',
                        alt: 'Whiplash',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4665efa29f68472999d36829c81e606b/content',
                        alt: 'Forrest Gump',
                    },
                ]}
            />

            <Sticky side="bottom">
                <Section background="Primary" spacingTop={3} spacingBottom={2} gap="Small">
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Keep subscription"
                        onClick={openMySubscription}
                    />
                    <Button
                        style="secondaryOverlay"
                        size={48}
                        fullWidth
                        label="Continue cancelling"
                        onClick={openReasonPicker}
                    />
                </Section>
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export { ConfirmLossScreen };
