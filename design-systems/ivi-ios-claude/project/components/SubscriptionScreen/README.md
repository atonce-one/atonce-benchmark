A screen of the product, composed from this system's components: `subscription.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { useState } from 'react';
import type { ComponentProps } from 'react';
import { Navbar } from './components/Navbar';
import { Section } from './components/Section';
import { SubscriptionHero } from './components/SubscriptionHero';
import { SubscriptionPlanPicker } from './components/SubscriptionPlanPicker';
import { CellGroup } from './components/CellGroup';
import { Cell } from './components/Cell';
import { Button } from './components/Button';
import { SubscriptionBadge } from './components/SubscriptionBadge';
import { AdvantageIcon } from './components/AdvantageIcon';
import { GenreIcon } from './components/GenreIcon';
import { OtherIcon } from './components/OtherIcon';
import { PaymentIcon } from './components/PaymentIcon';
import { ListIcon } from './components/ListIcon';
import { DefaultIcon } from './components/DefaultIcon';
import { PosterShelf } from './components/PosterShelf';
import { CategoryTabs } from './components/CategoryTabs';
import { MoreSubscriptions } from './components/MoreSubscriptions';
import { TabBarApp } from './components/TabBarApp';
import { Sticky } from './components/Sticky';

/**
 * ## Page: Subscription
 *
 * Subscription management, Figma acROPKos5TA9fsRepCSPqw / 13:15408.
 * Composes DS components only. Plan and category selection are preview state.
 * Payment, cancellation and navigation require host callbacks; this page performs no transactions.
 * Hero artwork and all posters use stable Asset Manager URLs.
 * Transparent Navbar/StatusBar are pinned together over the hero without a top spacer.
 * The bottom system indicator uses the transparent TabBarApp indicatorOnly variation.
 */
