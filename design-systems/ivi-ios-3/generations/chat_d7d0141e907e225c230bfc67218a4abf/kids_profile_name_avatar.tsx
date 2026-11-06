import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Avatar } from '@ds/components/Avatar';
import { Input } from '@ds/components/Input';
import { AppIconPicker } from '@ds/components/AppIconPicker';
import { AvatarPillar } from '@ds/components/AvatarPillar';
import { Button } from '@ds/components/Button';

const AVATAR_SRC: Record<string, string> = {
  kitty: '/api/v0/assets/by-global-id/gid_asset_fb0a5babbfa34a9b8570c2140692decf/content',
  bears: '/api/v0/assets/by-global-id/gid_asset_564bfad866234e75b04683abb9d5f7af/content',
  tractor: '/api/v0/assets/by-global-id/gid_asset_857a3c4c94494a7da7d859c290f6f059/content',
  chick: '/api/v0/assets/by-global-id/gid_asset_9101db7afba7497f80517c8b06b63d55/content',
  cats: '/api/v0/assets/by-global-id/gid_asset_d03860b16ce14227a35db4c29f4aa384/content',
  racers: '/api/v0/assets/by-global-id/gid_asset_137ebf33e9a34a40bcf90f006f1e1b13/content',
  inventor: '/api/v0/assets/by-global-id/gid_asset_4731058fbbeb40debfa435aa2dd8d7de/content',
};

/**
 * ## Page: Kids profile — name and avatar
 * Step 2 of 5: one name field and a horizontal avatar picker; the large preview follows the selection.
 */
function KidsProfileNameAvatarScreen() {
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('kitty');
  const isEmpty = name.trim().length === 0;

  return (
    <>
      <Sticky side="top">
        <Navbar showStatusBar showBackButton showTitle title="New kids profile"
          onBackClick={() => window.history.back()} />
      </Sticky>

      <Section spacingTop={6} spacingBottom={6} gap="Medium">
        <div className="flex w-full justify-center">
          <Avatar size="flare" imageSrc={AVATAR_SRC[avatar]} alt="Selected avatar"
            hasSelectOverlay={false} />
        </div>
      </Section>

      <Section spacingTop={0} spacingBottom={4}>
        <Input floatingLabel placeholder="Child's name" ariaLabel="Child's name"
          value={name} onChange={setName} />
      </Section>

      <AppIconPicker header="Choose an avatar" count={7}
        value={avatar} onChange={setAvatar} spacingTop={2} spacingBottom={6}>
        <AvatarPillar value="kitty" title="Kitty" shape="circle" imageSrc={AVATAR_SRC.kitty} />
        <AvatarPillar value="bears" title="Bears" shape="circle" imageSrc={AVATAR_SRC.bears} />
        <AvatarPillar value="tractor" title="Tractor" shape="circle" imageSrc={AVATAR_SRC.tractor} />
        <AvatarPillar value="chick" title="Chick" shape="circle" imageSrc={AVATAR_SRC.chick} />
        <AvatarPillar value="cats" title="Cats" shape="circle" imageSrc={AVATAR_SRC.cats} />
        <AvatarPillar value="racers" title="Space racer" shape="circle" imageSrc={AVATAR_SRC.racers} />
        <AvatarPillar value="inventor" title="Inventor" shape="circle" imageSrc={AVATAR_SRC.inventor} />
      </AppIconPicker>

      <Sticky side="bottom">
        <Section spacingTop={3} spacingBottom={8}>
          <Button label="Continue" style="primary" size={56} fullWidth
            disabled={isEmpty} state={isEmpty ? 'disabled' : 'idle'} />
        </Section>
      </Sticky>
    </>
  );
}

export default KidsProfileNameAvatarScreen;
export { KidsProfileNameAvatarScreen };
