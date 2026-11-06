import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Avatar } from '@ds/components/Avatar';
import { Input } from '@ds/components/Input';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Profile settings
 *
 * Screen 3 of 3 of the profile switcher flow. Lets the viewer rename the
 * «Тимур» kids profile, toggle kids mode, pick the interface language and
 * manage the profile's PIN lock. Reached from profile_picker's manage action
 * or from editing the Тимур profile; the avatar links onward to avatar_editor.
 */
function ProfileSettingsScreen() {
  const [name, setName] = useState('Тимур');
  const [kidsMode, setKidsMode] = useState(true);
  const [pinEnabled, setPinEnabled] = useState(false);

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton showTitle title="Настройки профиля"
        onBackClick={() => window.history.back()} />
    </Sticky>

    <Section gap="Small" spacingTop={4} spacingBottom={6}>
      <button type="button" aria-label="Изменить аватар"
        onClick={() => { window.location.hash = 'avatar_editor'; }}>
        <Avatar size="gatsby" hasEditOverlay
          imageSrc="/api/v0/assets/by-global-id/gid_asset_1664848902a0422ba97003989433c1b3/content"
          alt="Тимур" />
      </button>
      <Input value={name} onChange={setName} placeholder="Имя профиля" />
    </Section>

    <CellGroup spacingBottom={6}>
      <Cell size="regular" style="primary" title="Детский режим" actionType="switcher"
        checked={kidsMode} onCheckedChange={setKidsMode} />
    </CellGroup>

    <CellGroup spacingBottom={6}>
      <Cell size="regular" style="primary" title="Язык" meta="Русский" actionType="shevron" />
    </CellGroup>

    <Section gap="Medium" spacingBottom={10}>
      <BlockHeader header="Родительский контроль" size="section" composition="chep"
        subheader="Пин-код защищает от переключения во взрослые аккаунты и от случайных покупок" />
      <CellGroup sidePadding="None" spacingTop={0} spacingBottom={0}>
        <Cell size="regular" style="primary" title="Пин-код" actionType="switcher"
          checked={pinEnabled} onCheckedChange={setPinEnabled} />
        {pinEnabled && (
          <Cell size="regular" style="primary" title="Изменить PIN" actionType="shevron" />
        )}
      </CellGroup>
    </Section>

    <Sticky side="bottom">
      <Section gap="None">
        <Button style="primary" size={48} label="Сохранить" fullWidth />
      </Section>
    </Sticky>
  </>;
}

export default ProfileSettingsScreen;
export { ProfileSettingsScreen };
