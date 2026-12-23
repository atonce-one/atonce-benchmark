import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { MySubscriptions } from '@ds/components/MySubscriptions';
import { Navbar } from '@ds/components/Navbar';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: My subscription
 *
 * The active ivi plan, what it includes, how it is billed, and a plain link that starts cancelling.
 * The back button stands for the account area, which is outside this flow, so it has no destination.
 */
function MySubscriptionScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    size="small"
                    showBackButton
                    backButtonText="Back"
                />
            </Sticky>

            <MySubscriptions
                header="My subscription"
                cards={[
                    {
                        title: 'ivi',
                        description:
                            'Films, series and cartoons without ads on 5\u00A0devices. 399\u00A0₽ per month.',
                        status: 'active',
                        statusText: 'renews 18\u00A0October',
                        subscriptionBadges: [{ brand: 'ivi', style: 'brand' }],
                        textBadges: ['Films', 'Series', 'Kids'],
                        showButton: false,
                        showPosterBlock: false,
                    },
                ]}
            />

            <CellGroup title="What's included" sidePadding="Default">
                <Cell
                    size="regular"
                    style="primary"
                    title="No ads"
                    subtitle="Before or during viewing"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="no_ads" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Films, series and cartoons"
                    subtitle="With downloads for watching offline"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="movies" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Up to 4K quality"
                    subtitle="On supported devices"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="quality" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Kids profile"
                    subtitle="Only age-appropriate titles"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="kids_avatar" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <CellGroup title="Billing" sidePadding="Default">
                <Cell
                    size="regular"
                    style="primary"
                    title="Next charge"
                    subtitle={'18\u00A0October'}
                    meta={'399\u00A0₽'}
                    iconSize={20}
                    leftSide={<PaymentIcon name="payment" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Mir card"
                    subtitle="Payment method"
                    meta={'···\u00A04790'}
                    iconSize={20}
                    leftSide={<PaymentIcon name="card" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Latest payment"
                    subtitle={'18\u00A0September'}
                    meta={'399\u00A0₽'}
                    iconSize={20}
                    leftSide={<PaymentIcon name="history" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <Section spacingTop={0} spacingBottom={12} gap="None">
                <Button
                    label="Cancel subscription"
                    style="tertiary"
                    size={48}
                    textAlign="center"
                    fullWidth
                    onClick={() => {
                        window.location.hash = 'what_you_lose';
                    }}
                />
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={3} />
            </Sticky>
        </>
    );
}

export { MySubscriptionScreen };
