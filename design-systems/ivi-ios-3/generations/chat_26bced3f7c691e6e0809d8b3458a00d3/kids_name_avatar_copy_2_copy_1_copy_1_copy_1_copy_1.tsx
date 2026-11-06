import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Input } from '@ds/components/Input';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';
import { CandidateAvatarGrid } from './components/CandidateAvatarGrid';

const AVATARS = [
  { value: 'kitten', title: 'Kitten', imageSrc: '/api/v0/assets/by-global-id/gid_asset_490071a1a95b45d997dff7be94864fdb/content' },
  { value: 'cow', title: 'Cow', imageSrc: '/api/v0/assets/by-global-id/gid_asset_be9c285723a34ed2929a730f0db13d9c/content' },
  { value: 'lion', title: 'Lion cub', imageSrc: '/api/v0/assets/by-global-id/gid_asset_25b54f882f4a4d3896e06ead2d8e787f/content' },
  { value: 'krosh', title: 'Krosh', imageSrc: '/api/v0/assets/by-global-id/gid_asset_fab7827d2107488da25650cf1bc0c61d/content' },
  { value: 'bodo', title: 'Bodo', imageSrc: '/api/v0/assets/by-global-id/gid_asset_e13c0be0a6c2441bbc66bd2b4975bb0b/content' },
  { value: 'pin', title: 'Pin', imageSrc: '/api/v0/assets/by-global-id/gid_asset_154133cba20548de94ae20c641bd0472/content' },
  { value: 'nyusha', title: 'Nyusha', imageSrc: '/api/v0/assets/by-global-id/gid_asset_2c2e0bd112a9406cac701f5c8710127f/content' },
  { value: 'ivi', title: 'Ivi', imageSrc: '/api/v0/assets/by-global-id/gid_asset_297c87c7d08743d78c2b1f531455fba9/content' },
];

const goTo = (pageId: string) => {
  window.location.href = `./${pageId}`;
};

function KidsNameAvatar() {
  const [name, setName] = useState('Mia');
  const [avatar, setAvatar] = useState('kitten');
  const canContinue = name.trim().length > 0;

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton
          onBackClick={() => goTo('kids_who_watching')}
          showTitle
          title="Kids profile"
        />
      </Sticky>

      <Navbar backButtonStyle="mox"
        size="large"
        style="trugu"
        titleSize="pageLarge"
        title="Name and avatar"
        showTitle
        showBackButton={false}
        spacingTop={0}
        spacingBottom={6}
      />

      <Section spacingTop={0} spacingBottom={6}>
        <Input
          value={name}
          onChange={setName}
          placeholder="Child's name"
          floatingLabel
          ariaLabel="Child's name"
        />
      </Section>

      <CandidateAvatarGrid
        header="Choose a character"
        mode="select"
        items={AVATARS}
        value={avatar}
        onChange={setAvatar}
        spacingTop={0}
        spacingBottom={6}
      />

      <Section spacingTop={2} spacingBottom={8}>
        <Button
          style="primary"
          size={48}
          fullWidth
          label="Continue"
          disabled={!canContinue}
          onClick={() => {
            if (canContinue) goTo('kids_age_rating');
          }}
        />
      </Section>
    </>
  );
}

export default KidsNameAvatar;
export { KidsNameAvatar };
