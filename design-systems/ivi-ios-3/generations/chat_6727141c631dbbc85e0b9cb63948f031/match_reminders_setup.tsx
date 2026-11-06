import React, { useState } from 'react';
import { AvatarPillar } from '@ds/components/AvatarPillar';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Reminders and favourite teams
 *
 * One team picker row and one reminders group. Switches apply instantly.
 */
export default function MatchRemindersSetupScreen() {
    const [favourites, setFavourites] = useState<string[]>(['spartak', 'ska']);
    const [matchStart, setMatchStart] = useState(true);
    const [beforeKickoff, setBeforeKickoff] = useState(false);
    const [teamGoals, setTeamGoals] = useState(true);
    const [highlights, setHighlights] = useState(false);

    const toggleTeam = (id: string) =>
        setFavourites((prev) => (prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]));

    const noTeams = favourites.length === 0;

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar surface="transparent" showBackButton />
            </Sticky>
            <Navbar
                size="large"
                style="trugu"
                titleSize="pageLarge"
                showTitle
                title="Reminders and teams"
                showBackButton={false}
                spacingBottom={4}
            />

            <Section gap="Medium" spacingBottom={6}>
                <BlockHeader
                    header="Favourite teams"
                    subheader="Tap a team to follow its matches"
                    size="section"
                    composition="chep"
                    arrowMode="none"
                />
                <div className="flex justify-between">
                    <AvatarPillar
                        title="Spartak"
                        letter="S"
                        shape="circle"
                        size={56}
                        selectionMode="toggle"
                        selected={favourites.includes('spartak')}
                        onClick={() => toggleTeam('spartak')}
                    />
                    <AvatarPillar
                        title="Zenit"
                        letter="Z"
                        shape="circle"
                        size={56}
                        selectionMode="toggle"
                        selected={favourites.includes('zenit')}
                        onClick={() => toggleTeam('zenit')}
                    />
                    <AvatarPillar
                        title="CSKA"
                        letter="C"
                        shape="circle"
                        size={56}
                        selectionMode="toggle"
                        selected={favourites.includes('cska')}
                        onClick={() => toggleTeam('cska')}
                    />
                    <AvatarPillar
                        title="SKA"
                        letter="S"
                        shape="circle"
                        size={56}
                        selectionMode="toggle"
                        selected={favourites.includes('ska')}
                        onClick={() => toggleTeam('ska')}
                    />
                    <AvatarPillar
                        title="Ak Bars"
                        letter="A"
                        shape="circle"
                        size={56}
                        selectionMode="toggle"
                        selected={favourites.includes('akbars')}
                        onClick={() => toggleTeam('akbars')}
                    />
                </div>
            </Section>

            <Section gap="Small" spacingBottom={2}>
                <BlockHeader header="Reminders" size="section" arrowMode="none" />
            </Section>
            <CellGroup spacingBottom={8}>
                <Cell title="Match start" actionType="switcher" checked={matchStart} onCheckedChange={setMatchStart} hasDivider />
                <Cell
                    title="15 minutes before kick-off"
                    actionType="switcher"
                    checked={beforeKickoff}
                    onCheckedChange={setBeforeKickoff}
                    hasDivider
                />
                <Cell
                    title="Goals of favourite teams"
                    actionType="switcher"
                    state={noTeams ? 'disabled' : 'idle'}
                    checked={noTeams ? false : teamGoals}
                    onCheckedChange={setTeamGoals}
                    hasDivider
                />
                <Cell title="Highlights are ready" actionType="switcher" checked={highlights} onCheckedChange={setHighlights} />
            </CellGroup>
        </>
    );
}

export { MatchRemindersSetupScreen };
