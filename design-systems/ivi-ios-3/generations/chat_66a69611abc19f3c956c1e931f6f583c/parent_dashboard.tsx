import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { AgeBadge } from '@ds/components/AgeBadge';
import { TabBarApp } from '@ds/components/TabBarApp';

type Kid = {
  id: string;
  name: string;
  age: '0+' | '6+' | '12+' | '16+' | '18+';
  today: string;
  imageSrc: string;
};

const KIDS: Kid[] = [
  {
    id: 'mia',
    name: 'Mia',
    age: '6+',
    today: 'Today 1 h 20 min of 2 h',
    imageSrc: '/api/v0/assets/by-global-id/gid_asset_4c38d51462634adbb1cd3cef5decd887/content',
  },
  {
    id: 'leo',
    name: 'Leo',
    age: '12+',
    today: 'Today 45 min of 1 h 30 min',
    imageSrc: '/api/v0/assets/by-global-id/gid_asset_b560dc21392f4a7da7ccb8936701c176/content',
  },
  {
    id: 'sam',
    name: 'Sam',
    age: '0+',
    today: 'No viewing yet today',
    imageSrc: '/api/v0/assets/by-global-id/gid_asset_fab7827d2107488da25650cf1bc0c61d/content',
  },
];

function navigate(path: string) {
  window.location.href = path;
}

export default function ParentDashboard() {
  const [activeTab, setActiveTab] = useState(4);

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showBackButton onBackClick={() => window.history.back()} />
    </Sticky>

    <Navbar size="large" style="trugu" titleSize="pageLarge" title="Parental control"
      showTitle showBackButton={false} spacingTop={0} spacingBottom={6} />

    <CellGroup title="Kids profiles" spacingBottom={6}>
      {KIDS.map((kid) => (
        <Cell
          key={kid.id}
          size="regular"
          style="primary"
          title={kid.name}
          subtitle={kid.today}
          leftSideType="avatar"
          leftSide={<Avatar imageSrc={kid.imageSrc} letter={kid.name.charAt(0)} alt={kid.name} />}
          trailingView={<AgeBadge age={kid.age} />}
          actionType="shevron"
          onAction={() => navigate(`activity_report?child=${kid.id}`)}
        />
      ))}
    </CellGroup>

    <CellGroup spacingBottom={6}>
      <Cell size="medium" style="primary" title="Weekly report" actionType="shevron"
        onAction={() => navigate('activity_report')} />
      <Cell size="medium" style="primary" title="Restrictions" actionType="shevron"
        onAction={() => navigate('restrictions_settings')} />
    </CellGroup>

    <Sticky side="bottom">
      <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
    </Sticky>
  </>;
}

export { ParentDashboard };
