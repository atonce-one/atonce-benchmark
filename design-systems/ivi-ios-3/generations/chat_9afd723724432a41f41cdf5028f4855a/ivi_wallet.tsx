import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Button } from '@ds/components/Button';
import { TextBadge } from '@ds/components/TextBadge';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { ListIcon } from '@ds/components/ListIcon';
import { PosterShelf } from '@ds/components/PosterShelf';
import { PromoCard } from '@ds/components/PromoCard';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Ivi Wallet
 * Главная Иви Кошелька: баланс в рублях и лирах, пополнение, промо скидки 10% при оплате
 * в лирах, новинки и фильмы, которые можно купить из кошелька, способы пополнения
 * и история операций.
 */
export default function IviWalletScreen() {
  const [activeTab, setActiveTab] = useState(4);
  const assets = {
    surgeonBackground: '/api/v0/assets/by-global-id/gid_asset_81cff04bda034b85822138e8ce920a30/content',
    surgeonLogo: '/api/v0/assets/by-global-id/gid_asset_98944f28cc4649f99baec4efffc38d0c/content',
  };
  return (
    <>
      <Sticky side="top">
        <Navbar showStatusBar showBackButton onBackClick={() => window.history.back()} />
      </Sticky>

      <Section spacingBottom={4}>
        <BlockHeader header="УПЯЧКА!!!!!!!!!!!!!!" size="page" />
      </Section>

      <Navbar size="large" style="trugu" titleSize="pageLarge" title="Кошелёк"
        showTitle showBackButton={false} spacingTop={0} spacingBottom={6} />

      <Section gap="Medium" spacingBottom={6}>
        <BlockHeader header="1 250 ₽" subheader="Баланс Иви Кошелька" size="page" />
        <CellGroup appearance="plate" sidePadding="None" spacingTop={0} spacingBottom={0}>
          <Cell size="regular" style="transparent" title="450 ₺" subtitle="Баланс в лирах"
            subtitlePosition="above" leftSideType="icon" iconSize={20}
            leftSide={<ListIcon name="invoice_lira" size={20} />} actionType="empty" />
        </CellGroup>
        <Button label="Пополнить" style="primary" size={48} fullWidth />
        <Button label="Оплатить" style="secondaryOverlay" size={48} fullWidth />
      </Section>

      <Section spacingBottom={6}>
        <CellGroup appearance="outlined" sidePadding="None" spacingTop={0} spacingBottom={0}>
          <Cell size="regular" style="transparent" title="−10% при оплате в лирах"
            subtitle="Скидка на подписку и покупки применится автоматически"
            subtitleLines="two" leftSideType="icon" iconSize={20}
            leftSide={<PaymentIcon name="discount" size={20} />}
            promoText="Скидка 10%" promoVariant="beirut" promoLinePosition="above"
            actionType="empty"
            trailingView={<TextBadge label="Новинка" variant="beirut" size="small" />} />
        </CellGroup>
      </Section>

      <PosterShelf
        header="Новинки со скидкой в лирах"
        spacingBottom={6}
        posters={[
          { imageSrc: '/asset-manager/ivi/ios/files/posters/parasite_2019.jpg', ageValue: '18+', textBadgeText: 'Новинка', textBadgeVariant: 'hanoi' },
          { imageSrc: '/asset-manager/ivi/ios/files/posters/inception_2010.jpg', ageValue: '16+', textBadgeText: 'Новинка', textBadgeVariant: 'hanoi' },
          { imageSrc: '/asset-manager/ivi/ios/files/posters/whiplash_2014.jpg', ageValue: '18+' },
          { imageSrc: '/asset-manager/ivi/ios/files/posters/spirited_away_2001.jpg', ageValue: '6+' },
        ]}
      />

      <Section sidePadding="None" spacingBottom={6} gap="None">
        <PromoCard
          title="Хирург"
          imageSrc={assets.surgeonBackground}
          logoSrc={assets.surgeonLogo}
          badgeText="НОВИНКА ИВИ"
          text="Как гений-хирург связан с чёрным рынком органов и убийством журналистки? Триллер с Сергеем Гилёвым"
        />
      </Section>

      <PosterShelf
        header="Фильмы, которые можно купить"
        spacingBottom={6}
        posters={[
          { imageSrc: '/asset-manager/ivi/ios/files/posters/the_shawshank_redemption_1994.jpg', ageValue: '16+', textBadgeText: 'Выбор Иви', textBadgeVariant: 'hanoi' },
          { imageSrc: '/asset-manager/ivi/ios/files/posters/whiplash_2014.jpg', ageValue: '18+' },
          { imageSrc: '/asset-manager/ivi/ios/files/posters/inception_2010.jpg', ageValue: '16+' },
          { imageSrc: '/asset-manager/ivi/ios/files/posters/spirited_away_2001.jpg', ageValue: '6+' },
          { imageSrc: '/asset-manager/ivi/ios/files/posters/parasite_2019.jpg', ageValue: '18+' },
        ]}
      />

      <Section gap="Medium" spacingBottom={6}>
        <BlockHeader header="Способы пополнения" size="section" />
        <CellGroup appearance="plate" sidePadding="None" spacingTop={0} spacingBottom={0}>
          <Cell size="regular" style="primary" title="Apple Pay" subtitle="Быстрое пополнение"
            leftSideType="icon" iconSize={20} leftSide={<PaymentIcon name="payment" size={20} />}
            actionType="shevron" hasDivider />
          <Cell size="regular" style="primary" title="Google Pay" subtitle="Быстрое пополнение"
            leftSideType="icon" iconSize={20} leftSide={<PaymentIcon name="payment" size={20} />}
            actionType="shevron" hasDivider />
          <Cell size="regular" style="primary" title="Банковская карта ··· 4790" subtitle="Основная"
            leftSideType="icon" iconSize={20} leftSide={<PaymentIcon name="card" size={20} />}
            actionType="shevron" hasDivider />
          <Cell size="regular" style="primary" title="Добавить карту"
            leftSideType="icon" iconSize={20} leftSide={<PaymentIcon name="card_add" size={20} />}
            actionType="shevron" />
        </CellGroup>
      </Section>

      <Section gap="Medium" spacingBottom={6}>
        <BlockHeader header="История операций" size="section" arrowMode="outsideTitle" />
        <CellGroup appearance="plate" sidePadding="None" spacingTop={0} spacingBottom={0}>
          <Cell size="regular" style="primary" title="Пополнение через Apple Pay"
            subtitle="Сегодня, 14:32" leftSideType="icon" iconSize={20}
            leftSide={<PaymentIcon name="history" size={20} />} meta="+1 000 ₽"
            actionType="empty" hasDivider />
          <Cell size="regular" style="primary" title="Подписка Иви на месяц"
            subtitle="12 марта · оплата в лирах" leftSideType="icon" iconSize={20}
            leftSide={<ListIcon name="invoice_lira" size={20} />} meta="−405 ₺"
            promoText="Скидка 10%" promoVariant="beirut" promoLinePosition="beforeSubtitle"
            actionType="empty" hasDivider />
          <Cell size="regular" style="primary" title="Пополнение картой ··· 4790"
            subtitle="9 марта, 19:05" leftSideType="icon" iconSize={20}
            leftSide={<PaymentIcon name="card" size={20} />} meta="+500 ₽"
            actionType="empty" hasDivider />
          <Cell size="regular" style="primary" title="Пополнение через Google Pay"
            subtitle="2 марта, 10:47" leftSideType="icon" iconSize={20}
            leftSide={<PaymentIcon name="history" size={20} />} meta="+300 ₽"
            actionType="empty" />
        </CellGroup>
      </Section>

      <Section spacingBottom={6}>
        <Cell size="medium" style="transparent" title="Платежи защищены"
          subtitle="Данные карт хранятся в зашифрованном виде"
          leftSideType="icon" iconSize={20} leftSide={<PaymentIcon name="security" size={20} />}
          actionType="empty" />
      </Section>

      <Sticky side="bottom">
        <TabBarApp activeIndex={activeTab} onItemClick={setActiveTab} showGradient />
      </Sticky>
    </>
  );
}

export { IviWalletScreen };
