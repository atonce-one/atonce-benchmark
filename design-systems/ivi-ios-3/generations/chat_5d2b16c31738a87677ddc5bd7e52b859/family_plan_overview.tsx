import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { AvatarGroup } from '@ds/components/AvatarGroup';
import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { SharingIcon } from '@ds/components/SharingIcon';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Family plan overview
 *
 * Screen 1 of the family subscription flow: the plan, seats used and free,
 * what the plan includes and one action to invite a member.
 */
function FamilyPlanOverviewScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Family plan"
                    onBackClick={() => window.history.back()}
                />
            </Sticky>

            <SubscriptionHero
                layout="single"
                title="Family plan"
                brand="ivi"
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_ddcb3f43081e4ebc981920034496b7ab/content',
                        alt: '',
                    },
                ]}
                glowImageSrc="/api/v0/assets/by-global-id/gid_asset_042c39fdec35403c91945962a0ac4808/content"
            />

            <CellGroup density="subscription" spacingTop={5} spacingBottom={0}>
                <Cell
                    title={'2\u00a0of 5\u00a0seats used · 3\u00a0free'}
                    subtitle="You and Anna"
                    iconSize={20}
                    leftSide={<SharingIcon name="subscription_member" size={20} />}
                    trailingView={
                        <AvatarGroup
                            items={[
                                { id: 'owner', letter: 'Y', title: 'Owner (you)' },
                                { id: 'anna', letter: 'A', title: 'Anna' },
                            ]}
                            emptySlots={3}
                            maxVisible={5}
                            size={32}
                            surface="plate"
                            ariaLabel={'2\u00a0members, 3\u00a0free seats'}
                        />
                    }
                    actionType="empty"
                />
            </CellGroup>

            <CellGroup density="subscription" title="What's included" spacingTop={8} spacingBottom={0}>
                <Cell title="No ads" iconSize={20} leftSide={<AdvantageIcon name="no_ads" size={20} />} actionType="empty" hasDivider />
                <Cell title="Exclusives and originals" iconSize={20} leftSide={<AdvantageIcon name="exclusive" size={20} />} actionType="empty" hasDivider />
                <Cell title="4K and HDR quality" iconSize={20} leftSide={<AdvantageIcon name="quality" size={20} />} actionType="empty" hasDivider />
                <Cell title="Kids profiles" iconSize={20} leftSide={<AdvantageIcon name="kids_avatar" size={20} />} actionType="empty" />
            </CellGroup>

            <Section spacingTop={8} spacingBottom={8}>
                <Button style="primary" size={48} fullWidth label="Invite a member" />
            </Section>
        </>
    );
}

export { FamilyPlanOverviewScreen };
