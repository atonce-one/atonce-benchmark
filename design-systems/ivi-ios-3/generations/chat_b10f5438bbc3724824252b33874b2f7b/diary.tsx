import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { ScrollableTabs } from '@ds/components/ScrollableTabs';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { GradeIcon } from '@ds/components/GradeIcon';
import { TextBadge } from '@ds/components/TextBadge';
import { CandidateStarRating } from './components/CandidateStarRating';

type Entry = {
  day: string;
  weekday: string;
  title: string;
  year: string;
  poster: string;
  rating: number;
  liked: boolean;
  rewatch: boolean;
};

const DiaryRow = ({ entry, last }: { entry: Entry; last?: boolean }) => (
  <div className="flex items-center gap-3">
    <div className="flex w-8 shrink-0 flex-col items-center">
      <span className="text-subtitle font-bold text-text-base-primary">{entry.day}</span>
      <span className="text-label text-text-base-tertiary">{entry.weekday}</span>
    </div>
    <Cell
      size="regular"
      style="primary"
      title={entry.title}
      subtitle={entry.year}
      actionType="empty"
      leftSideType="avatar"
      leftSide={<img src={entry.poster} alt={`${entry.title} poster`} className="h-12 w-8 rounded-sm object-cover" />}
      hasDivider={!last}
      trailingView={
        <div className="flex flex-col items-end gap-1">
          <CandidateStarRating value={entry.rating} size={12} ariaLabel={`${entry.title} rating`} />
          <div className="flex items-center gap-1">
            {entry.rewatch ? <TextBadge label="Rewatch" size="small" variant="beirut" /> : null}
            {entry.liked ? <GradeIcon name="heart_solid" size={12} /> : null}
          </div>
        </div>
      }
    />
  </div>
);

/**
 * ## Page: Diary
 * Logged films grouped by month: day, poster, title, year, half-star rating, like and rewatch markers.
 */
function DiaryScreen() {
  const [year, setYear] = useState(0);
  const [tab, setTab] = useState(1);

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          showBackButton={false}
          showTitle
          title="Diary"
          showExtraButton
          extraButtonIcon="filter"
        />
      </Sticky>

      <Section spacingTop={2} spacingBottom={4}>
        <ScrollableTabs
          size="small"
          showArrows={false}
          ariaLabel="Diary year"
          activeIndex={year}
          onTabClick={setYear}
          tabs={[
            { id: 'y2026', title: '2026', subscription: '11' },
            { id: 'y2025', title: '2025', subscription: '142' },
            { id: 'y2024', title: '2024', subscription: '118' },
            { id: 'y2023', title: '2023', subscription: '96' },
          ]}
        />
      </Section>

      <CellGroup title="March 2026" appearance="plate" spacingBottom={6}>
        <DiaryRow entry={{ day: '28', weekday: 'Sat', title: 'Dune: Part Two', year: '2024', poster: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content', rating: 4.5, liked: true, rewatch: true }} />
        <DiaryRow entry={{ day: '21', weekday: 'Sat', title: 'Poor Things', year: '2023', poster: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content', rating: 4, liked: true, rewatch: false }} />
        <DiaryRow entry={{ day: '14', weekday: 'Sat', title: 'The Substance', year: '2024', poster: '/api/v0/assets/by-global-id/gid_asset_d74046c6177f42d492555842b4e42d93/content', rating: 3.5, liked: false, rewatch: false }} />
        <DiaryRow last entry={{ day: '06', weekday: 'Fri', title: 'Parasite', year: '2019', poster: '/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content', rating: 5, liked: true, rewatch: true }} />
      </CellGroup>

      <CellGroup title="February 2026" appearance="plate" spacingBottom={6}>
        <DiaryRow entry={{ day: '25', weekday: 'Wed', title: 'Oppenheimer', year: '2023', poster: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content', rating: 4, liked: false, rewatch: true }} />
        <DiaryRow entry={{ day: '17', weekday: 'Tue', title: 'Everything Everywhere All at Once', year: '2022', poster: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content', rating: 4.5, liked: true, rewatch: false }} />
        <DiaryRow last entry={{ day: '08', weekday: 'Sun', title: 'Barbie', year: '2023', poster: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content', rating: 3, liked: false, rewatch: false }} />
      </CellGroup>

      <CellGroup title="January 2026" appearance="plate" spacingBottom={6}>
        <DiaryRow entry={{ day: '30', weekday: 'Fri', title: 'The Matrix', year: '1999', poster: '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content', rating: 5, liked: true, rewatch: true }} />
        <DiaryRow entry={{ day: '19', weekday: 'Mon', title: 'The Wolf of Wall Street', year: '2013', poster: '/api/v0/assets/by-global-id/gid_asset_a69130016f3440afba6bff7797ea8f37/content', rating: 3.5, liked: false, rewatch: true }} />
        <DiaryRow entry={{ day: '11', weekday: 'Sun', title: 'Dune: Part Two', year: '2024', poster: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content', rating: 4.5, liked: true, rewatch: false }} />
        <DiaryRow last entry={{ day: '02', weekday: 'Fri', title: 'Poor Things', year: '2023', poster: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content', rating: 2.5, liked: false, rewatch: false }} />
      </CellGroup>

      <Sticky side="bottom">
        <TabBarApp activeIndex={tab} onItemClick={setTab} showGradient />
      </Sticky>
    </>
  );
}

export { DiaryScreen };
