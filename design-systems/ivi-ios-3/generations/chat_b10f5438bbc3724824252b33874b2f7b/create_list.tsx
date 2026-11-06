import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Input } from '@ds/components/Input';
import { TextArea } from '@ds/components/TextArea';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';

/**
 * ## Page: Create List
 * A new user list: name, description, ranked / public options, film search and the ordered films.
 */
function CreateListScreen() {
  const [name, setName] = useState('Best of 2026');
  const [description, setDescription] = useState('The films that stayed with me long after the credits rolled.');
  const [ranked, setRanked] = useState(true);
  const [isPublic, setIsPublic] = useState(true);
  const [query, setQuery] = useState('');

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton={false}
        showCloseButton closeButtonPosition="left" onCloseClick={() => window.history.back()}
        showTitle title="New List"
        showExtraButton extraButtonText="Save" onExtraClick={() => undefined} />
    </Sticky>

    <Section gap="Small" spacingTop={4} spacingBottom={6}>
      <Input floatingLabel placeholder="List name" value={name} onChange={setName} ariaLabel="List name" />
      <TextArea placeholder="Description" value={description} onChange={setDescription} ariaLabel="Description" />
    </Section>

    <Section spacingBottom={6}>
      <CellGroup title="Options" spacingBottom={0}>
        <Cell size="medium" style="primary" title="Ranked list" subtitle="Show films in numbered order"
          actionType="switcher" checked={ranked} onCheckedChange={setRanked} hasDivider />
        <Cell size="medium" style="primary" title="Public" subtitle="Anyone can see and like this list"
          actionType="switcher" checked={isPublic} onCheckedChange={setIsPublic} />
      </CellGroup>
    </Section>

    <Section gap="Medium" spacingBottom={6}>
      <Input rounding="pill" placeholder="Add films…" value={query} onChange={setQuery}
        ariaLabel="Add films" hasLeftSide leftSideType="icon" leftSide={<DefaultIcon name="search" size={20} />} />
    </Section>

    <Section spacingBottom={6}>
      <CellGroup title="Films · 4" spacingBottom={0}>
        <Cell size="regular" style="primary" title="1. Barbie" subtitle="2023" actionType="shevron" hasDivider
          leftSideType="avatar"
          leftSide={<img src="/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content" alt="Barbie poster" className="h-full w-full object-cover rounded-sm" />} />
        <Cell size="regular" style="primary" title="2. Shōgun" subtitle="2024" actionType="shevron" hasDivider
          leftSideType="avatar"
          leftSide={<img src="/api/v0/assets/by-global-id/gid_asset_0f7d7164df754f12871a8974d2986611/content" alt="Shōgun poster" className="h-full w-full object-cover rounded-sm" />} />
        <Cell size="regular" style="primary" title="3. The Quiet Harbour" subtitle="2026" actionType="shevron" hasDivider
          leftSideType="avatar"
          leftSide={<img src="/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content" alt="The Quiet Harbour poster" className="h-full w-full object-cover rounded-sm" />} />
        <Cell size="regular" style="primary" title="4. Northern Lights" subtitle="2026" actionType="shevron"
          leftSideType="avatar"
          leftSide={<img src="/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content" alt="Northern Lights poster" className="h-full w-full object-cover rounded-sm" />} />
      </CellGroup>
    </Section>

    <Section spacingBottom={8}>
      <Button style="primary" size={56} fullWidth label="Create list" onClick={() => undefined} />
    </Section>
  </>;
}

export default CreateListScreen;
export { CreateListScreen };
