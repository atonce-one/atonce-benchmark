import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateLiveMatchesShelf } from './components/CandidateLiveMatchesShelf';
import { CandidateMatchSchedule } from './components/CandidateMatchSchedule';

const SPORTS = ['All', 'Football', 'Hockey', 'Basketball', 'Tennis'];

function SportsHubScreen() {
    const [sportIndex, setSportIndex] = useState(0);
    const [dayIndex, setDayIndex] = useState(0);
    const [reminders, setReminders] = useState<Record<string, boolean>>({ 'spartak-zenit': true });

    const sport = SPORTS[sportIndex];
    const matchesSport = (s: string) => sport === 'All' || sport === s;

    const live = [
        {
            sport: 'Football',
            match: {
                id: 'cska-spartak',
                imageSrc: '/api/v0/assets/by-global-id/gid_asset_63c3091f9d8e42f6bb737694fd29cc2e/content',
                competition: 'Russian Premier League',
                minute: "67'",
                home: { name: 'CSKA Moscow', score: 2 },
                away: { name: 'Spartak Moscow', score: 1 },
            },
        },
        {
            sport: 'Football',
            match: {
                id: 'zenit-dynamo',
                imageSrc: '/api/v0/assets/by-global-id/gid_asset_80e55b4b3b014baf85a9e1782f3fb072/content',
                competition: 'Russian Cup',
                minute: "34'",
                home: { name: 'Zenit', score: 0 },
                away: { name: 'Dynamo Moscow', score: 1 },
            },
        },
    ];

    const schedule = [
        { day: 0, sport: 'Football', id: 'spartak-zenit', time: '19:00', competition: 'Russian Premier League · Round 12', home: { name: 'Spartak Moscow', crestColor: '#f30745' }, away: { name: 'Zenit', crestColor: '#00a5ff' } },
        { day: 0, sport: 'Hockey', id: 'ska-cska', time: '19:30', competition: 'KHL · Regular season', home: { name: 'SKA', crestColor: '#00a5ff' }, away: { name: 'CSKA', crestColor: '#9e0b32' } },
        { day: 0, sport: 'Basketball', id: 'unics-zenit', time: '21:00', competition: 'VTB United League', home: { name: 'UNICS', crestColor: '#00bf4c' }, away: { name: 'Zenit', crestColor: '#a869f0' } },
        { day: 1, sport: 'Football', id: 'krasnodar-lokomotiv', time: '18:30', competition: 'Russian Premier League · Round 12', home: { name: 'Krasnodar', crestColor: '#00bf4c' }, away: { name: 'Lokomotiv', crestColor: '#f30745' } },
        { day: 1, sport: 'Hockey', id: 'ak-bars-metallurg', time: '17:00', competition: 'KHL · Regular season', home: { name: 'Ak Bars', crestColor: '#00bf4c' }, away: { name: 'Metallurg', crestColor: '#ffb100' } },
        { day: 2, sport: 'Football', id: 'real-barcelona', time: '22:00', competition: 'La Liga · Matchday 28', home: { name: 'Real Madrid', crestColor: '#a869f0' }, away: { name: 'Barcelona', crestColor: '#ffb100' } },
        { day: 2, sport: 'Basketball', id: 'cska-lokomotiv-kuban', time: '20:00', competition: 'VTB United League', home: { name: 'CSKA', crestColor: '#9e0b32' }, away: { name: 'Lokomotiv-Kuban', crestColor: '#00a5ff' } },
    ];

    const liveMatches = live.filter((m) => matchesSport(m.sport)).map((m) => m.match);
    const fixtures = schedule
        .filter((f) => f.day === dayIndex && matchesSport(f.sport))
        .map((f) => ({
            id: f.id,
            time: f.time,
            competition: f.competition,
            home: f.home,
            away: f.away,
            reminderOn: reminders[f.id] ?? false,
        }));

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar surface="transparent" showBackButton={false} />
            </Sticky>
            <Navbar
                size="large"
                style="trugu"
                titleSize="pageLarge"
                showTitle
                title="Sports"
                showBackButton={false}
                spacingBottom={4}
            />
            <CandidateLiveMatchesShelf title="Live now" matches={liveMatches} spacingBottom={6} />
            <CategoryTabs
                onItemClick={setSportIndex}
                spacingBottom={4}
                items={[
                    { label: 'All', status: sportIndex === 0 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Football', status: sportIndex === 1 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Hockey', status: sportIndex === 2 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Basketball', status: sportIndex === 3 ? 'selected' : 'idle', showIcon: false },
                    { label: 'Tennis', status: sportIndex === 4 ? 'selected' : 'idle', showIcon: false },
                ]}
            />
            <CandidateMatchSchedule
                key={`${sportIndex}-${dayIndex}`}
                title="Upcoming"
                days={['Today', 'Tomorrow', '14 March']}
                activeDayIndex={dayIndex}
                onDayChange={setDayIndex}
                fixtures={fixtures}
                onReminderToggle={(id, value) => setReminders((prev) => ({ ...prev, [id]: value }))}
                emptyText="No matches this day"
                spacingBottom={8}
            />
            <Sticky side="bottom">
                <TabBarApp activeIndex={0} animateOnScroll={false} parentBottomPadding={0} />
            </Sticky>
        </>
    );
}

export { SportsHubScreen };
