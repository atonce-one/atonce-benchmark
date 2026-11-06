import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Notification settings
 * Screen 2 of 4 in the notifications flow, opened from series_notify.
 * A sheet with a close control: three alert switches and a collapsed quiet hours row.
 */
function NotificationSettingsScreen() {
  const [newSeason, setNewSeason] = useState(true);
  const [newEpisode, setNewEpisode] = useState(true);
  const [premiereDay, setPremiereDay] = useState(false);

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showNavigation
          size="small"
          showBackButton={false}
          showTitle
          title="Notifications"
          showExtraButton
          extraButtonIcon="close"
          onExtraClick={() => window.history.back()}
        />
      </Sticky>

      <CellGroup
        title="Breaking Bad"
        titlePlacement="outside"
        gap="Joined"
        spacingTop={4}
        spacingBottom={6}
        footerInset="text"
        footer={
          <span className="text-footnote text-text-base-secondary">
            Notifications arrive in the app and as push messages
          </span>
        }
      >
        <Cell
          size="medium"
          style="primary"
          title="New season"
          actionType="switcher"
          checked={newSeason}
          onCheckedChange={setNewSeason}
        />
        <Cell
          size="medium"
          style="primary"
          title="New episode"
          actionType="switcher"
          checked={newEpisode}
          onCheckedChange={setNewEpisode}
        />
        <Cell
          size="regular"
          style="primary"
          title="Premiere day"
          subtitle="Remind me on the day a season starts"
          actionType="switcher"
          checked={premiereDay}
          onCheckedChange={setPremiereDay}
        />
        <Cell
          size="regular"
          style="primary"
          title="Quiet hours"
          subtitle="23:00–08:00"
          actionType="shevron"
        />
      </CellGroup>
    </>
  );
}

export { NotificationSettingsScreen };
