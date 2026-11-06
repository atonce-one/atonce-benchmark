import React from 'react';
import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { QuickActionGrid } from '@ds/components/QuickActionGrid';
import { QuickActionPlank } from '@ds/components/QuickActionPlank';
import { AvatarPillar } from '@ds/components/AvatarPillar';
import { Avatar } from '@ds/components/Avatar';
import { AgeBadge } from '@ds/components/AgeBadge';
import { ContinueWatching } from '@ds/components/ContinueWatching';
import { PosterShelf } from '@ds/components/PosterShelf';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { GenreIcon } from '@ds/components/GenreIcon';

const posters = {
  mashaSongs: '/api/v0/assets/by-global-id/gid_asset_2832b9c941f94fac8edeff2cddafb66f/content',
  luntik: '/api/v0/assets/by-global-id/gid_asset_479efc27028d493591adf429143e9175/content',
  masha: '/api/v0/assets/by-global-id/gid_asset_8f8f01c890dc4af88792f8ea991c6909/content',
  beaver: '/api/v0/assets/by-global-id/gid_asset_7fa2627ea93c49739107139afe1fbb5b/content',
  patrol: '/api/v0/assets/by-global-id/gid_asset_82a543477852488ba693e591dc657ca3/content',
  basik: '/api/v0/assets/by-global-id/gid_asset_c17dcc0cf2ec407ea66c5953bea96d14/content',
  threeCats: '/api/v0/assets/by-global-id/gid_asset_1df2387d7f744950aa9f27be6d7786a1/content',
  malyshariki: '/api/v0/assets/by-global-id/gid_asset_05be2b08396042f2b35f5f061681d1bf/content',
  domiki: '/api/v0/assets/by-global-id/gid_asset_0838293949534b79b93d540a07be5b3b/content',
  lyova: '/api/v0/assets/by-global-id/gid_asset_08a3aecfcb2c4131ab743e7047de176c/content',
  spyKids: '/api/v0/assets/by-global-id/gid_asset_d1a52714d62a46e99777a5fc83f89707/content',
  bogatyri: '/api/v0/assets/by-global-id/gid_asset_5de7d62679394bb29c3775835a214eda/content',
  beasts: '/api/v0/assets/by-global-id/gid_asset_f510f974d2e04ec8baff8266d33fda3a/content',
  spaceChicks: '/api/v0/assets/by-global-id/gid_asset_863bbe79d3f44fa086d4a89ed5a671ce/content',
  hakki: '/api/v0/assets/by-global-id/gid_asset_4a1e6f565f8c45d3bbdcd92605feeacc/content',
  dune: '/api/v0/assets/by-global-id/gid_asset_43ad7f9953324b9aa140776f967e8edc/content',
  barbie: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content',
  fixiki: '/api/v0/assets/by-global-id/gid_asset_3037f3d59f104062a13f6d5c83b3f71a/content',
};

const avatars = {
  masha: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content',
  artem: '/api/v0/assets/by-global-id/gid_asset_c11a678ff36d417b96e7f2e39cd7edc1/content',
};

type ChildId = 'masha' | 'artem';
type Age = '0+' | '6+' | '12+';
const age = (v: Age) => v;

const children: { id: ChildId; name: string; letter: string; age: '6+' | '12+'; avatar: string }[] = [
  { id: 'masha', name: 'Маша', letter: 'М', age: '6+', avatar: avatars.masha },
  { id: 'artem', name: 'Артём', letter: 'А', age: '12+', avatar: avatars.artem },
];

