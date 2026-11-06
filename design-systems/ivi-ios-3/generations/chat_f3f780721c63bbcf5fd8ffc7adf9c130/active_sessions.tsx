import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { DeviceIcon } from '@ds/components/DeviceIcon';
import { TextBadge } from '@ds/components/TextBadge';

/**
 * ## Page: Active sessions
 * Devices currently playing on the account; remote sessions can be stopped.
 */
function ActiveSessionsScreen() {
  const [tvActive, setTvActive] = useState(true);
  const [ipadActive, setIpadActive] = useState(true);

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton
          showTitle
          title="Active sessions"
          onBackClick={() => window.history.back()}
        />
      </Sticky>

      <CellGroup
        appearance="plate"
        title="Watching now"
        spacingTop={4}
        spacingBottom={6}
        footerInset="text"
        footer="Stopping a session ends playback on that device. Your progress is saved."
      >
        {tvActive ? (
          <Cell
            size="regular"
            style="primary"
            title="Living Room TV"
            subtitle="The Last Frontier · S2 E4 · now"
            leftSideType="icon"
            iconSize={32}
            leftSide={<DeviceIcon name="smart_tv" size={32} />}
            actionType="buttonRight"
            buttonText="Stop watching here"
            onAction={() => setTvActive(false)}
            hasDivider
          />
        ) : null}
        {ipadActive ? (
          <Cell
            size="regular"
            style="primary"
            title="iPad"
            subtitle="Night Shift · 12 min ago"
            leftSideType="icon"
            iconSize={32}
            leftSide={<DeviceIcon name="mobile" size={32} />}
            actionType="buttonRight"
            buttonText="Stop watching here"
            onAction={() => setIpadActive(false)}
            hasDivider
          />
        ) : null}
        <Cell
          size="regular"
          style="primary"
          title="This iPhone"
          subtitle="Northern Lights · now"
          leftSideType="icon"
          iconSize={32}
          leftSide={<DeviceIcon name="telephone" size={32} />}
          actionType="empty"
          trailingView={<TextBadge label="This device" size="small" />}
        />
      </CellGroup>
    </>
  );
}

export default ActiveSessionsScreen;
export { ActiveSessionsScreen };
