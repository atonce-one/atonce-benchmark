import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateActorProfileHero } from './components/CandidateActorProfileHero';

/**
 * ## Page: Actor · Following
 *
 * The actor profile after tapping Follow: the hero in the Following state, release notification
 * switches, and the other people the user follows.
 */
export default function ActorFollowing() {
    const [following, setFollowing] = useState(true);
    const [notifyNew, setNotifyNew] = useState(true);
    const [notifyAvailable, setNotifyAvailable] = useState(true);
    const [notifyTrailers, setNotifyTrailers] = useState(false);

    const rowState = following ? 'idle' : 'disabled';
    const noop = () => {};

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton onBackClick={noop} size="small" />
            </Sticky>
            <CandidateActorProfileHero
                following={following}
                onFollowChange={setFollowing}
                followLabel="Follow"
                followingLabel="Following"
            />
            <CellGroup title="Notify me about" spacingBottom={5}>
                <Cell
                    title="New films and series"
                    actionType="switcher"
                    state={rowState}
                    checked={notifyNew}
                    onCheckedChange={setNotifyNew}
                    hasDivider
                />
                <Cell
                    title="Available to watch"
                    actionType="switcher"
                    state={rowState}
                    checked={notifyAvailable}
                    onCheckedChange={setNotifyAvailable}
                    hasDivider
                />
                <Cell
                    title="Trailers and news"
                    actionType="switcher"
                    state={rowState}
                    checked={notifyTrailers}
                    onCheckedChange={setNotifyTrailers}
                />
            </CellGroup>
            <CellGroup title="Following" spacingBottom={6}>
                <Cell
                    title="Adam Scott"
                    subtitle="12 new titles"
                    leftSideType="avatar"
                    leftSide={<Avatar imageSrc="/api/v0/assets/by-global-id/gid_asset_f04b9642ba0c4adf9c502b86d4179dc8/content" alt="Adam Scott" />}
                    actionType="shevron"
                    onAction={noop}
                    hasDivider
                />
                <Cell
                    title="Aaron Moten"
                    subtitle="4 new titles"
                    leftSideType="avatar"
                    leftSide={<Avatar imageSrc="/api/v0/assets/by-global-id/gid_asset_d7bc9a661c02418099b558c55b5ef89a/content" alt="Aaron Moten" />}
                    actionType="shevron"
                    onAction={noop}
                    hasDivider
                />
                <Cell
                    title="Jerrod Carmichael"
                    subtitle="2 new titles"
                    leftSideType="avatar"
                    leftSide={<Avatar imageSrc="/api/v0/assets/by-global-id/gid_asset_bda18f0349bb4cdb80701146556fe5c5/content" alt="Jerrod Carmichael" />}
                    actionType="shevron"
                    onAction={noop}
                />
            </CellGroup>
            <Sticky side="bottom">
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
}

export { ActorFollowing };
