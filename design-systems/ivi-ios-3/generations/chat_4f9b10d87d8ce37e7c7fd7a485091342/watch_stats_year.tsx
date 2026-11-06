import React from 'react'
import { Navbar } from '@ds/components/Navbar'
import { Sticky } from '@ds/components/Sticky'
import { TabBarApp } from '@ds/components/TabBarApp'
import { Section } from '@ds/components/Section'
import { BlockHeader } from '@ds/components/BlockHeader'
import { Medallion } from '@ds/components/Medallion'
import { StorageUsageBar } from '@ds/components/StorageUsageBar'
import { CellGroup } from '@ds/components/CellGroup'
import { Cell } from '@ds/components/Cell'
import { PosterShelf } from '@ds/components/PosterShelf'

export default function WatchStatsYear() {
  return (
    <>
      <Sticky side="top">
        <Navbar showStatusBar showBackButton backButtonText="Назад" />
      </Sticky>

      <Navbar size="large" style="trugu" showTitle showBackButton={false} spacingTop={0} spacingBottom={2} title="Итоги года 2024" />

      <Section spacingTop={0} spacingBottom={6}>
        <BlockHeader header="1 января — 31 декабря 2024" size="group" />
      </Section>

      <Section spacingTop={0} spacingBottom={8} gap="Medium">
        <BlockHeader header="Главные цифры" size="section" />
        <div className="grid grid-cols-2 gap-3 w-full min-w-0">
          <div className="flex flex-col gap-1 p-4 rounded-md bg-surface-base-selected min-w-0">
            <BlockHeader header="412 ч" subheader="времени за просмотром" size="pageLarge" />
          </div>
          <div className="flex flex-col gap-1 p-4 rounded-md bg-surface-base-selected min-w-0">
            <BlockHeader header="86" subheader="фильмов" size="pageLarge" />
          </div>
          <div className="flex flex-col gap-1 p-4 rounded-md bg-surface-base-selected min-w-0">
            <BlockHeader header="14" subheader="сериалов" size="pageLarge" />
          </div>
          <div className="flex flex-col gap-1 p-4 rounded-md bg-surface-base-selected min-w-0">
            <BlockHeader header="523" subheader="серии" size="pageLarge" />
          </div>
        </div>
      </Section>

      <Section spacingTop={0} spacingBottom={8} gap="Medium">
        <BlockHeader header="Любимые жанры" subheader="Доля от всего времени просмотра" size="section" />
        <div className="flex flex-wrap gap-3 w-full min-w-0">
          <Medallion size="zion" icon="genre" genre="drama" genreLabel="Драма · 34 %" />
          <Medallion size="zion" icon="genre" genre="comedy" genreLabel="Комедия · 22 %" />
          <Medallion size="zion" icon="genre" genre="thriller" genreLabel="Триллер · 18 %" />
          <Medallion size="zion" icon="genre" genre="fantastic" genreLabel="Фантастика · 14 %" />
          <Medallion size="zion" icon="genre" genre="kids" genreLabel="Мультфильмы · 12 %" />
        </div>
      </Section>

      <Section spacingTop={0} spacingBottom={8} gap="Medium">
        <BlockHeader header="Что смотрели" subheader="Распределение 24 720 мин просмотра" size="section" />
        <StorageUsageBar
          segments={[
            { label: 'Фильмы · 52 %', value: 52, tone: 'ivi' },
            { label: 'Сериалы · 36 %', value: 36, tone: 'occupied' },
            { label: 'Мультфильмы · 12 %', value: 12, tone: 'free' },
          ]}
        />
      </Section>

      <CellGroup title="Рекорды года" spacingTop={0} spacingBottom={8}>
        <Cell title="Самый активный месяц" meta="Декабрь, 58 ч" hasDivider />
        <Cell title="Самый длинный марафон" meta="7 ч 40 мин" hasDivider />
        <Cell title="Любимое время суток" meta="Вечер, 20:00–23:00" hasDivider />
        <Cell title="Любимый актёр" meta="Константин Хабенский" />
      </CellGroup>

      <PosterShelf
        header="Больше всего смотрели"
        spacingTop={0}
        spacingBottom={8}
        posters={[
          { imageSrc: '/asset-manager/ivi/ios/files/posters/inception_2010.jpg', ageValue: '16+' },
          { imageSrc: '/asset-manager/ivi/ios/files/posters/the_shawshank_redemption_1994.jpg', ageValue: '16+' },
          { imageSrc: '/asset-manager/ivi/ios/files/posters/the_green_mile_1999.jpg', ageValue: '16+' },
          { imageSrc: '/asset-manager/ivi/ios/files/posters/forrest_gump_1994.jpg', ageValue: '12+' },
          { imageSrc: '/asset-manager/ivi/ios/files/posters/spirited_away_2001.jpg', ageValue: '6+' },
        ]}
      />

      <Sticky side="bottom">
        <TabBarApp activeIndex={3} showGradient />
      </Sticky>
    </>
  )
}