export function SubscriptionScreen() {
  const [plan, setPlan] = useState('month');
  const [category, setCategory] = useState(0);
  const heroPosters = [
    {imageSrc:'/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-1.png',alt:''},
    {imageSrc:'/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-2.png',alt:''},
    {imageSrc:'/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-3.png',alt:'Первый отдел'},
    {imageSrc:'/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-4.png',alt:''},
    {imageSrc:'/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-5.png',alt:''}
  ];
  const plans: ComponentProps<typeof SubscriptionPlanPicker>['plans'] = [
    {id:'month',price:'399 ₽',meta:'в месяц',subtitle:'продлится 30 ноября',style:'success',statusText:'активна',actionText:'Продлить за 399 ₽ на месяц'},
    {id:'year',price:'249 ₽',meta:'в месяц',subtitle:'при оплате\n2990 ₽ ежегодно',style:'sale',statusText:'скидка 25%',hasInfoBadge:false,actionText:'Продлить за 2 990 ₽ на год'},
    {id:'alternative',price:'299 ₽',meta:'в месяц',subtitle:'при оплате\n2990 ₽ ежегодно',style:'sale',statusText:'скидка 25%',hasInfoBadge:false,actionText:'Продлить за 2 990 ₽ на год'}
  ];
  const newPosters = [
    {imageSrc:'/asset-manager/ivi/ios/files/images/subscription-new/subscription-new-1.png',alt:'Далёкий город 2'},
    {imageSrc:'/asset-manager/ivi/ios/files/images/subscription-new/subscription-new-2.png',alt:'Партизаны'},
    {imageSrc:'/asset-manager/ivi/ios/files/images/subscription-new/subscription-new-3.png',alt:''},
    {imageSrc:'/asset-manager/ivi/ios/files/images/subscription-new/subscription-new-4.png',alt:''}
  ];
  const offers: ComponentProps<typeof MoreSubscriptions>['promoCards'] = [
    {title:'Яндекс Плюс',brand:'yandexPlus',subtitle:'Российские эксклюзивные сериалы и фильмы, дорамы и аниме, постсоветское кино, а также голливудские хиты прошлых лет',buttonText:'449 ₽ в месяц',buttonSize:24,
      posters:[{imageSrc:'/asset-manager/ivi/ios/files/images/subscription-offers/yandex-plus-1.png',alt:'Камбэк'},{imageSrc:'/asset-manager/ivi/ios/files/images/subscription-offers/yandex-plus-2.png',alt:''},{imageSrc:'/asset-manager/ivi/ios/files/images/subscription-offers/yandex-plus-3.png',alt:''}]},
    {title:'START',brand:'start',subscriptionLogo:<SubscriptionBadge brand="start" imageSrc="/asset-manager/ivi/ios/files/images/start-full-color.svg.svg" size="zellu" />,subtitle:'Оригинальные глянцевые драмы, комедии, детский и семейный контент российского производства последних лет',buttonText:'от 249 ₽ в месяц',buttonSize:24,
      posters:[{imageSrc:'/asset-manager/ivi/ios/files/images/subscription-offers/start-1.png',alt:''},{imageSrc:'/asset-manager/ivi/ios/files/images/subscription-offers/start-2.png',alt:''},{imageSrc:'/asset-manager/ivi/ios/files/images/subscription-offers/start-3.png',alt:''}]},
    {title:'Amediateka',brand:'amediateka',subtitle:'Легендарные фильмы и сериалы со всего мира, уже ставшие классикой. Премиальный зарубежный контент недоступный в других подписках.',buttonText:'699 ₽ в месяц',buttonSize:24,
      subscriptionLogo:<SubscriptionBadge brand="amediateka" imageSrc="/asset-manager/ivi/ios/files/images/amediateka-full-color.svg.svg" size="zellu" />,
      posters:[{imageSrc:'/asset-manager/ivi/ios/files/images/subscription-offers/amediateka-1.png',alt:''},{imageSrc:'/asset-manager/ivi/ios/files/images/subscription-offers/amediateka-2.png',alt:''},{imageSrc:'/asset-manager/ivi/ios/files/images/subscription-offers/amediateka-3.png',alt:''}]}
  ];
  return <>
    <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
      <Navbar showStatusBar surface="transparent" onBackClick={() => window.history.back()} />
    </Sticky>
    <Section background="Primary" sidePadding="None" spacingBottom={0} gap="None">
    <SubscriptionHero posters={heroPosters} artworkMode="figmaFan" glowImageSrc="/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-glow.png" />
    <Section sidePadding="None" spacingTop={5} spacingBottom={12} gap="None">
      <SubscriptionPlanPicker plans={plans} value={plan} onChange={setPlan} paymentText="Сбер ··· 4790" />
    </Section>
    <Section sidePadding="None" spacingTop={2} spacingBottom={0} gap="Joined">
      <CellGroup density="subscription" spacingBottom={0} footerInset="text"
        footer={<Button size={32} style="lightOverlay" label="А что ещё доступно?" />}>
        <Cell title="Тысячи фильмов и сериалов"
          subtitle="Российские и турецкие сериалы, шоу, мультфильмы, дорамы и аниме, а так же классика мирового кино"
          subtitleLines="two" iconSize={20} leftSide={<AdvantageIcon name="movies" size={20} />} hasDivider />
        <Cell title="Эксклюзивный контент" subtitle="Можно посмотреть только на Иви"
          iconSize={20} leftSide={<AdvantageIcon name="exclusive" size={20} />} />
      </CellGroup>
      <CellGroup density="subscription" title="Недоступно" titlePlacement="inside" titleTone="error" spacingBottom={0}>
        <Cell title="Культовые сериалы от HBO" iconSize={20} leftSide={<AdvantageIcon name="exclusive" size={20} />} hasDivider />
        <Cell title="Музыка и книги" iconSize={20} leftSide={<GenreIcon name="music" size={24} />} />
      </CellGroup>
      <CellGroup density="subscription" appearance="outlined" spacingBottom={0}>
        <Cell title="Культовое зарубежное кино с Амедиатекой"
          subtitle="Премиальный зарубежный контент недоступный в других подписках"
          leftSide={<SubscriptionBadge brand="amediateka" style="azom" size="okita" />}
          promoText="7 дней бесплатно" promoNote="потом 699 ₽ в мес" actionType="buttonDown"
          buttonText="Подключить бесплатно" hasDivider />
        <Cell title="Безлимитный Иви × МегаФон" subtitle="Смотри Иви без расходов на мобильный интернет"
          leftSide={<OtherIcon name="sim_megafon" size={32} />} promoText="опция" promoNote="100 ₽ в мес" promoIcon={null}
          actionType="buttonDown" buttonText="Подключить" />
      </CellGroup>
    </Section>
    <Section sidePadding="None" spacingTop={12} spacingBottom={0} gap="None">
      <PosterShelf variant="subscription" header="Новое в подписке" spacingTop={2} spacingBottom={0} posters={newPosters} showSeeAll
        filters={<CategoryTabs variant="subscription" items={['Сериалы','Фильмы','Мини-драмы','Детям'].map((label,index) => ({label,status:index === category ? 'selected':'idle',showIcon:false}))} onItemClick={setCategory} />} />
    </Section>
    <Section sidePadding="None" spacingTop={12} spacingBottom={0} gap="None">
      <MoreSubscriptions layout="carousel" header="Тут ещё много интересного" subheader="" promoCards={offers} spacingTop={2} spacingBottom={0} />
    </Section>
    <Section sidePadding="None" spacingTop={12} spacingBottom={0} gap="None">
      <CellGroup density="subscription" spacingTop={2} spacingBottom={0}>
        <Cell title="Сбер ··· 4790" subtitle="Способы оплаты" iconSize={20} leftSide={<PaymentIcon name="card" size={20} />} hasDivider />
        <Cell title="История списаний" iconSize={20} leftSide={<ListIcon name="invoice" size={20} />} hasDivider />
        <Cell title="Выйти из подписки" iconSize={20} leftSide={<DefaultIcon name="exit" size={20} />} />
      </CellGroup>
    </Section>
  </Section>
    <Sticky side="bottom"><TabBarApp variant="indicatorOnly" /></Sticky>
  </>;
}
```
