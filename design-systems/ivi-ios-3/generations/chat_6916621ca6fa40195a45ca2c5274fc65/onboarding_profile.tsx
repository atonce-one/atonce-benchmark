import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SlidePoints } from '@ds/components/SlidePoints';
import { AvatarPillar } from '@ds/components/AvatarPillar';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Onboarding · Profile
 *
 * Step 3 of 4: pick an avatar from a horizontal rail, enter a name, continue.
 * One field, one button, empty space below.
 */
export default function OnboardingProfileScreen() {
  const [avatar, setAvatar] = useState('matroskin');
  const [name, setName] = useState('');
  const isEmpty = name.trim().length === 0;

  return (
    <>
      <Sticky side="top">
        <Navbar showStatusBar showBackButton onBackClick={() => window.history.back()} />
      </Sticky>

      <Section spacingTop={4} spacingBottom={6} gap="Medium">
        <SlidePoints count={4} activeIndex={2} label="Шаг 3 из 4" />
        <h1 className="font-sans font-bold text-title-m text-text-base-primary">Как вас зовут?</h1>
      </Section>

      <Section spacingTop={0} spacingBottom={6} gap="Wide">
        <div className="flex gap-4 overflow-x-auto" role="radiogroup" aria-label="Аватар профиля">
          <AvatarPillar value="matroskin" title="Матроскин" size={72} shape="circle" selectionMode="single"
            selected={avatar === 'matroskin'} onClick={() => setAvatar('matroskin')}
            imageSrc="/api/v0/assets/by-global-id/gid_asset_314bb3c8eaa2400fa5857fbffe4b8878/content" />
          <AvatarPillar value="sharik" title="Шарик" size={72} shape="circle" selectionMode="single"
            selected={avatar === 'sharik'} onClick={() => setAvatar('sharik')}
            imageSrc="/api/v0/assets/by-global-id/gid_asset_793fa86c275b430795ecda53e5c3d7fd/content" />
          <AvatarPillar value="kote" title="Котэ" size={72} shape="circle" selectionMode="single"
            selected={avatar === 'kote'} onClick={() => setAvatar('kote')}
            imageSrc="/api/v0/assets/by-global-id/gid_asset_a3129db50b33436bb3702a73fddc4f8d/content" />
          <AvatarPillar value="a" title="Буква А" letter="А" size={72} shape="circle" selectionMode="single"
            selected={avatar === 'a'} onClick={() => setAvatar('a')} />
          <AvatarPillar value="m" title="Буква М" letter="М" size={72} shape="circle" selectionMode="single"
            selected={avatar === 'm'} onClick={() => setAvatar('m')} />
          <AvatarPillar value="k" title="Буква К" letter="К" size={72} shape="circle" selectionMode="single"
            selected={avatar === 'k'} onClick={() => setAvatar('k')} />
        </div>

        <Input floatingLabel placeholder="Имя" value={name} onChange={setName} ariaLabel="Имя" />

        <Button label="Продолжить" style="primary" size={56} fullWidth
          disabled={isEmpty} state={isEmpty ? 'disabled' : 'idle'} />
      </Section>
    </>
  );
}

export { OnboardingProfileScreen };
