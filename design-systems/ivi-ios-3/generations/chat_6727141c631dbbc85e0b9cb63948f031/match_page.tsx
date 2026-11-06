import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { StatusBar } from '@ds/components/StatusBar';
import { Player } from '@ds/components/Player';
import { Section } from '@ds/components/Section';
import { ScrollableTabs } from '@ds/components/ScrollableTabs';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { CandidateMatchScoreHeader } from './components/CandidateMatchScoreHeader';

function MatchPage() {
    const [playing, setPlaying] = useState(true);
    const [activeTab, setActiveTab] = useState(0);
    const [activeTeam, setActiveTeam] = useState(0);

    return (
        <>
            <Sticky side="top" stackChildren={false} zIndex={20}>
                <StatusBar layout="compact" />
            </Sticky>

            <Player
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_80e55b4b3b014baf85a9e1782f3fb072/content"
                playing={playing}
                onPlayingChange={(value) => setPlaying(value)}
                showBackButton
                onBack={() => window.history.back()}
                showVolumeButton
                volume="mid"
                showBadge={false}
                showProgress={false}
            />

            <CandidateMatchScoreHeader
                competition="Premier League · Round 24"
                home={{ name: 'Spartak Moscow', score: 2 }}
                away={{ name: 'Zenit', score: 1 }}
                status="live"
                minute="67'"
                spacingTop={4}
                spacingBottom={4}
            />

            <Section spacingTop={0} spacingBottom={4}>
                <ScrollableTabs
                    showArrows={false}
                    ariaLabel="Match sections"
                    activeIndex={activeTab}
                    onTabClick={(index) => setActiveTab(index)}
                    tabs={[
                        { id: 'events', title: 'Events' },
                        { id: 'lineups', title: 'Lineups' },
                    ]}
                />
            </Section>

            {activeTab === 0 && (
                <CellGroup spacingTop={0} spacingBottom={8}>
                    <Cell title="Quincy Promes" subtitle="Goal" meta="12'" actionType="empty" />
                    <Cell title="Wilmar Barrios" subtitle="Yellow card" meta="31'" actionType="empty" />
                    <Cell title="Mateo Cassierra" subtitle="Goal" meta="44'" actionType="empty" />
                    <Cell title="Aleksandr Sobolev" subtitle="Goal" meta="58'" actionType="empty" />
                    <Cell title="Pedro in, Claudinho out" subtitle="Substitution" meta="63'" actionType="empty" />
                </CellGroup>
            )}

            {activeTab === 1 && (
                <Section spacingTop={0} spacingBottom={4}>
                    <ScrollableTabs
                        showArrows={false}
                        ariaLabel="Teams"
                        activeIndex={activeTeam}
                        onTabClick={(index) => setActiveTeam(index)}
                        tabs={[
                            { id: 'spartak', title: 'Spartak Moscow' },
                            { id: 'zenit', title: 'Zenit' },
                        ]}
                    />
                </Section>
            )}

            {activeTab === 1 && activeTeam === 0 && (
                <CellGroup spacingTop={0} spacingBottom={8}>
                    <Cell title="Aleksandr Selikhov" subtitle="Goalkeeper" meta="98" actionType="empty" />
                    <Cell title="Georgi Dzhikiya" subtitle="Defender" meta="14" actionType="empty" />
                    <Cell title="Daniil Denisov" subtitle="Midfielder" meta="68" actionType="empty" />
                    <Cell title="Quincy Promes" subtitle="Forward" meta="10" actionType="empty" />
                    <Cell title="Aleksandr Sobolev" subtitle="Forward" meta="7" actionType="empty" />
                </CellGroup>
            )}

            {activeTab === 1 && activeTeam === 1 && (
                <CellGroup spacingTop={0} spacingBottom={8}>
                    <Cell title="Mikhail Kerzhakov" subtitle="Goalkeeper" meta="41" actionType="empty" />
                    <Cell title="Nino" subtitle="Defender" meta="3" actionType="empty" />
                    <Cell title="Wilmar Barrios" subtitle="Midfielder" meta="5" actionType="empty" />
                    <Cell title="Claudinho" subtitle="Midfielder" meta="10" actionType="empty" />
                    <Cell title="Mateo Cassierra" subtitle="Forward" meta="9" actionType="empty" />
                </CellGroup>
            )}
        </>
    );
}

export { MatchPage };
export default MatchPage;
