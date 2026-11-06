import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { BlockHeader } from '@ds/components/BlockHeader';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Premieres calendar
 *
 * Week strip for picking a day, content-type chips and the list of premieres
 * (films and new episodes) for the selected day with release times.
 */

type Kind = 'film' | 'series';
type Age = '0+' | '6+' | '12+' | '16+' | '18+';
type Premiere = {
    poster: string;
    title: string;
    kind: Kind;
    subtitle: string;
    time: string;
    age: Age;
    preorder: boolean;
};

const NBSP = '\u00A0';

const POSTER_BARBIE = '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content';
const POSTER_BREAKING_BAD = '/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content';
const POSTER_POOR_THINGS = '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content';
const POSTER_OPPENHEIMER = '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content';
const POSTER_SAMPLE = '/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content';

const DAYS: { short: string; long: string; date: number }[] = [
    { short: 'Mon', long: 'Monday', date: 14 },
    { short: 'Tue', long: 'Tuesday', date: 15 },
    { short: 'Wed', long: 'Wednesday', date: 16 },
    { short: 'Thu', long: 'Thursday', date: 17 },
    { short: 'Fri', long: 'Friday', date: 18 },
    { short: 'Sat', long: 'Saturday', date: 19 },
    { short: 'Sun', long: 'Sunday', date: 20 },
];

const TODAY_INDEX = 1;

const POOL: Premiere[] = [
    { poster: POSTER_OPPENHEIMER, title: 'Oppenheimer', kind: 'film', subtitle: 'Film · Drama, 3 h', time: '12:00', age: '18+', preorder: false },
    { poster: POSTER_BREAKING_BAD, title: 'Breaking Bad', kind: 'series', subtitle: 'Series · S2 E5', time: '15:00', age: '18+', preorder: false },
    { poster: POSTER_BARBIE, title: 'Barbie', kind: 'film', subtitle: 'Film · Comedy, 1 h 54 min', time: '18:00', age: '16+', preorder: false },
    { poster: POSTER_POOR_THINGS, title: 'Poor Things', kind: 'film', subtitle: 'Film · Fantasy, 2 h 21 min', time: '21:00', age: '18+', preorder: true },
    { poster: POSTER_SAMPLE, title: 'The Ward', kind: 'series', subtitle: 'Series · S1 E8', time: '22:00', age: '16+', preorder: true },
];

const TYPE_FILTERS = ['All', 'Films', 'Series'];

function PremieresCalendar() {
    const [selectedDay, setSelectedDay] = useState(3);
    const [typeIndex, setTypeIndex] = useState(0);

    const day = DAYS[selectedDay];
    const dayItems = POOL.filter((_, i) => (i + selectedDay) % 6 !== 0);
    const items = dayItems.filter((item) =>
        typeIndex === 0 ? true : typeIndex === 1 ? item.kind === 'film' : item.kind === 'series',
    );

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton={false} />
            </Sticky>

            <Navbar
                size="large"
                style="trugu"
                showTitle
                showBackButton={false}
                spacingTop={0}
                spacingBottom={4}
                title="Premieres"
            />

            <Section spacingTop={0} spacingBottom={4} ariaLabelledBy="week-strip">
                <div id="week-strip" role="tablist" aria-label="Week of 14–20 April" className="flex gap-1">
                    {DAYS.map((d, index) => {
                        const isSelected = index === selectedDay;
                        const isToday = index === TODAY_INDEX;
                        const surface = isSelected
                            ? 'bg-surface-brand-primary text-text-base-primary'
                            : isToday
                              ? 'bg-surface-base-plate text-text-base-primary border border-border-overlay-medium'
                              : 'bg-surface-base-plate text-text-base-secondary';
                        return (
                            <button
                                key={d.date}
                                type="button"
                                role="tab"
                                aria-selected={isSelected}
                                aria-current={isToday ? 'date' : undefined}
                                onClick={() => setSelectedDay(index)}
                                className={['flex flex-1 flex-col items-center gap-1 rounded-md py-2', surface].join(' ')}
                            >
                                <span className="text-footnote font-regular">{isToday ? 'Today' : d.short}</span>
                                <span className="text-body-l font-bold">{d.date}</span>
                            </button>
                        );
                    })}
                </div>
            </Section>

            <CategoryTabs
                spacingTop={0}
                spacingBottom={2}
                onItemClick={setTypeIndex}
                items={TYPE_FILTERS.map((label, index) => ({
                    label,
                    status: index === typeIndex ? 'selected' : 'idle',
                    showIcon: false,
                }))}
            />

            <Section spacingTop={4} spacingBottom={6} gap="Medium">
                <BlockHeader
                    size="section"
                    header={`${day.long}, ${day.date}${NBSP}April`}
                    subheader={`${items.length} premieres`}
                />
                {items.map((item) => (
                    <BroadPosterBlock
                        key={`${day.date}-${item.title}`}
                        posterImage={item.poster}
                        title={item.title}
                        subtitle={item.subtitle}
                        duration={`Out at${NBSP}${item.time}`}
                        status={item.preorder ? 'preorder' : 'default'}
                        statusText={item.preorder ? `Premiere at${NBSP}${item.time}` : `Available from${NBSP}${item.time}`}
                        showAgeBadge
                        age={item.age}
                        loading="lazy"
                    />
                ))}
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export default PremieresCalendar;
export { PremieresCalendar };
