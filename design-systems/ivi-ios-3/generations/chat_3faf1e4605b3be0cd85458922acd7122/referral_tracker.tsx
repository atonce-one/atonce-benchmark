import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Widget } from '@ds/components/Widget';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { TextBadge } from '@ds/components/TextBadge';

/**
 * ## Page: Referral tracker
 *
 * Screen 5 of the referral flow: total days earned and a short list of invited friends
 * with their status. The empty space below the list is intentional.
 */
function ReferralTrackerScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="My invitations"
                    onBackClick={() => window.history.back()}
                />
            </Sticky>

            <Widget
                buttonLabel="Invite more"
                buttonVariant="Primary"
                onAction={() => {
                    window.location.href = './referral_invite';
                }}
            >
                <div className="flex flex-col gap-1">
                    <span className="font-sans text-title-s font-bold text-text-base-primary">28 days earned</span>
                    <span className="font-sans text-callout font-regular text-text-base-secondary">2 of 4 friends subscribed</span>
                </div>
            </Widget>

            <CellGroup title="Friends" spacingTop={6}>
                <Cell
                    size="regular"
                    style="primary"
                    title="Maria Ivanova"
                    leftSideType="avatar"
                    leftSide={<Avatar letter="M" alt="Maria Ivanova" />}
                    meta="+14 days"
                    actionType="empty"
                    trailingView={<TextBadge label="Subscribed" size="small" variant="beirut" />}
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Dmitry K."
                    leftSideType="avatar"
                    leftSide={<Avatar letter="D" alt="Dmitry K." />}
                    meta="+14 days"
                    actionType="empty"
                    trailingView={<TextBadge label="Subscribed" size="small" variant="beirut" />}
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Olga S."
                    leftSideType="avatar"
                    leftSide={<Avatar letter="O" alt="Olga S." />}
                    actionType="empty"
                    trailingView={<TextBadge label="Signed up" size="small" variant="alexandria" />}
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Alex Petrov"
                    leftSideType="avatar"
                    leftSide={<Avatar letter="A" alt="Alex Petrov" />}
                    actionType="empty"
                    trailingView={<TextBadge label="Invited" size="small" variant="sofia" />}
                />
            </CellGroup>
        </>
    );
}

export { ReferralTrackerScreen };
export default ReferralTrackerScreen;
