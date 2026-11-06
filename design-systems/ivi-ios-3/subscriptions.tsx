import { Navbar } from './components/Navbar';
import { TabBarApp } from './components/TabBarApp';
import { MySubscriptions } from './components/MySubscriptions';
import { MoreSubscriptions } from './components/MoreSubscriptions';
import { Sticky } from './components/Sticky';

/**
 * ## Page: Subscriptions
 *
 * User subscriptions surface. The top chrome (`Navbar showStatusBar`) is pinned via `Sticky side="top"`; the bottom `TabBarApp` via
 * `Sticky side="bottom"`. The body is a flat stack of content sections:
 * `Navbar` (page title) followed by `MySubscriptions` (active
 * subscription) and `MoreSubscriptions` (upsell catalogue).
 */

export function SubscriptionsScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar />
            </Sticky>

            <Navbar size="large" style="trugu" showTitle showBackButton={false} title="Subscriptions" spacingTop={0} spacingBottom={6} />

            <MySubscriptions />

            <MoreSubscriptions />

            <Sticky side="bottom">
                <TabBarApp
                    activeIndex={0}
                    showGradient
                />
            </Sticky>
        </>
    );
}
