import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { ScrollableTabs } from '@ds/components/ScrollableTabs';
import { Section } from '@ds/components/Section';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { GradeIcon } from '@ds/components/GradeIcon';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateStarRating } from './components/CandidateStarRating';

/**
 * ## Page: Diary
 * Film diary: watched films grouped by month, each row with the day, a poster thumbnail,
 * title and year, a star rating, a heart for liked films and a «Пересмотр» badge.
 */
export default function DiaryScreen() {
  const [year, setYear] = useState(0);
  const [activeTab, setActiveTab] = useState(3);

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          size="large"
          style="trugu"
          titleSize="pageLarge"
          title="Дневник"
          showTitle
          showBackButton={false}
          showExtraButton
          extraButtonIcon="sort"
          spacingBottom={2}
        />
        <Section spacingBottom={2}>
          <ScrollableTabs
            ariaLabel="Годы"
            showArrows={false}
            activeIndex={year}
            onTabClick={setYear}
            tabs={[
              { id: '2026', title: '2026', subscription: '9' },
              { id: '2025', title: '2025', subscription: '84' },
              { id: '2024', title: '2024', subscription: '117' },
            ]}
          />
        </Section>
      </Sticky>

      <CellGroup title="Май 2026 · 5 фильмов" appearance="plate" spacingTop={4} spacingBottom={6}>
        <Cell
          size="regular"
          style="primary"
          title="Оппенгеймер (2023)"
          subtitle="18 мая"
          subtitlePosition="above"
          leftSideType="avatar"
          leftSide={<img className="block h-12 w-8 rounded-sm object-cover" src="/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content" alt="Постер фильма «Оппенгеймер»" />}
          promoText="Пересмотр"
          promoVariant="beirut"
          promoIcon={null}
          promoLinePosition="below"
          trailingView={<span className="flex items-center gap-2"><CandidateStarRating value={5} size={12} /><GradeIcon name="heart_solid" size={16} /></span>}
          actionType="empty"
          hasDivider
        />
        <Cell
          size="regular"
          style="primary"
          title="Бедные-несчастные (2023)"
          subtitle="14 мая"
          subtitlePosition="above"
          leftSideType="avatar"
          leftSide={<img className="block h-12 w-8 rounded-sm object-cover" src="/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content" alt="Постер фильма «Бедные-несчастные»" />}
          trailingView={<span className="flex items-center gap-2"><CandidateStarRating value={4} size={12} /><GradeIcon name="heart_solid" size={16} /></span>}
          actionType="empty"
          hasDivider
        />
        <Cell
          size="regular"
          style="primary"
          title="Барби (2023)"
          subtitle="9 мая"
          subtitlePosition="above"
          leftSideType="avatar"
          leftSide={<img className="block h-12 w-8 rounded-sm object-cover" src="/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content" alt="Постер фильма «Барби»" />}
          trailingView={<span className="flex items-center gap-2"><CandidateStarRating value={3} size={12} /><span className="block h-4 w-4" aria-hidden="true" /></span>}
          actionType="empty"
          hasDivider
        />
        <Cell
          size="regular"
          style="primary"
          title="Матрица (1999)"
          subtitle="5 мая"
          subtitlePosition="above"
          leftSideType="avatar"
          leftSide={<img className="block h-12 w-8 rounded-sm object-cover" src="/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content" alt="Постер фильма «Матрица»" />}
          promoText="Пересмотр"
          promoVariant="beirut"
          promoIcon={null}
          promoLinePosition="below"
          trailingView={<span className="flex items-center gap-2"><CandidateStarRating value={4.5} size={12} /><GradeIcon name="heart_solid" size={16} /></span>}
          actionType="empty"
          hasDivider
        />
        <Cell
          size="regular"
          style="primary"
          title="Паразиты (2019)"
          subtitle="2 мая"
          subtitlePosition="above"
          leftSideType="avatar"
          leftSide={<img className="block h-12 w-8 rounded-sm object-cover" src="/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content" alt="Постер фильма «Паразиты»" />}
          trailingView={<span className="flex items-center gap-2"><CandidateStarRating value={4.5} size={12} /><GradeIcon name="heart_solid" size={16} /></span>}
          actionType="empty"
        />
      </CellGroup>

      <CellGroup title="Апрель 2026 · 4 фильма" appearance="plate" spacingBottom={6}>
        <Cell
          size="regular"
          style="primary"
          title="Всё везде и сразу (2022)"
          subtitle="27 апреля"
          subtitlePosition="above"
          leftSideType="avatar"
          leftSide={<img className="block h-12 w-8 rounded-sm object-cover" src="/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content" alt="Постер фильма «Всё везде и сразу»" />}
          trailingView={<span className="flex items-center gap-2"><CandidateStarRating value={5} size={12} /><GradeIcon name="heart_solid" size={16} /></span>}
          actionType="empty"
          hasDivider
        />
        <Cell
          size="regular"
          style="primary"
          title="Матрица (1999)"
          subtitle="19 апреля"
          subtitlePosition="above"
          leftSideType="avatar"
          leftSide={<img className="block h-12 w-8 rounded-sm object-cover" src="/api/v0/assets/by-global-id/gid_asset_7f8d882c51b142e98e2e381a79429cb4/content" alt="Постер фильма «Матрица»" />}
          trailingView={<span className="flex items-center gap-2"><CandidateStarRating value={4} size={12} /><span className="block h-4 w-4" aria-hidden="true" /></span>}
          actionType="empty"
          hasDivider
        />
        <Cell
          size="regular"
          style="primary"
          title="Паразиты (2019)"
          subtitle="11 апреля"
          subtitlePosition="above"
          leftSideType="avatar"
          leftSide={<img className="block h-12 w-8 rounded-sm object-cover" src="/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content" alt="Постер фильма «Паразиты»" />}
          promoText="Пересмотр"
          promoVariant="beirut"
          promoIcon={null}
          promoLinePosition="below"
          trailingView={<span className="flex items-center gap-2"><CandidateStarRating value={3.5} size={12} /><span className="block h-4 w-4" aria-hidden="true" /></span>}
          actionType="empty"
          hasDivider
        />
        <Cell
          size="regular"
          style="primary"
          title="Оппенгеймер (2023)"
          subtitle="3 апреля"
          subtitlePosition="above"
          leftSideType="avatar"
          leftSide={<img className="block h-12 w-8 rounded-sm object-cover" src="/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content" alt="Постер фильма «Оппенгеймер»" />}
          trailingView={<span className="flex items-center gap-2"><CandidateStarRating value={4.5} size={12} /><GradeIcon name="heart_solid" size={16} /></span>}
          actionType="empty"
        />
      </CellGroup>

      <Sticky side="bottom">
        <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
      </Sticky>
    </>
  );
}

export { DiaryScreen };
