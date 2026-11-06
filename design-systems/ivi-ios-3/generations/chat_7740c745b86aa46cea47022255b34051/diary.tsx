import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { ScrollableTabs } from '@ds/components/ScrollableTabs';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { TextBadge } from '@ds/components/TextBadge';
import { GradeIcon } from '@ds/components/GradeIcon';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateStarRating } from './components/CandidateStarRating';

/**
 * ## Page: Diary
 * The user's viewing history grouped by month: day, poster, title, year, half-star rating,
 * rewatch badge and like heart. Navbar pinned on top, tab bar pinned at the bottom.
 */
const posterClass = 'h-14 w-10 rounded-sm object-cover';

function DiaryScreen() {
  const [year, setYear] = useState(0);
  const [activeTab, setActiveTab] = useState(1);

  return (
    <>
      <Sticky side="top">
        <Navbar showStatusBar showBackButton={false} showExtraButton extraButtonIcon="filter" />
      </Sticky>

      <Navbar size="large" style="trugu" titleSize="pageLarge" title="Diary"
        showTitle showBackButton={false} spacingTop={0} spacingBottom={4} />

      <Section spacingBottom={6}>
        <ScrollableTabs
          showArrows={false}
          activeIndex={year}
          onTabClick={setYear}
          ariaLabel="Diary years"
          tabs={[
            { id: '2026', title: '2026', subscription: '41' },
            { id: '2025', title: '2025', subscription: '187' },
            { id: '2024', title: '2024', subscription: '152' },
            { id: '2023', title: '2023', subscription: '98' },
          ]}
        />
      </Section>

      <CellGroup title="March 2026" appearance="plate" spacingBottom={6}>
        <Cell size="regular" title="Poor Things" subtitle="Sat 14 · 2023"
          actionType="empty" hasDivider leftSideType="avatar"
          leftSide={<img className={posterClass} alt="Poor Things poster"
            src="/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content" />}
          trailingView={
            <div className="flex flex-col items-end gap-1">
              <CandidateStarRating value={4.5} size={12} liked />
            </div>
          } />
        <Cell size="regular" title="Parasite" subtitle="Tue 10 · 2019"
          actionType="empty" hasDivider leftSideType="avatar"
          leftSide={<img className={posterClass} alt="Parasite poster"
            src="/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content" />}
          trailingView={
            <div className="flex flex-col items-end gap-1">
              <CandidateStarRating value={5} size={12} liked />
              <TextBadge label="Rewatch" size="small" variant="beirut" />
            </div>
          } />
        <Cell size="regular" title="Barbie" subtitle="Sun 2 · 2023"
          actionType="empty" leftSideType="avatar"
          leftSide={<img className={posterClass} alt="Barbie poster"
            src="/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content" />}
          trailingView={
            <div className="flex flex-col items-end gap-1">
              <CandidateStarRating value={3.5} size={12} />
            </div>
          } />
      </CellGroup>

      <CellGroup title="February 2026" appearance="plate" spacingBottom={6}>
        <Cell size="regular" title="Oppenheimer" subtitle="Fri 27 · 2023"
          actionType="empty" hasDivider leftSideType="avatar"
          leftSide={<img className={posterClass} alt="Oppenheimer poster"
            src="/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content" />}
          trailingView={
            <div className="flex flex-col items-end gap-1">
              <CandidateStarRating value={4} size={12} />
              <TextBadge label="Rewatch" size="small" variant="beirut" />
            </div>
          } />
        <Cell size="regular" title="Shōgun" subtitle="Sat 14 · 2024"
          actionType="empty" hasDivider leftSideType="avatar"
          leftSide={<img className={posterClass} alt="Shōgun poster"
            src="/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content" />}
          trailingView={
            <div className="flex items-center gap-1">
              <CandidateStarRating value={4.5} size={12} />
              <GradeIcon name="heart_solid" size={16} />
            </div>
          } />
        <Cell size="regular" title="The Penguin" subtitle="Mon 3 · 2024"
          actionType="empty" leftSideType="avatar"
          leftSide={<img className={posterClass} alt="The Penguin poster"
            src="/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content" />}
          trailingView={
            <div className="flex flex-col items-end gap-1">
              <CandidateStarRating value={3} size={12} />
            </div>
          } />
      </CellGroup>

      <CellGroup title="January 2026" appearance="plate" spacingBottom={6}>
        <Cell size="regular" title="Succession" subtitle="Thu 22 · 2018"
          actionType="empty" hasDivider leftSideType="avatar"
          leftSide={<img className={posterClass} alt="Succession poster"
            src="/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content" />}
          trailingView={
            <div className="flex flex-col items-end gap-1">
              <CandidateStarRating value={5} size={12} liked />
              <TextBadge label="Rewatch" size="small" variant="beirut" />
            </div>
          } />
        <Cell size="regular" title="Wednesday" subtitle="Sat 10 · 2022"
          actionType="empty" hasDivider leftSideType="avatar"
          leftSide={<img className={posterClass} alt="Wednesday poster"
            src="/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content" />}
          trailingView={
            <div className="flex flex-col items-end gap-1">
              <CandidateStarRating value={2.5} size={12} />
            </div>
          } />
        <Cell size="regular" title="Breaking Bad" subtitle="Thu 1 · 2008"
          actionType="empty" leftSideType="avatar"
          leftSide={<img className={posterClass} alt="Breaking Bad poster"
            src="/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content" />}
          trailingView={
            <div className="flex flex-col items-end gap-1">
              <CandidateStarRating value={4.5} size={12} liked />
              <TextBadge label="Rewatch" size="small" variant="beirut" />
            </div>
          } />
      </CellGroup>

      <Sticky side="bottom">
        <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
      </Sticky>
    </>
  );
}

export { DiaryScreen };
