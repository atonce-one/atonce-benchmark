A screen of the product, composed from this system's components: `subscriptions.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { BlockHeader } from './components/BlockHeader';
import { Section } from './components/Section';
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
 * a `Section` with the page title (`BlockHeader size="page"`) followed by `MySubscriptions` (active
 * subscription) and `MoreSubscriptions` (upsell catalogue).
 */

function SubscriptionsScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar />
            </Sticky>

            <Section spacingTop={0} spacingBottom={6} gap="None">
                <BlockHeader header="Подписки" size="page" />
            </Section>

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

export { SubscriptionsScreen };
```
