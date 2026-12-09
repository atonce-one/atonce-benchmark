import { BlockHeader } from './components/BlockHeader';
import { Section } from './components/Section';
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
 * body is a flat stack of content sections: a `Section` with the page title
 * (`BlockHeader size="page"`) followed by `DownloadsList` (the downloaded titles).
 */

function DownloadsScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showExtraButton
                    extraButtonIcon="delete"
                    extraButtonText="Изменить"
                />
            </Sticky>

            <Section spacingTop={0} spacingBottom={6} gap="None">
                <BlockHeader header="Загрузки" size="page" />
            </Section>

            <DownloadsList
                items={[{ posterImage: "/asset-manager/ivi/ios/files/posters/sklif.jpg", title: "Склифосовский", subtitle: "2,2 ГБ, русский", duration: "83 мин, 16+" }, { posterImage: "/asset-manager/ivi/ios/files/posters/ironiya-sudby.jpg", title: "Ирония судьбы", subtitle: "2,17 ГБ, русский", duration: "102 мин, 12+" }]}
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

export { DownloadsScreen };
