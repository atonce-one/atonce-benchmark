import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Avatar } from '@ds/components/Avatar';
import { SimilarContent } from '@ds/components/SimilarContent';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Lists — Best of 2026
 *
 * A user's ranked list: author header, ranked three-column poster grid, other lists.
 */
function ListsScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Best of 2026"
                    showExtraButton
                    extraButtonText="New list"
                />
            </Sticky>

            <CellGroup appearance="transparent" spacingTop={4} spacingBottom={2}>
                <Cell
                    title="Mira Kovalenko"
                    subtitle="Films that stayed long after the credits."
                    subtitleLines="two"
                    meta="12 films · 1,284 likes"
                    leftSide={<Avatar imageSrc="/api/v0/assets/by-global-id/gid_asset_83817964dd6a495ebc839e7524e13091/content" alt="Mira Kovalenko" />}
                    leftSideType="avatar"
                    style="transparent"
                />
            </CellGroup>

            <SimilarContent
                header="The ranking"
                posters={[
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content', textBadgeText: '#1', textBadgeVariant: 'madrid' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content', textBadgeText: '#2', textBadgeVariant: 'beirut' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content', textBadgeText: '#3', textBadgeVariant: 'beirut' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content', textBadgeText: '#4', textBadgeVariant: 'beirut' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content', textBadgeText: '#5', textBadgeVariant: 'beirut' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content', textBadgeText: '#6', textBadgeVariant: 'beirut' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_a69130016f3440afba6bff7797ea8f37/content', textBadgeText: '#7', textBadgeVariant: 'beirut' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content', textBadgeText: '#8', textBadgeVariant: 'beirut' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content', textBadgeText: '#9', textBadgeVariant: 'beirut' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content', textBadgeText: '#10', textBadgeVariant: 'beirut' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content', textBadgeText: '#11', textBadgeVariant: 'beirut' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_af82ae4a5abd47f4a81d010182a6d66b/content', textBadgeText: '#12', textBadgeVariant: 'beirut' },
                ]}
            />

            <CellGroup title="Your other lists" appearance="plate" spacingTop={4} spacingBottom={8}>
                <Cell title="Slow cinema for rainy nights" subtitle="24 films" actionType="shevron" hasDivider />
                <Cell title="Directors' debuts" subtitle="17 films" actionType="shevron" hasDivider />
                <Cell title="Rewatch every winter" subtitle="9 films" actionType="shevron" hasDivider />
                <Cell title="Best of 2025" subtitle="15 films" actionType="shevron" />
            </CellGroup>

            <Sticky side="bottom">
                <TabBarApp activeIndex={3} showGradient />
            </Sticky>
        </>
    );
}

export { ListsScreen };
