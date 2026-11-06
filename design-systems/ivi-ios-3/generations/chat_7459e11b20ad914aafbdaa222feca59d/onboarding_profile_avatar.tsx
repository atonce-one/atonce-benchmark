import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { SlidePoints } from '@ds/components/SlidePoints';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Avatar } from '@ds/components/Avatar';
import { AvatarPillar } from '@ds/components/AvatarPillar';
import { Button } from '@ds/components/Button';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

const AVATAR_SRC: Record<string, string> = {
  classic: '/api/v0/assets/by-global-id/gid_asset_c11a678ff36d417b96e7f2e39cd7edc1/content',
  dark: '/api/v0/assets/by-global-id/gid_asset_630b3bcf572f4ff48834900c01938391/content',
  green: '/api/v0/assets/by-global-id/gid_asset_2d42db28d4e7499ba8385f5cdc7acfc3/content',
  gold: '/api/v0/assets/by-global-id/gid_asset_82e83a2bd0164a5ab02557c236fc6024/content',
  retro: '/api/v0/assets/by-global-id/gid_asset_76d07a9c719b47c58a0216a900342952/content',
  mono: '/api/v0/assets/by-global-id/gid_asset_d0601bd2648c4d6ab6cd8ee04070417c/content',
  hero: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content',
  kids: '/api/v0/assets/by-global-id/gid_asset_85ee985c40424a00bc44e778960c4996/content',
};

/**
 * ## Page: Onboarding — profile avatar
 * Step 6 of 8 of the first-launch flow, profile onboarding step 2 of 3.
 * The user picks an avatar; the choice is local preview state.
 */
function OnboardingProfileAvatarScreen() {
  const [avatar, setAvatar] = useState('classic');

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton
          onBackClick={() => window.history.back()}
          showExtraButton
          extraButtonText="Пропустить"
        />
      </Sticky>

      <Section spacingTop={2} spacingBottom={6}>
        <SlidePoints count={3} activeIndex={1} label="Шаг 2 из 3" />
      </Section>

      <Section spacingBottom={6}>
        <BlockHeader
          header="Выбери аватар"
          subheader="Его увидят все, кто смотрит с этого аккаунта"
          size="page"
        />
      </Section>

      <Section spacingBottom={8}>
        <div className="flex justify-center">
          <Avatar size="raven" imageSrc={AVATAR_SRC[avatar]} name="Денис" alt="Аватар профиля Денис" />
        </div>
      </Section>

      <Section spacingBottom={6}>
        <div className="grid grid-cols-4 gap-4 justify-items-center">
          <AvatarPillar size={72} shape="circle" selectionMode="single" value="classic" title="Классика"
            imageSrc={AVATAR_SRC.classic} selected={avatar === 'classic'} onClick={() => setAvatar('classic')} />
          <AvatarPillar size={72} shape="circle" selectionMode="single" value="dark" title="Ночной"
            imageSrc={AVATAR_SRC.dark} selected={avatar === 'dark'} onClick={() => setAvatar('dark')} />
          <AvatarPillar size={72} shape="circle" selectionMode="single" value="green" title="Офицер"
            imageSrc={AVATAR_SRC.green} selected={avatar === 'green'} onClick={() => setAvatar('green')} />
          <AvatarPillar size={72} shape="circle" selectionMode="single" value="gold" title="Золото"
            imageSrc={AVATAR_SRC.gold} selected={avatar === 'gold'} onClick={() => setAvatar('gold')} />
          <AvatarPillar size={72} shape="circle" selectionMode="single" value="retro" title="Ретро"
            imageSrc={AVATAR_SRC.retro} selected={avatar === 'retro'} onClick={() => setAvatar('retro')} />
          <AvatarPillar size={72} shape="circle" selectionMode="single" value="mono" title="Монохром"
            imageSrc={AVATAR_SRC.mono} selected={avatar === 'mono'} onClick={() => setAvatar('mono')} />
          <AvatarPillar size={72} shape="circle" selectionMode="single" value="hero" title="Герой"
            imageSrc={AVATAR_SRC.hero} selected={avatar === 'hero'} onClick={() => setAvatar('hero')} />
          <AvatarPillar size={72} shape="circle" selectionMode="single" value="kids" title="Детский"
            imageSrc={AVATAR_SRC.kids} selected={avatar === 'kids'} onClick={() => setAvatar('kids')} />
        </div>
      </Section>

      <Sticky side="bottom">
        <Section spacingTop={3} spacingBottom={8}>
          <Button style="primary" size={56} label="Дальше" fullWidth />
        </Section>
      </Sticky>
    </>
  );
}

export { OnboardingProfileAvatarScreen };