const content = {
  masha: {
    greeting: 'Привет, Маша!',
    subtitle: 'Мультфильмы и развивающие шоу до 6 лет',
    continueItems: [
      { posterUrl: posters.masha, title: 'Маша и Медведь', subtitle: 'Сезон 3, Серия 5', progress: 64 },
      { posterUrl: posters.luntik, title: 'Лунтик и его друзья', subtitle: 'Сезон 1, Серия 12', progress: 35 },
      { posterUrl: posters.threeCats, title: 'Три кота', subtitle: 'Сезон 2, Серия 8', progress: 82 },
    ],
    shelves: [
      {
        header: 'Мультфильмы для тебя',
        posters: [
          { imageSrc: posters.beaver, alt: 'Бобр добр', ageValue: age('0+') },
          { imageSrc: posters.patrol, alt: 'Сказочный патруль', ageValue: age('6+') },
          { imageSrc: posters.basik, alt: 'Кот Басик', ageValue: age('0+') },
          { imageSrc: posters.malyshariki, alt: 'Малышарики. Умные песенки', ageValue: age('0+') },
          { imageSrc: posters.domiki, alt: 'Домики', ageValue: age('0+') },
        ],
      },
      {
        header: 'Песенки и развивашки',
        posters: [
          { imageSrc: posters.mashaSongs, alt: 'Маша и Медведь. Песенки для малышей', ageValue: age('0+') },
          { imageSrc: posters.lyova, alt: 'Грузовичок Лёва', ageValue: age('0+') },
          { imageSrc: posters.fixiki, alt: 'Фиксики', ageValue: age('0+') },
          { imageSrc: posters.malyshariki, alt: 'Малышарики. Умные песенки', ageValue: age('0+') },
        ],
      },
    ],
    timeLimit: 'не больше 1 часа в день',
  },
  artem: {
    greeting: 'Привет, Артём!',
    subtitle: 'Фильмы, сериалы и приключения до 12 лет',
    continueItems: [
      { posterUrl: posters.spyKids, title: 'Дети шпионов', subtitle: 'Осталось 42 мин', progress: 48 },
      { posterUrl: posters.bogatyri, title: 'Три богатыря. Ни дня без подвига', subtitle: 'Сезон 1, Серия 7', progress: 70 },
      { posterUrl: posters.beasts, title: 'Великие звери Запретного города', subtitle: 'Осталось 25 мин', progress: 22 },
    ],
    shelves: [
      {
        header: 'Приключения и фантастика',
        posters: [
          { imageSrc: posters.dune, alt: 'Дюна: Часть вторая', ageValue: age('12+') },
          { imageSrc: posters.spyKids, alt: 'Дети шпионов', ageValue: age('6+') },
          { imageSrc: posters.beasts, alt: 'Великие звери Запретного города', ageValue: age('6+') },
          { imageSrc: posters.spaceChicks, alt: 'Космические цыплята в космосе', ageValue: age('6+') },
        ],
      },
      {
        header: 'Фильмы и сериалы для подростков',
        posters: [
          { imageSrc: posters.barbie, alt: 'Барби', ageValue: age('12+') },
          { imageSrc: posters.bogatyri, alt: 'Три богатыря. Ни дня без подвига', ageValue: age('6+') },
          { imageSrc: posters.hakki, alt: 'Приключения крошки Хакки', ageValue: age('6+') },
        ],
      },
    ],
    timeLimit: 'не больше 2 часов в день',
  },
};

