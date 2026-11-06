import React from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { FeedPostCard } from '@ds/components/FeedPostCard';
import { PromoCard } from '@ds/components/PromoCard';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Accordion } from '@ds/components/Accordion';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Button } from "@ds/components/Button";

export default function MushroomsScreen() {
  const [category, setCategory] = React.useState(0);
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  const assets = {
    chernobyl: '/api/v0/assets/by-global-id/gid_asset_63d2ddf37a0348a5a96ed1e79a8defdd/content',
    masha: '/api/v0/assets/by-global-id/gid_asset_94183c2b9e5d44ba8181a5f5489ac8b8/content',
    lastOfUs2: '/api/v0/assets/by-global-id/gid_asset_ccefef3906b94daa93439105f78e0c1c/content',
    lastOfUs3: '/api/v0/assets/by-global-id/gid_asset_e38ad211502f49a8b664fd3e95bcc92a/content',
  };

  const faq = [
    {
      title: 'Как отличить съедобный гриб от ядовитого?',
      description:
        'Смотрите на шляпку, пластинки, кольцо на ножке и цвет мякоти на срезе. Если есть хоть малейшее сомнение — не берите гриб. В документальном цикле «Тайная жизнь грибов» миколог разбирает самых опасных двойников.',
    },
    {
      title: 'Когда начинается грибной сезон?',
      description:
        'Первые сморчки и строчки появляются в апреле–мае, летние подберёзовики и лисички — в июле, а самый урожайный период для белых и опят приходится на конец августа и сентябрь.',
    },
    {
      title: 'Что взять с собой на тихую охоту?',
      description:
        'Плетёную корзину, небольшой нож, удобную непромокаемую обувь, воду и заряженный телефон. Перед выходом скачайте аудиокнигу — в лесу связь бывает не всегда.',
    },
  ];

  return (
    <>
      <Sticky side="top" zIndex={20}>
        <StatusBar layout="compact" surface="transparent" />
      </Sticky>

      <Navbar
        titleSize="pageLarge"
        surface="transparent"
        showStatusBar={false}
        showBackButton={false}
        showExtraButton={false}
        showCloseButton={false}
        showTitle
        title="Грибы"
        spacingBottom={2}
      />

      <CategoryTabs
        variant="feed"
        spacingTop={2}
        spacingBottom={6}
        items={['Всё', 'Документальные', 'Фильмы', 'Сказки', 'Аудио'].map((label, index) => ({
          label,
          status: index === category ? 'selected' : 'idle',
          showIcon: false,
        }))}
        onItemClick={setCategory}
      />

      <Section sidePadding="None" spacingBottom={10} gap="None">
        <Button style="primary" size={48} label="Продолжить"/>
        <PromoCard
          variant="editorial"
          title="Тихая охота"
          badgeText="ПОДБОРКА РЕДАКЦИИ"
          text="Фильмы, документальное кино и аудиокниги о грибах: от осенних прогулок с корзиной до тайн мицелия, который связывает весь лес"
        />
      </Section>

      <FeedPostCard
        title="Зона. Грибы, которые едят радиацию"
        imageSrc={assets.chernobyl}
        loading="eager"
        age="12+"
        text="Учёные отправляются в Чернобыльскую зону, чтобы изучить чёрную плесень, растущую на стенах реактора и питающуюся излучением"
        metric={{ kind: 'rating', text: '8,1' }}
        metadata={['документальный, научный', '1 ч 32 мин']}
      />

      <FeedPostCard
        title="Тайная жизнь грибов"
        age="6+"
        text="Миколог рассказывает, как грибница общается с деревьями, почему лисички не бывают червивыми и сколько лет может жить один гриб"
        metric={{ kind: 'editorial', text: 'выбор Иви' }}
        metadata={['документальный, познавательный', '1 сезон']}
      />

      <FeedPostCard
        title="Маша и Медведь: Грибной дождик"
        imageSrc={assets.masha}
        age="0+"
        text="Маша отправляется в лес за грибами, но вместо корзины подосиновиков находит целое приключение. Медведю снова придётся её выручать"
        metric={{ kind: 'feature', icon: 'balloon', text: '8,7 • для всей семьи' }}
        metadata={['сказочный, семейный', '7 мин']}
      />

      <PosterShelf
        variant="default"
        header="Фильмы про грибы"
        spacingBottom={10}
        posters={[
          { imageSrc: assets.lastOfUs2, alt: 'Одни из нас' },
          { imageSrc: assets.lastOfUs3, alt: 'Одни из нас. Кордицепс' },
          { imageSrc: '', alt: 'Грибной сезон' },
          { imageSrc: '', alt: 'Лесник' },
        ]}
      />

      <FeedPostCard
        title="Одни из нас"
        age="18+"
        text="Грибок кордицепс превратил большую часть человечества в заражённых. Контрабандист Джоэл должен провести девочку Элли через разрушенную Америку"
        metric={{ kind: 'viewers', text: '21К сейчас смотрят' }}
        metadata={['фантастика, драма', '2 сезона']}
      />

      <PosterShelf
        variant="audio"
        header="Аудиокниги о лесе и грибах"
        spacingBottom={10}
        posters={[{ imageSrc: "/api/v0/assets/scopes/base/01b9ff31-7b1dd31e-ivi-ios-2.0/by-global-id/gid_asset_58055c19fc6044c19745290da590c66d/content", title: "Мерлин Шелдрейк", duration: "9 ч. 12 мин", textBadgeText: "эксклюзив", textBadgeVariant: "hanoi", rankImageSrc: "/api/v0/assets/scopes/base/01b9ff31-7b1dd31e-ivi-ios-2.0/by-global-id/gid_asset_22fbd77a8a7c4e16843f1d74643062e2/content" }, { imageSrc: "", title: "Владимир Солоухин", duration: "3 ч. 40 мин" }, { imageSrc: "", title: "Пётр Вольский", duration: "6 ч. 05 мин" }]}
      />

      <Section spacingBottom={10} gap="Small">
        {faq.map((item, index) => (
          <Accordion
            key={item.title}
            title={item.title}
            description={item.description}
            open={openFaq === index}
            onOpenChange={(open) => setOpenFaq(open ? index : null)}
          />
        ))}
      </Section>

      <Sticky side="bottom" zIndex={10}>
        <TabBarApp variant="default" activeIndex={0} hrefs={['./home', './search', undefined, './my', './profile_new']} />
      </Sticky>
    </>
  );
}
