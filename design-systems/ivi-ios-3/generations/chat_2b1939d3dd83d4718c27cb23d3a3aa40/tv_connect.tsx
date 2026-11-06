import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { DeviceIcon } from '@ds/components/DeviceIcon';
import { ButtonLoader } from '@ds/components/ButtonLoader';

type PairState = 'connected' | 'connecting' | 'available';

type DeviceId = 'living' | 'bedroom' | 'kitchen';

export default function TvConnectScreen() {
  const [states, setStates] = useState<Record<DeviceId, PairState>>({
    living: 'connected',
    bedroom: 'connecting',
    kitchen: 'available',
  });

  const pair = (id: DeviceId) => {
    setStates((prev) => {
      const next: Record<DeviceId, PairState> = { ...prev };
      const ids = Object.keys(prev) as DeviceId[];
      const hadConnecting = ids.some((k) => prev[k] === 'connecting');
      ids.forEach((k) => {
        if (k === id) return;
        if (prev[k] === 'connecting') next[k] = 'connected';
        else if (prev[k] === 'connected' && hadConnecting) next[k] = 'available';
      });
      next[id] = 'connecting';
      return next;
    });
  };

  const renderRow = (id: DeviceId, name: string, icon: 'smart_tv' | 'tv_consoles') => {
    const state = states[id];
    if (state === 'connected') {
      return (
        <Cell key={id} size="regular" style="primary" iconSize={32}
          leftSide={<DeviceIcon name={icon} size={32} />}
          title={name} subtitle="Connected" actionType="empty" />
      );
    }
    if (state === 'connecting') {
      return (
        <Cell key={id} size="regular" style="primary" iconSize={32}
          leftSide={<DeviceIcon name={icon} size={32} />}
          title={name} subtitle="Connecting…" actionType="empty"
          trailingView={<ButtonLoader size={20} />} />
      );
    }
    return (
      <Cell key={id} size="regular" style="primary" iconSize={32}
        leftSide={<DeviceIcon name={icon} size={32} />}
        title={name} subtitle="Available" actionType="shevron"
        onAction={() => pair(id)} />
    );
  };

  return (
    <>
      <Sticky side="top">
        <Navbar showStatusBar showBackButton showTitle title="Connect to TV"
          onBackClick={() => window.history.back()} />
      </Sticky>

      <CellGroup title="Nearby devices" spacingTop={4}>
        {renderRow('living', 'Living room TV', 'smart_tv')}
        {renderRow('bedroom', 'Bedroom TV', 'smart_tv')}
        {renderRow('kitchen', 'Kitchen TV box', 'tv_consoles')}
      </CellGroup>
    </>
  );
}

export { TvConnectScreen };
