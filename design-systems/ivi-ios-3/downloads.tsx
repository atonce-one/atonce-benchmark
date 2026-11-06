import { Navbar } from './components/Navbar';
import { TabBarApp } from './components/TabBarApp';
import { DownloadsList } from './components/DownloadsList';
import { Sticky } from './components/Sticky';

/**
 * ## Page: Downloads
 *
 * Offline downloads surface. The top chrome (`Navbar showStatusBar`
 * with a back button and an "Edit" extra action) is pinned via
 * `Sticky side="top"`; the bottom `TabBarApp` via `Sticky side="bottom"`. The
 * body is a flat stack of content sections: `Navbar` (page title
 * "Downloads") followed by `DownloadsList` (the downloaded titles).
 */

export function DownloadsScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showExtraButton
                    extraButtonIcon="delete"
                    extraButtonText="Edit"
                />
            </Sticky>

            <Navbar size="large" style="trugu" showTitle showBackButton={false} spacingTop={0} spacingBottom={6} title="Downloads" />

            <DownloadsList
                items={[{ posterImage: "/api/v0/base/ivi-ios/asset-content/ivi/ios/files/posters/sklif.jpg", title: "Sklifosovsky", subtitle: "2.2 GB, Russian", duration: "83 min, 16+" }, { posterImage: "/api/v0/base/ivi-ios/asset-content/ivi/ios/files/posters/ironiya-sudby.jpg", title: "The Irony of Fate", subtitle: "2.17 GB, Russian", duration: "102 min, 12+" }]}
            />

            <Sticky side="bottom">
                <TabBarApp
                    activeIndex={0}
                    showGradient
                />
            </Sticky>
        </>
    );
}