export default function KidsProfileScreen() {
  const [activeId, setActiveId] = React.useState<ChildId>('masha');
  const [timeLimits, setTimeLimits] = React.useState<Record<ChildId, boolean>>({ masha: true, artem: false });

  const child = children.find((c) => c.id === activeId) ?? children[0];
  const data = content[activeId];

  return (
    <>
      <Sticky side="top">
        <Navbar
          showStatusBar
          account={{
            title: child.name,
            letter: child.letter,
            language: 'РУ',
            languageImageSrc: '/api/v0/assets/by-global-id/gid_asset_8ae7a103e3194b8dbbf778a2d68bf381/content',
            unread: false,
          }}
        />
      </Sticky>

      <Section spacingTop={2} spacingBottom={2}>
        <div className="flex items-start gap-4 overflow-x-auto" role="radiogroup" aria-label="Выбор ребёнка">
          {children.map((c) => (
            <div key={c.id} className="flex shrink-0 flex-col items-center gap-2">
              <AvatarPillar
                shape="circle"
                size={72}
                selectionMode="single"
                selected={c.id === activeId}
                imageSrc={c.avatar}
                letter={c.letter}
                title={c.name}
                value={c.id}
                onClick={() => setActiveId(c.id)}
              />
              <AgeBadge age={c.age} />
            </div>
          ))}
          <div className="flex shrink-0 flex-col items-center gap-2">
            <AvatarPillar shape="circle" size={72} letter="+" title="Добавить" value="add" />
          </div>
        </div>
      </Section>

      <CellGroup spacingTop={1}>
        <Cell
          title={data.greeting}
          subtitle={data.subtitle}
          iconSize={32}
          leftSideType="avatar"
          leftSide={<Avatar size="lugano" imageSrc={child.avatar} letter={child.letter} alt={child.name} fallbackImageSrc="" />}
          trailingView={<AgeBadge age={child.age} />}
          actionType="empty"
        />
      </CellGroup>

      <ContinueWatching variant="default"
        key={`cw-${activeId}`}
        header="Смотрим дальше"
        spacingTop={3}
        spacingBottom={6}
        items={data.continueItems}
      />

      {data.shelves.map((shelf) => (
        <PosterShelf key={`${activeId}-${shelf.header}`} header={shelf.header} spacingBottom={6} posters={shelf.posters} />
      ))}

      <QuickActionGrid>
        <QuickActionPlank
          title={activeId === 'masha' ? 'Любимые мультики' : 'Избранное'}
          subtitle={activeId === 'masha' ? 'всё, что ты отметила' : 'всё, что ты отметил'}
          assetType="vector"
          icon={<DefaultIcon name="favorite" size={32} color="currentColor" className="text-icon-base-tertiary" />}
        />
        <QuickActionPlank
          title="Скачанное"
          subtitle="смотреть без интернета"
          assetType="vector"
          icon={<DefaultIcon name="download" size={32} color="currentColor" className="text-icon-base-tertiary" />}
        />
        <QuickActionPlank
          title="Настройка рекомендаций"
          subtitle="рассказать, что нравится"
          assetType="vector"
          icon={<DefaultIcon name="similar" size={32} color="currentColor" className="text-icon-base-tertiary" />}
        />
      </QuickActionGrid>

      <CellGroup title={`Настройки профиля: ${child.name}`}>
        <Cell
          title="Профиль ребёнка"
          subtitle="имя, аватарка, дата рождения"
          iconSize={32}
          leftSideType="avatar"
          leftSide={<Avatar size="lugano" imageSrc={child.avatar} letter={child.letter} alt={child.name} fallbackImageSrc="" />}
          hasDivider
        />
        <Cell
          title="Возрастное ограничение"
          meta={child.age}
          iconSize={20}
          leftSide={<GenreIcon name="kids" size={24} />}
          hasDivider
        />
        <Cell
          title="Время просмотра"
          subtitle={data.timeLimit}
          iconSize={20}
          leftSide={<DefaultIcon name="clock" size={20} />}
          actionType="switcher"
          checked={timeLimits[activeId]}
          onCheckedChange={(v: boolean) => setTimeLimits((prev) => ({ ...prev, [activeId]: v }))}
          hasDivider
        />
        <Cell
          title="PIN-код для выхода"
          subtitle="нужен, чтобы покинуть детский профиль"
          iconSize={20}
          leftSide={<DefaultIcon name="lock" size={20} />}
          hasDivider
        />
        <Cell
          title="Редактировать профиль"
          iconSize={20}
          leftSide={<DefaultIcon name="user_kid" size={20} />}
        />
      </CellGroup>

      <CellGroup spacingBottom={1}>
        <Cell
          title="Выйти из детского профиля"
          subtitle="потребуется PIN-код"
          iconSize={20}
          leftSide={<DefaultIcon name="exit" size={20} />}
          actionType="empty"
        />
      </CellGroup>

      <Sticky side="bottom">
        <TabBarApp activeIndex={4} />
      </Sticky>
    </>
  );
}
