import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Avatar } from '@ds/components/Avatar';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { BlockHeader } from '@ds/components/BlockHeader';
import { AgeBadge } from '@ds/components/AgeBadge';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Kids profile ready
 *
 * Step 5 of 5. Confirms the kids profile was created and sends the child straight into watching.
 */
function KidsProfileSuccessScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton={false} showCloseButton closeButtonPosition="right" />
            </Sticky>

            <Section spacingTop={12} gap="Medium">
                <div className="flex flex-col items-center gap-4">
                    <Avatar
                        size="raffle"
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_fb0a5babbfa34a9b8570c2140692decf/content"
                        alt="Mia's avatar"
                        name="Mia"
                    />
                    <SymbolIcon name="success_fill" size={32} />
                </div>
            </Section>

            <Section spacingTop={4} gap="Small">
                <div className="flex flex-col items-center gap-2 text-center">
                    <BlockHeader
                        size="section"
                        header="Mia's profile is ready"
                        subheader="Age rating 6+ · PIN set · Daily limit 1 h 30 min"
                    />
                    <p className="text-center">Age rating 6+ · PIN set · Daily limit 1 h 30 min</p>
                    <AgeBadge age="6+" />
                </div>
            </Section>

            <Sticky side="bottom">
                <Section spacingTop={4} spacingBottom={8} gap="Small">
                    <Button style="primary" size={56} label="Start watching" fullWidth />
                    <Button style="tertiary" size={48} label="Back to profiles" fullWidth />
                </Section>
            </Sticky>
        </>
    );
}

export { KidsProfileSuccessScreen };
