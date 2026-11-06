import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';
import { ProfileAvatarGrid } from './components/CandidateProfileAvatarGrid';

/**
 * ## Page: Who is watching
 *
 * Entry screen of the profile switcher flow. A large-title Navbar with the status bar is pinned
 * to the top; the body is a flat grid of account profiles (Денис, Марина, Тимур) plus an
 * «Добавить профиль» tile, and a secondary action to manage the currently selected profile.
 */
function ProfilePickerScreen() {
    const [selectedProfileId, setSelectedProfileId] = useState('denis');

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    size="large"
                    style="trugu"
                    showTitle
                    title="Кто смотрит?"
                    showBackButton={false}
                />
            </Sticky>

            <ProfileAvatarGrid
                selectedProfileId={selectedProfileId}
                onSelectProfile={(id) => setSelectedProfileId(id)}
                onAddProfile={() => {
                    window.location.hash = 'avatar_editor';
                }}
            />

            <Section gap="Tight" spacingTop={0} spacingBottom={4}>
                <Button
                    style="secondaryOverlay"
                    size={48}
                    fullWidth
                    label="Редактировать профили"
                    onClick={() => {
                        window.location.hash = 'profile_settings';
                    }}
                />
            </Section>
        </>
    );
}

export default ProfilePickerScreen;
export { ProfilePickerScreen };
