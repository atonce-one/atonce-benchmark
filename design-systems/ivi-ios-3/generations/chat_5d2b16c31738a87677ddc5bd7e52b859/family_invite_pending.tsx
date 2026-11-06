import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { AvatarGroup } from '@ds/components/AvatarGroup';
import { SharingIcon } from '@ds/components/SharingIcon';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Family plan · Invite pending
 *
 * Screen 3 of 5. The invite was sent and waits for a reply: the seats row shows
 * one reserved seat, the pending row can be revoked, and the invite can be sent again.
 */
function FamilyInvitePendingScreen() {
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

            <CellGroup title="Invites" spacingTop={4} spacingBottom={6} gap="Joined" sidePadding="Default">
                <Cell
                    size="regular"
                    style="primary"
                    title="Seats"
                    subtitle="2 of 5 used · 1 reserved"
                    actionType="empty"
                    trailingView={
                        <AvatarGroup
                            size={32}
                            surface="plate"
                            maxVisible={5}
                            items={[
                                { id: 'you', letter: 'Y', title: 'You' },
                                { id: 'alex', letter: 'A', title: 'Alex' },
                                { id: 'maria', letter: 'M', title: 'maria@example.com · reserved' },
                            ]}
                            emptySlots={2}
                            ariaLabel="2 of 5 seats used, 1 reserved"
                        />
                    }
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="maria@example.com"
                    subtitle="Sent today at 14:20 · Expires in 7 days"
                    leftSideType="icon"
                    iconSize={32}
                    leftSide={<SharingIcon name="invitation" size={32} />}
                    promoText="Pending"
                    promoLinePosition="above"
                    promoIcon={null}
                    actionType="buttonRight"
                    buttonText="Revoke"
                    buttonStyle="secondaryOverlay"
                    onAction={() => undefined}
                />
            </CellGroup>

            <Section spacingBottom={6}>
                <Button label="Resend invite" style="primary" size={48} fullWidth onClick={() => undefined} />
            </Section>
        </>
    );
}

export { FamilyInvitePendingScreen };
