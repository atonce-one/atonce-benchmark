import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Widget } from '@ds/components/Widget';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Promo success
 *
 * Screen 4 of 5 in the 1 ₽ promo flow. The subscription is active: hero, headline,
 * one renewal fact plate, one pinned Start watching button. No back — the flow is complete.
 */
function PromoSuccessScreen() {
    const goTo = (route: string) => {
        if (typeof window !== 'undefined') {
            window.location.href = route;
        }
    };

    return (
        <>
            <Sticky side="top" stackChildren={false}>
                <StatusBar surface="transparent" />
            </Sticky>

            <SubscriptionHero layout="titleOnly" brand="ivi" title="ivi Subscription" showNavigation={false} />

            <Section gap="Tight" spacingTop={2} spacingBottom={2}>
                <BlockHeader
                    header="Subscription is active"
                    subheader="Active until 14 July"
                    size="section"
                    composition="chep"
                    arrowMode="none"
                />
            </Section>

            <Widget
                title="Renews on 14 July"
                subtitle="Then 399 ₽ per month. We will remind you 3 days before, on 11 July."
                buttonLabel="Manage subscription"
                buttonVariant="Secondary"
                onAction={() => goTo('/subscriptions')}
            />

            <Sticky side="bottom">
                <Section spacingTop={4} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Start watching"
                        onClick={() => goTo('./promo_home')}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { PromoSuccessScreen };
