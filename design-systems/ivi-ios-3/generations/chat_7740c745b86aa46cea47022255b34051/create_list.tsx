import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Input } from '@ds/components/Input';
import { TextArea } from '@ds/components/TextArea';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';

/**
 * ## Page: Create list
 * Name, describe and rank films in a new user list.
 */
function CreateListScreen() {
  const [name, setName] = useState('Best of 2026');
  const [description, setDescription] = useState('The films that stayed with me this year, ranked from the one I keep rewatching down.');
  const [ranked, setRanked] = useState(true);
  const [isPublic, setIsPublic] = useState(true);
  const [query, setQuery] = useState('');
  const [removed, setRemoved] = useState<string[]>([]);
  const remove = (id: string) => setRemoved((r) => [...r, id]);

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton={false} showCloseButton closeButtonPosition="left"
        showTitle title="New list" showExtraButton extraButtonText="Save"
        onCloseClick={() => window.history.back()} onExtraClick={() => undefined} />
    </Sticky>

    <Section gap="Small" spacingTop={4} spacingBottom={6}>
      <BlockHeader header="About the list" size="section" />
      <Input floatingLabel placeholder="List name" value={name} onChange={setName} ariaLabel="List name" />
      <TextArea placeholder="Description" value={description} onChange={setDescription} ariaLabel="Description" />
    </Section>

    <Section spacingBottom={6}>
      <CellGroup spacingBottom={0}>
        <Cell size="medium" style="primary" title="Ranked list" subtitle="Show a number next to each film"
          actionType="switcher" checked={ranked} onCheckedChange={setRanked} />
        <Cell size="medium" style="primary" title="Public" subtitle="Anyone can see and like this list"
          actionType="switcher" checked={isPublic} onCheckedChange={setIsPublic} />
      </CellGroup>
    </Section>

    <Section gap="Medium" spacingBottom={6}>
      <BlockHeader header="Films" subheader={`${4 - removed.length} films`} size="section" />
      <Input rounding="pill" placeholder="Add films" value={query} onChange={setQuery}
        hasLeftSide leftSideType="icon" leftSide={<DefaultIcon name="search" size={20} />} ariaLabel="Add films" />
      <Section sidePadding="None" spacingBottom={0} gap="Joined">
        {!removed.includes('1') && <Cell size="regular" style="primary" title={ranked ? '1. Shōgun' : 'Shōgun'} subtitle="2024"
          leftSideType="avatar"
          leftSide={<img className="size-10 rounded-sm object-cover" alt="Shōgun poster" src="/api/v0/assets/by-global-id/gid_asset_0f7d7164df754f12871a8974d2986611/content" />}
          actionType="buttonRight" buttonText="Remove" buttonStyle="tertiary" onAction={() => remove('1')} />}
        {!removed.includes('2') && <Cell size="regular" style="primary" title={ranked ? '2. Barbie' : 'Barbie'} subtitle="2023"
          leftSideType="avatar"
          leftSide={<img className="size-10 rounded-sm object-cover" alt="Barbie poster" src="/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content" />}
          actionType="buttonRight" buttonText="Remove" buttonStyle="tertiary" onAction={() => remove('2')} />}
        {!removed.includes('3') && <Cell size="regular" style="primary" title={ranked ? '3. The Quiet Harbour' : 'The Quiet Harbour'} subtitle="2026"
          leftSideType="avatar"
          leftSide={<img className="size-10 rounded-sm object-cover" alt="The Quiet Harbour poster" src="/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content" />}
          actionType="buttonRight" buttonText="Remove" buttonStyle="tertiary" onAction={() => remove('3')} />}
        {!removed.includes('4') && <Cell size="regular" style="primary" title={ranked ? '4. Northern Lights' : 'Northern Lights'} subtitle="2026"
          leftSideType="avatar"
          leftSide={<img className="size-10 rounded-sm object-cover" alt="Northern Lights poster" src="/api/v0/assets/by-global-id/gid_asset_0f7d7164df754f12871a8974d2986611/content" />}
          actionType="buttonRight" buttonText="Remove" buttonStyle="tertiary" onAction={() => remove('4')} />}
      </Section>
    </Section>

    <Sticky side="bottom">
      <Section spacingTop={2} spacingBottom={6}>
        <Button style="primary" size={56} fullWidth label="Create list" onClick={() => undefined} />
      </Section>
    </Sticky>
  </>;
}

export { CreateListScreen };
