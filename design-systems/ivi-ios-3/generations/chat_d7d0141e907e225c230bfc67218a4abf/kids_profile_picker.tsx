import { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { AvatarPillar } from '@ds/components/AvatarPillar';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { Button } from '@ds/components/Button';

/**
 * ## Page: Who's watching
 * Step 1 of 5 of the kids profile flow: pick an existing profile or start
 * creating a kids profile from the Add kids profile tile.
 */
function KidsProfilePicker() {
  const [selected, setSelected] = useState('anna');
  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton={false} />
    </Sticky>

    <Section spacingTop={6} spacingBottom={8}>
      <BlockHeader header="Who's watching?" size="pageLarge" />
    </Section>

    <Section spacingBottom={8}>
      <div className="grid grid-cols-3 justify-items-center gap-x-4 gap-y-6">
        <AvatarPillar value="anna" title="Anna" size={72} shape="circle"
          imageSrc="/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content"
          selected={selected === 'anna'} onClick={() => setSelected('anna')} />
        <AvatarPillar value="max" title="Max" letter="M" size={72} shape="circle"
          selected={selected === 'max'} onClick={() => setSelected('max')} />
        <AvatarPillar value="family" title="Family" letter="F" size={72} shape="circle"
          selected={selected === 'family'} onClick={() => setSelected('family')} />
        <a href="./kids_profile_name_avatar" aria-label="Add kids profile"
          className="group flex w-avatar-pillar-large flex-none flex-col items-center gap-3 no-underline text-text-base-tertiary">
          <span className="flex size-18 items-center justify-center rounded-full bg-surface-base-plate transition-transform duration-120 ease-out group-active:scale-96">
            <SymbolIcon name="add" size={32} />
          </span>
          <span className="w-full text-center text-caption font-medium">Add kids profile</span>
        </a>
      </div>
    </Section>

    <Section spacingBottom={6}>
      <Button label="Manage profiles" style="tertiary" size={48} fullWidth />
    </Section>
  </>;
}

export { KidsProfilePicker };
