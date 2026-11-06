import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { Button } from '@ds/components/Button';
import { CandidateProfileAvatarGrid } from './components/CandidateProfileAvatarGrid';

const PROFILES = [
  { id: 'denis', title: 'Denis', letter: 'D' },
  { id: 'anna', title: 'Anna', letter: 'A' },
  { id: 'misha', title: 'Misha', letter: 'M', badge: 'kids' as const },
];

export default function KidsProfilePicker() {
  const [pressedId, setPressedId] = useState<string | undefined>(undefined);

  const goToNameAvatar = () => {
    setPressedId('add');
    window.location.href = './kids_profile_name_avatar';
  };

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton={false} />
    </Sticky>

    <Navbar size="large" style="trugu" titleSize="pageLarge" title="Who's watching?"
      showTitle showBackButton={false} spacingTop={0} spacingBottom={6} />

    <CandidateProfileAvatarGrid
      header=""
      mode="navigate"
      items={PROFILES}
      pressedId={pressedId}
      onSelect={setPressedId}
      showAdd={true}
      addLabel="Add kids profile"
      onAdd={goToNameAvatar}
      size={96}
      spacingTop={2}
      spacingBottom={8}
    />

    <Section spacingTop={0} spacingBottom={6}>
      <Button label="Manage profiles" style="tertiary" fullWidth />
    </Section>
  </>;
}

export { KidsProfilePicker };
