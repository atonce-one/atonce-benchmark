import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: My reminders
 * Premieres the viewer set reminders for, each with an on/off switch,
 * and a preview of the push notification they will receive.
 */
function MyRemindersScreen() {
  const [activeTab, setActiveTab] = useState(4);
  const [wednesday, setWednesday] = useState(true);
  const [shogun, setShogun] = useState(true);
  const [squidGame, setSquidGame] = useState(false);
  const [succession, setSuccession] = useState(true);

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton onBackClick={() => window.history.back()} />
    </Sticky>

    <Navbar size="large" style="trugu" titleSize="pageLarge" title="My reminders"
      showTitle showBackButton={false} spacingTop={0} spacingBottom={6} />

    <Section gap="Medium" spacingBottom={6}>
      <BlockHeader header="Preview" size="section" composition="chep"
        subheader="This is how a reminder appears on your lock screen" />
      <div className="flex gap-3 p-3 rounded-lg bg-surface-base-plate">
        <img className="size-8 rounded-md object-cover"
          src="/api/v0/assets/by-global-id/gid_asset_c11a678ff36d417b96e7f2e39cd7edc1/content"
          alt="ivi app icon" />
        <div className="flex flex-col flex-1 gap-0.5">
          <div className="flex justify-between">
            <span className="text-footnote font-medium text-text-base-secondary">ivi</span>
            <span className="text-footnote text-text-base-secondary">now</span>
          </div>
          <span className="text-body font-bold text-text-base-primary">Premiere starts now</span>
          <span className="text-body text-text-base-primary">Season 2 of Wednesday is out. Watch it first</span>
        </div>
      </div>
    </Section>

    <CellGroup title="Reminders" spacingBottom={6}>
      <Cell size="medium" style="primary" title="Wednesday"
        subtitle="17 April, 21:00 · 1 hour before"
        leftSide={<img className="w-8 h-12 rounded-sm object-cover" alt="Wednesday poster"
          src="/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content" />}
        actionType="switcher" checked={wednesday} onCheckedChange={setWednesday} />
      <Cell size="medium" style="primary" title="Shōgun"
        subtitle="22 April, 20:00 · At release time"
        leftSide={<img className="w-8 h-12 rounded-sm object-cover" alt="Shōgun poster"
          src="/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content" />}
        actionType="switcher" checked={shogun} onCheckedChange={setShogun} />
      <Cell size="medium" style="primary" title="Squid Game"
        subtitle="3 May, 10:00 · 1 day before"
        leftSide={<img className="w-8 h-12 rounded-sm object-cover" alt="Squid Game poster"
          src="/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content" />}
        actionType="switcher" checked={squidGame} onCheckedChange={setSquidGame} />
      <Cell size="medium" style="primary" title="Succession"
        subtitle="12 May, 21:00 · 1 hour before"
        leftSide={<img className="w-8 h-12 rounded-sm object-cover" alt="Succession poster"
          src="/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content" />}
        actionType="switcher" checked={succession} onCheckedChange={setSuccession} />
    </CellGroup>

    <Sticky side="bottom">
      <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
    </Sticky>
  </>;
}

export default MyRemindersScreen;
export { MyRemindersScreen };
