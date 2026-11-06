import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateActorProfileHero } from './components/CandidateActorProfileHero';

/**
 * ## Page: Actor profile
 *
 * Screen 1 of the actor flow. Navbar (status bar + back) pinned top, a person hero with
 * portrait, name, role, short bio, a Follow toggle and 3 key stats, and TabBarApp pinned bottom.
 */
function ActorProfileScreen() {
    const [following, setFollowing] = useState(false);

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton onBackClick={() => {}} />
            </Sticky>

            <CandidateActorProfileHero
                name="Brad Pitt"
                role="Actor"
                imageSrc="/asset-manager/ivi/ios/files/actors/brad_pitt.jpg"
                bio="American actor and producer. Known for Fight Club, Moneyball and Once Upon a Time in Hollywood."
                stats={[
                    { value: '84', label: 'Films' },
                    { value: '38', label: 'Years active' },
                    { value: '2', label: 'Oscars' },
                ]}
                following={following}
                onFollowChange={setFollowing}
                followLabel="Follow"
                followingLabel="Following"
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={1} showGradient />
            </Sticky>
        </>
    );
}

export default ActorProfileScreen;
export { ActorProfileScreen };
