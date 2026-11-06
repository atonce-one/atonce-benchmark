import React, { useState } from 'react';
import type { ComponentProps } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { SubscriptionPlanPicker } from '@ds/components/SubscriptionPlanPicker';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { PosterShelf } from '@ds/components/PosterShelf';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

const NB = '\u00A0';

const PARADISO = '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content';
const PARASITE = '/api/v0/assets/by-global-id/gid_asset_bf67a249c2244930b454266537f49253/content';
const OLDBOY = '/api/v0/assets/by-global-id/gid_asset_41a48446df7f43e2a68b00d75d570a72/content';
const POOR_THINGS = '/api/v0/assets/by-global-id/gid_asset_5bf2553c56e24cc4bbda541d405524b8/content';
const LE_TROU = '/api/v0/assets/by-global-id/gid_asset_56586c3a3db64647963431312e5626e7/content';
const BRIGHTER_SUMMER = '/api/v0/assets/by-global-id/gid_asset_639668b6b402449fa5b8361224abe67f/content';
const HIGH_AND_LOW = '/api/v0/assets/by-global-id/gid_asset_a92f837c07bc464285460eb0cbbd4c1c/content';
const PERFECT_BLUE = '/api/v0/assets/by-global-id/gid_asset_5eb9a322931d4fccaf4ef060eaa00c7b/content';
const ANORA = '/api/v0/assets/by-global-id/gid_asset_fa7dd4d961e5436284097cf3c15dd776/content';
const SUNSET_BOULEVARD = '/api/v0/assets/by-global-id/gid_asset_07428f912e1e4116a6c04448cf795e63/content';
const REAR_WINDOW = '/api/v0/assets/by-global-id/gid_asset_748c6a6a9352488b80cde44ac0bcef2f/content';
const LIFE_IS_BEAUTIFUL = '/api/v0/assets/by-global-id/gid_asset_fc558fb5700c4a6ebc1c750364bcc07d/content';

function FinomArthouseOffer() {
  const [plan, setPlan] = useState('month');

  const heroPosters: ComponentProps<typeof SubscriptionHero>['posters'] = [
    { imageSrc: PARASITE, alt: 'Паразиты' },
    { imageSrc: OLDBOY, alt: 'Олдбой' },
    { imageSrc: PARADISO, alt: `Новый кинотеатр «Парадизо»` },
    { imageSrc: POOR_THINGS, alt: 'Бедные-несчастные' },
    { imageSrc: LE_TROU, alt: 'Дыра' },
  ];

  const plans: ComponentProps<typeof SubscriptionPlanPicker>['plans'] = [
    {
      id: 'month',
      price: `199${NB}₽`,
      meta: 'в месяц',
      subtitle: `вместо 399${NB}₽`,
      style: 'sale',
      statusText: 'скидка 50%',
      hasInfoBadge: false,
      actionText: `Оплатить 199${NB}₽ картой Finom`,
    },
    {
      id: 'year',
      price: `1${NB}495${NB}₽`,
      meta: 'в год',
      subtitle: `вместо 2${NB}990${NB}₽`,
      style: 'sale',
      statusText: 'скидка 50%',
      hasInfoBadge: false,
      actionText: `Оплатить 1${NB}495${NB}₽ картой Finom`,
    },
  ];

  const shelfPosters: ComponentProps<typeof PosterShelf>['posters'] = [
    { imageSrc: BRIGHTER_SUMMER, alt: 'Яркий летний день' },
    { imageSrc: HIGH_AND_LOW, alt: 'Рай и ад' },
    { imageSrc: PERFECT_BLUE, alt: 'Идеальная грусть' },
    { imageSrc: ANORA, alt: 'Анора' },
    { imageSrc: SUNSET_BOULEVARD, alt: 'Бульвар Сансет' },
    { imageSrc: REAR_WINDOW, alt: 'Окно во двор' },
    { imageSrc: LIFE_IS_BEAUTIFUL, alt: 'Жизнь прекрасна' },
  ];

  return <>
    <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
      <Navbar showStatusBar surface="transparent" onBackClick={() => window.history.back()} />
    </Sticky>
    <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
      <SubscriptionHero title={`Иви${NB}× Finom`} posters={heroPosters} showLogo={false} />
      <Section sidePadding="None" spacingTop={5} spacingBottom={12} gap="None">
        <SubscriptionPlanPicker
          plans={plans}
          value={plan}
          onChange={setPlan}
          onContinue={() => { window.location.hash = 'finom_arthouse_success'; }}
          paymentText={`Finom${NB}··· 2048`}
        />
      </Section>
      <Section sidePadding="Default" spacingTop={2} spacingBottom={0} gap="Joined">
        <CellGroup density="default" spacingTop={0} spacingBottom={0}>
          <Cell title={`Скидка 50% с${NB}картой Finom`} subtitle={`199${NB}₽ в месяц вместо 399${NB}₽`}
            iconSize={20} leftSide={<AdvantageIcon name="cup" size={20} />} actionType="empty" hasDivider />
          <Cell title="Арт-хаус коллекция" subtitle={`Эксклюзив для клиентов Finom`}
            iconSize={20} leftSide={<AdvantageIcon name="exclusive" size={20} />} actionType="empty" hasDivider />
          <Cell title="Без рекламы" subtitle={`Фильмы и${NB}сериалы без${NB}перерывов`}
            iconSize={20} leftSide={<AdvantageIcon name="no_ads" size={20} />} actionType="empty" />
        </CellGroup>
      </Section>
      <Section sidePadding="None" spacingTop={12} spacingBottom={12} gap="None">
        <PosterShelf variant="subscription" header="Арт-хаус коллекция" spacingTop={2} spacingBottom={0}
          posters={shelfPosters} showSeeAll />
      </Section>
    </Section>
    <Sticky side="bottom"><TabBarApp variant="indicatorOnly" /></Sticky>
  </>;
}

export { FinomArthouseOffer };
