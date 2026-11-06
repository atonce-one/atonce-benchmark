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
export function NotificationsScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar surface="transparent" showBackButton />
            </Sticky>
            <Navbar
                size="large"
                style="trugu"
                titleSize="pageLarge"
                showTitle
                title="Уведомления"
                showBackButton={false}
                spacingBottom={2}
            />
            <EmptyState icon="pull" caption="Здесь появляются только важные сообщения" />
            <Sticky side="bottom">
                <TabBarApp activeIndex={4} animateOnScroll={false} parentBottomPadding={0} />
            </Sticky>
        </>
    );
}
