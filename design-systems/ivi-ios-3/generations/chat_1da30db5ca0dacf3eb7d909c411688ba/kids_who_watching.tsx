import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CandidateAvatarGrid } from './components/CandidateAvatarGrid';

/**
 * ## Page: Who's watching
 * Step 1 of the kids profile flow. Existing profiles show a pressed state on tap;
 * the "Add kids profile" tile goes to kids_name_avatar.
 */
function KidsWhoWatchingScreen() {
  const [, setLastTapped] = useState<string | null>(null);

  return <>
    <Sticky side="top">
      <Navbar showStatusBar showNavigation={false} />
    </Sticky>

    <Navbar size="large" style="trugu" titleSize="pageLarge" title="Who's watching?"
      showTitle showBackButton={false} spacingTop={0} spacingBottom={6} />

    <CandidateAvatarGrid
      header=""
      mode="navigate"
      items={[
        { value: 'anna', title: 'Anna', imageSrc: '/api/v0/assets/by-global-id/gid_asset_049e8b7cf009417ba5dd761453ce4a79/content' },
        { value: 'max', title: 'Max', imageSrc: '/api/v0/assets/by-global-id/gid_asset_2e3db1e5b7fe46d9a8857078ac2d82a3/content' },
      ]}
      onItemClick={setLastTapped}
      addTile={{ title: 'Add kids profile', onClick: () => window.location.assign('./kids_name_avatar') }}
      spacingTop={2}
      spacingBottom={6}
    />
  </>;
}

export default KidsWhoWatchingScreen;
export { KidsWhoWatchingScreen };
