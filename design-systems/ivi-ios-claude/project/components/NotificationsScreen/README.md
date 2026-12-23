A screen of the product, composed from this system's components: `notifications.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { BlockHeader } from './components/BlockHeader';
import { Section } from './components/Section';
import { EmptyState } from './components/EmptyState';
import { Navbar } from './components/Navbar';
import { Sticky } from './components/Sticky';
import { TabBarApp } from './components/TabBarApp';

/**
 * ## Page: Notifications
 *
 * Empty inbox. One icon, one sentence, the tab bar. No invented messages.
 * Figma CvICJ6QjAEFyHmhbLlVdzo, node 1:3560.
 */
function NotificationsScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar surface="transparent" showBackButton />
            </Sticky>
            <Section spacingTop={0} spacingBottom={2} gap="None">
                <BlockHeader header="Уведомления" size="pageLarge" />
            </Section>
            <EmptyState icon="pull" caption="Здесь появляются только важные сообщения" />
            <Sticky side="bottom">
                <TabBarApp activeIndex={4} animateOnScroll={false} parentBottomPadding={0} />
            </Sticky>
        </>
    );
}

export { NotificationsScreen };
```
