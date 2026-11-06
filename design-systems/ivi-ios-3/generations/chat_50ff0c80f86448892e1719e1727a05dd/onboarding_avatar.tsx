import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { SlidePoints } from '@ds/components/SlidePoints';
import { Section } from '@ds/components/Section';
import { Avatar } from '@ds/components/Avatar';
import { AvatarPillar } from '@ds/components/AvatarPillar';
import { Button } from '@ds/components/Button';

type AvatarOption = { value: string; title: string; imageSrc: string };

const AVATARS: AvatarOption[] = [
  { value: 'new', title: 'Основной', imageSrc: '/api/v0/assets/by-global-id/gid_asset_c11a678ff36d417b96e7f2e39cd7edc1/content' },
  { value: 'dark', title: 'Потемнее', imageSrc: '/api/v0/assets/by-global-id/gid_asset_630b3bcf572f4ff48834900c01938391/content' },
  { value: 'green', title: 'Зелёный', imageSrc: '/api/v0/assets/by-global-id/gid_asset_2d42db28d4e7499ba8385f5cdc7acfc3/content' },
  { value: 'gold', title: 'Золотой', imageSrc: '/api/v0/assets/by-global-id/gid_asset_82e83a2bd0164a5ab02557c236fc6024/content' },
  { value: 'old', title: 'Классика', imageSrc: '/api/v0/assets/by-global-id/gid_asset_76d07a9c719b47c58a0216a900342952/content' },
  { value: 'mono', title: 'Монохром', imageSrc: '/api/v0/assets/by-global-id/gid_asset_d0601bd2648c4d6ab6cd8ee04070417c/content' },
  { value: 'portrait', title: 'Пёс', imageSrc: '/api/v0/assets/by-global-id/gid_asset_83817964dd6a495ebc839e7524e13091/content' },
  { value: 'preview', title: 'Портрет', imageSrc: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
];

/**
 * ## Page: Onboarding avatar
 * Шаг 2 из 3 настройки профиля: выбор аватара из готовых картинок за одно касание.
 */
function OnboardingAvatarScreen() {
  const [selected, setSelected] = useState('new');
  const profileName = 'Алекс';
  const current = AVATARS.find((item) => item.value === selected) ?? AVATARS[0];

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton
          showTitle
          title="Выбери аватар"
          onBackClick={() => window.history.back()}
        />
        <Section spacingTop={0} spacingBottom={2} className="items-center">
          <SlidePoints count={3} activeIndex={1} label="Шаг 2 из 3" />
        </Section>
      </Sticky>

      <Section spacingTop={6} spacingBottom={8} className="items-center">
        <div className="flex w-full justify-center">
          <Avatar size="raven" imageSrc={current.imageSrc} alt={current.title} name={profileName} />
        </div>
      </Section>

      <Section spacingTop={0} spacingBottom={6}>
        <div className="grid grid-cols-4 gap-4 justify-items-center">
          {AVATARS.map((item) => (
            <AvatarPillar
              key={item.value}
              value={item.value}
              title={item.title}
              imageSrc={item.imageSrc}
              size={72}
              shape="circle"
              selectionMode="single"
              selected={selected === item.value}
              onClick={() => setSelected(item.value)}
            />
          ))}
        </div>
      </Section>

      <Sticky side="bottom">
        <Section spacingTop={2} spacingBottom={6} gap="Small">
          <Button style="primary" size={56} label="Далее" fullWidth onClick={() => undefined} />
          <Button style="tertiary" size={56} label="Пропустить" fullWidth onClick={() => undefined} />
        </Section>
      </Sticky>
    </>
  );
}

export { OnboardingAvatarScreen };
