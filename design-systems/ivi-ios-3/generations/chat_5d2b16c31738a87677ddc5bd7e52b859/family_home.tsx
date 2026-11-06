import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Avatar } from '@ds/components/Avatar';
import { AvatarGroup } from '@ds/components/AvatarGroup';
import { TextBadge } from '@ds/components/TextBadge';
import { DefaultIcon } from '@ds/components/DefaultIcon';

/**
 * ## Page: Family
 *
 * The family hub: seats used, every member with Manage and Remove for the owner,
 * and one Invite a member row linking to family_invite.
 */
function FamilyHomeScreen() {
    const goInvite = () => {
        window.location.hash = 'family_invite';
    };
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton onBackClick={() => window.history.back()} />
            </Sticky>

            <Navbar size="large" style="trugu" titleSize="pageLarge" title="Family"
                showTitle showBackButton={false} spacingTop={0} spacingBottom={4} />

            <Section spacingBottom={4}>
                <Cell
                    size="medium"
                    style="transparent"
                    title="4 of 5 seats used"
                    actionType="empty"
                    trailingView={
                        <AvatarGroup
                            size={32}
                            ariaLabel="Family members"
                            items={[
                                { id: 'denis', letter: 'D', title: 'Denis' },
                                { id: 'anna', letter: 'A', title: 'Anna' },
                                { id: 'maria', letter: 'M', title: 'Maria' },
                                { id: 'kids', letter: 'K', title: 'Kids' },
                            ]}
                            emptySlots={1}
                        />
                    }
                />
            </Section>

            <CellGroup title="Members" appearance="plate" spacingBottom={6}>
                <Cell
                    size="regular"
                    style="primary"
                    title="Denis"
                    subtitle="You"
                    leftSideType="avatar"
                    leftSide={<Avatar size="esprit" letter="D" alt="Denis" />}
                    actionType="empty"
                    trailingView={<TextBadge label="Owner" size="small" />}
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Anna"
                    subtitle="Member · joined 12 May"
                    leftSideType="avatar"
                    leftSide={<Avatar size="esprit" letter="A" alt="Anna" />}
                    meta="Manage"
                    actionType="buttonDown"
                    buttonText="Remove"
                    buttonStyle="tertiary"
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Maria"
                    subtitle="Member · joined today"
                    leftSideType="avatar"
                    leftSide={<Avatar size="esprit" letter="M" alt="Maria" />}
                    meta="Manage"
                    actionType="buttonDown"
                    buttonText="Remove"
                    buttonStyle="tertiary"
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Kids"
                    subtitle="Kids profile"
                    leftSideType="avatar"
                    leftSide={<Avatar size="esprit" letter="K" alt="Kids" />}
                    meta="Manage"
                    actionType="buttonDown"
                    buttonText="Remove"
                    buttonStyle="tertiary"
                />
                <Cell
                    size="medium"
                    style="primary"
                    title="Invite a member"
                    subtitle="1 seat left"
                    leftSide={<DefaultIcon name="user_add" size={20} />}
                    iconSize={20}
                    actionType="shevron"
                    onAction={goInvite}
                />
            </CellGroup>
        </>
    );
}

export { FamilyHomeScreen };
