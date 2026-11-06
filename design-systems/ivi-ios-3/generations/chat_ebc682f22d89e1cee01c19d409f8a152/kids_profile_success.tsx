import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Avatar } from '@ds/components/Avatar';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { AgeBadge } from '@ds/components/AgeBadge';
import { Button } from '@ds/components/Button';

type KidsProfileSuccessProps = {
    onClick?: () => void;
    onClose?: () => void;
};

/**
 * ## Page: Kids profile ready
 *
 * Final step of kids profile creation: the new avatar, a success heading,
 * a summary of the profile settings, Start watching and Edit settings.
 */
function KidsProfileSuccess({ onClick, onClose }: KidsProfileSuccessProps) {
    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showNavigation
                    showBackButton={false}
                    showExtraButton
                    extraButtonIcon="close"
                    onExtraClick={onClose}
                />
            </Sticky>

            <Section spacingTop={8} spacingBottom={6} gap="Medium">
                <Avatar size="flare" letter="M" alt="Misha's fox avatar" />
                <BlockHeader
                    size="section"
                    header="Misha's profile is ready"
                    subheader="Only cartoons and shows for ages 6+ will appear here."
                />
            </Section>

            <CellGroup title="Profile settings" appearance="plate" spacingBottom={6}>
                <Cell
                    title="Age rating"
                    meta="6+"
                    leftSide={<AgeBadge age="12+" />}
                    leftSideType="icon"
                    actionType="empty"
                    hasDivider
                />
                <Cell title="Exit PIN" meta="Set" actionType="empty" hasDivider />
                <Cell title="Screen time" meta="1 h a day" actionType="empty" hasDivider />
                <Cell title="Bedtime" meta="21:00" actionType="empty" />
            </CellGroup>

            <Section spacingBottom={8} gap="Small">
                <Button style="primary" size={56} fullWidth label="Start watching" onClick={onClick} />
                <Button
                    style="tertiary"
                    size={56}
                    fullWidth
                    label="Edit settings"
                    href="kids_profile_parental_controls"
                />
            </Section>
        </>
    );
}

export { KidsProfileSuccess };
