import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { StatusBar } from '@ds/components/StatusBar';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { PromoSlider } from '@ds/components/PromoSlider';
import { Section } from '@ds/components/Section';
import { PromoCard } from '@ds/components/PromoCard';
import { PosterShelf } from '@ds/components/PosterShelf';
import { TabBarApp } from '@ds/components/TabBarApp';

function KinoAfishaScreen() {
  const [category, setCategory] = useState(0);
  const labels = ['Афиша', 'Премьеры', 'Скоро', 'Детям'];

  return (
    <>
      <Sticky side="top" zIndex={20}>
        <StatusBar layout="compact" surface="transparent" />
      </Sticky>

      <CategoryTabs
        variant="feed"
        spacingTop={4}
        spacingBottom={2}
        items={labels.map((label, index) => ({
          label,
          status: index === category ? 'selected' : 'idle',
          showIcon: false,
        }))}
        onItemClick={setCategory}
      />

      <PromoSlider
        slides={[
          {
            id: 'ognennyi-rubezh',
            image: '/api/v0/assets/by-global-id/gid_asset_e6625e9b731d46ef8777611e32ae2c3a/content',
            logo: '',
            title: 'Огненный рубеж',
            synopsis: 'Одинокий солдат идёт сквозь пламя и пыль, чтобы вывести своих из окружения',
            link: '#',
            badge: 'Премьера в кино',
            buttonText: 'Купить билет',
          },
          {
            id: 'na-krayu-sveta',
            image: '/api/v0/assets/by-global-id/gid_asset_486f83842df54b96894a33058fea4040/content',
            logo: '',
            title: 'На краю света',
            synopsis: 'Приключенческая драма о людях, которые решаются отправиться туда, где кончаются карты',
            link: '#',
            badge: 'Премьера в кино',
            buttonText: 'Купить билет',
          },
          {
            id: 'tikhiy-gorod',
            image: '/api/v0/assets/by-global-id/gid_asset_9070fb2c222846e98db6ca615ae3c561/content',
            logo: '',
            title: 'Тихий город',
            synopsis: 'Загадочное исчезновение заставляет жителей маленького города вспомнить старые тайны',
            link: '#',
            badge: 'Скоро в кино',
            buttonText: 'Смотреть трейлер',
          },
        ]}
      />

      <Section sidePadding="None" spacingTop={8} spacingBottom={8} gap="None">
        <PromoCard
          title="Платите картой Finom — Иви на 50% дешевле"
          imageSrc="/api/v0/assets/by-global-id/gid_asset_31dd399bfb59435ba6dfcb4dbecadfdd/content"
          badgeText="РЕКЛАМА · FINOM"
          text="Бизнес-карта Finom: скидка 50% на подписку Иви на первый месяц или год"
          actionTitle="Получить скидку"
          href="./finom_ivi_offer"
        />
      </Section>

      <PosterShelf
        header="Сейчас в кино"
        spacingBottom={10}
        posters={[
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_cd412f3d6c6c4c39beaa46bc7d0adc5a/content', alt: 'По-братски', ageValue: '12+' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_0b0d71f8cae84cbcba1abb36737877cc/content', alt: 'Домовёнок Кузя', ageValue: '6+' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_5f69e4166aa44fef9591737f6e0b25fb/content', alt: 'Жёлтый глаз тигра', ageValue: '16+' },
          { imageSrc: '/api/v0/assets/by-global-id/gid_asset_13bd20bbeb764cf3854e8f88da9abfb2/content', alt: 'Человек в смокинге', ageValue: '16+' },
        ]}
      />

      <Sticky side="bottom" zIndex={10}>
        <TabBarApp activeIndex={0} />
      </Sticky>
    </>
  );
}

export { KinoAfishaScreen };
