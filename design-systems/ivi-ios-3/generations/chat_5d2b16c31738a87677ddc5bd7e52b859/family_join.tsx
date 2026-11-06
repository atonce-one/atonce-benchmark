import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SharingIcon } from '@ds/components/SharingIcon';
import { AvatarPillar } from '@ds/components/AvatarPillar';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Join family
 *
 * The invited member accepts the Family plan invite and picks an existing profile
 * or a new one. One illustration, one sentence, one profile row, one primary button.
 */
function FamilyJoinScreen() {
    const [profile, setProfile] = useState('maria');

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showNavigation
                    showBackButton={false}
                    showExtraButton
                    extraButtonIcon="close"
                    onExtraClick={() => window.history.back()}
                />
            </Sticky>

            <Section spacingTop={8} spacingBottom={8} gap="Medium">
                <div className="flex flex-col items-center gap-4 text-center">
                    <SharingIcon name="join" size={72} />
                    <h1 className="font-sans font-bold text-title-s text-text-base-primary">
                        Denis invited you to the Family plan
                    </h1>
                </div>
            </Section>

            <Section spacingTop={0} spacingBottom={8}>
                <div className="flex justify-center gap-4" role="radiogroup" aria-label="Choose a profile">
                    <AvatarPillar
                        value="maria"
                        title="Maria"
                        letter="M"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={profile === 'maria'}
                        onClick={() => setProfile('maria')}
                    />
                    <AvatarPillar
                        value="kids"
                        title="Kids"
                        letter="K"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={profile === 'kids'}
                        onClick={() => setProfile('kids')}
                    />
                    <AvatarPillar
                        value="new"
                        title="New profile"
                        letter="+"
                        size={72}
                        shape="circle"
                        selectionMode="single"
                        selected={profile === 'new'}
                        onClick={() => setProfile('new')}
                    />
                </div>
            </Section>

            <Section spacingTop={0} spacingBottom={6} gap="Small">
                <Button label="Accept and join" style="primary" size={56} fullWidth />
                <Button label="Decline" style="tertiary" size={48} fullWidth />
            </Section>
        </>
    );
}

export default FamilyJoinScreen;
export { FamilyJoinScreen };
