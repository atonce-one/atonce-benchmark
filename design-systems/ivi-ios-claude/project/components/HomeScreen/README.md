A screen of the product, composed from this system's components: `home.tsx` in the base. Start from it for a screen of the same kind, and take the component order, the props and how full the screen is from its source.

## Source

```tsx
import { useState } from 'react';
import { StatusBar } from './components/StatusBar';
import { Sticky } from './components/Sticky';
import { Section } from './components/Section';
import { CategoryTabs } from './components/CategoryTabs';
import { ContinueWatching } from './components/ContinueWatching';
import { FeedPostCard } from './components/FeedPostCard';
import { PromoCard } from './components/PromoCard';
import { PosterShelf } from './components/PosterShelf';
import { RecommendationFeedback } from './components/RecommendationFeedback';
import { PlayerAndActions } from './components/PlayerAndActions';
import { TabBarApp } from './components/TabBarApp';

/**
 * ## Page: Home
 *
 * Home feed — Figma acROPKos5TA9fsRepCSPqw, node 1:26444.
 * Composition uses canonical DS components only; no page-level layout CSS.
 * All 28 graphics use stable Asset Manager URLs from ivi/ios/files/images/home.
 * Only the optional video source remains empty; its managed poster is shown.
 * Asset mappings are documented in HOME-ASSETS.md.
 * The source design contains sample synopsis/artwork mismatches; its copy is
 * retained here. Favorites, categories and mini-player controls are preview
 * state; content routing, recommendation persistence and audio require a host.
 */
export function HomeScreen() {
  const [category, setCategory] = useState(0);
  const [audioPlaying, setAudioPlaying] = useState(true);
  const assets = {
    leyla: '/asset-manager/ivi/ios/files/images/home/leyla.png',
    intouchables: '/asset-manager/ivi/ios/files/images/home/intouchables.png',
    twoHills: '/asset-manager/ivi/ios/files/images/home/two-hills.png',
    surgeonBackground: '/asset-manager/ivi/ios/files/images/home/surgeon-background.png',
    surgeonLogo: '/asset-manager/ivi/ios/files/images/home/surgeon-logo.png',
    grandma2: '/asset-manager/ivi/ios/files/images/home/grandma-2.png',
    whiteDew: '/asset-manager/ivi/ios/files/images/home/white-dew.png',
    moscow: '/asset-manager/ivi/ios/files/images/home/moscow-does-not-believe-in-tears.png',
    top10Header: '/asset-manager/ivi/ios/files/images/home/top10-heading.svg',
    top10Prophet: '/asset-manager/ivi/ios/files/images/home/top10-prophet.png',
    top10SmallThings: '/asset-manager/ivi/ios/files/images/home/top10-small-things.png',
    top10Rank1: '/asset-manager/ivi/ios/files/images/home/top10-rank-1.svg',
    top10Rank2: '/asset-manager/ivi/ios/files/images/home/top10-rank-2.svg',
    artist: '/asset-manager/ivi/ios/files/images/home/artist.png',
    cage: '/asset-manager/ivi/ios/files/images/home/nicolas-cage.png',
    winterBook1: '/asset-manager/ivi/ios/files/images/home/winter-detective-1.png',
    winterBook2: '/asset-manager/ivi/ios/files/images/home/winter-detective-2.png',
    winterBook3: '/asset-manager/ivi/ios/files/images/home/winter-detective-3.png',
    otherPeoplesMoney: '/asset-manager/ivi/ios/files/images/home/other-peoples-money.png',
    pirogova: '/asset-manager/ivi/ios/files/images/home/pirogova.png',
    calmCollection: '/asset-manager/ivi/ios/files/images/home/audio-calm.png',
    cinemaCollection: '/asset-manager/ivi/ios/files/images/home/audio-cinema.png',
    lastWarrior: '/asset-manager/ivi/ios/files/images/home/last-warrior.png',
    robinHood: '/asset-manager/ivi/ios/files/images/home/robin-hood.png',
    football: '/asset-manager/ivi/ios/files/images/home/cska-spartak.png',
    videoPoster: '/asset-manager/ivi/ios/files/images/home/hello-again-poster.png',
    videoLogo: '/asset-manager/ivi/ios/files/images/home/hello-again-logo.png',
    majorCover: '/asset-manager/ivi/ios/files/images/home/major-audio-cover.png',
    feedVideo: '',
  };

  return <>
    <Sticky side="top" zIndex={20}>
      <StatusBar layout="compact" surface="transparent" />
    </Sticky>

    <CategoryTabs
      variant="feed"
      imageSrc={assets.leyla || undefined}
      spacingTop={4}
      spacingBottom={6}
      items={['Всё', 'Сериалы', 'Фильмы', 'Мини-драмы', 'Мелодрамы'].map((label, index) => ({
        label,
        status: index === category ? 'selected' : 'idle',
        showIcon: false,
      }))}
      onItemClick={setCategory}
    />

    <ContinueWatching
      variant="feed"
      header="Продолжить просмотр"
      spacingBottom={10}
      items={[
        { posterUrl: assets.leyla, title: 'Лейла', subtitle: 'Сезон 1, Серия 11', newLabel: 'New', progress: 28 },
        { posterUrl: assets.intouchables, title: '1+1', subtitle: '2011, Фильмы', newLabel: 'New', progress: 28 },
      ]}
    />

    <FeedPostCard
      title="Два холма"
      imageSrc={assets.twoHills}
      loading="eager"
      age="18+"
      text="После биологической войны погибло почти всё мужское население. Женщины создали новый экологичный мир, полный гармонии"
      metric={{ kind: 'viewers', text: '35К сейчас смотрят' }}
      metadata={['фантастика', '3 сезона']}
    />

    <Section sidePadding="None" spacingBottom={10} gap="None">
      <PromoCard
        title="Хирург"
        imageSrc={assets.surgeonBackground}
        logoSrc={assets.surgeonLogo}
        badgeText="СЕРИАЛ ИВИ"
        text="Как гений-хирург связан с чёрным рынком органов и убийством журналистки? Триллер с Сергеем Гилёвым"
      />
    </Section>

    <FeedPostCard
      title="Бабушка лёгкого поведения 2"
      imageSrc={assets.grandma2}
      age="18+"
      text="Юноша, запертый в странной комнате, должен вести онлайн стримы для невидимой публики, чтобы выжить"
      metric={{ kind: 'viewers', text: '12К сейчас смотрят' }}
      metadata={['комедийный', '1 ч 14 мин']}
    />

    <FeedPostCard
      variant="plate"
      title="Белые росы"
      imageSrc={assets.whiteDew}
      contextLabel="Из избранного"
      onContextClick={() => window.location.assign('./my')}
      text="Папа-врач, сын-участковый и мама из ЖКХ наводят порядок в своём районе. Комедия с Анной Михалковой"
    />

    <FeedPostCard
      title="Москва слезам не верит"
      imageSrc={assets.moscow}
      age="18+"
      text="Психиатр Элизабет вспоминает пациента, работы с которым разрушила её ментальное здоровье и жизнь"
      metric={{ kind: 'rating', text: '8,5' }}
      metadata={['романтичный, вдохновляющий', '2 ч 30 мин']}
    />

    <PosterShelf
      variant="top10"
      header="ТОП-10"
      headerImageSrc={assets.top10Header || undefined}
      spacingBottom={10}
      posters={[
        { imageSrc: assets.top10Prophet, alt: 'Пророк. История Александра Пушкина', rankImageSrc: assets.top10Rank1 },
        { imageSrc: assets.top10SmallThings, alt: 'Мелочи жизни', rankImageSrc: assets.top10Rank2 },
      ]}
    />

    <FeedPostCard
      title="Артист с большой дороги"
      imageSrc={assets.artist}
      age="18+"
      text="Опытный вор выдаёт себя за няню, чтобы добраться до тайника с деньгами. Комедия с Юрием Стояновым."
      metric={{ kind: 'feature', icon: 'magnet', text: '7,9 • сразу интересно' }}
      metadata={['комедийный', '1 сезон']}
    />

    <Section sidePadding="None" spacingBottom={10} gap="None">
      <PromoCard
        variant="editorial"
        title="Николас Кейдж"
        imageSrc={assets.cage}
        badgeText="ПОДБОРКА РЕДАКЦИИ"
        text="Обладатель Оскара, семьянин, оружейный барон и лучший Джон Траволта кинематографа"
      />
    </Section>

    <PosterShelf
      variant="audio"
      header="Детективы с зимним настроением"
      spacingBottom={10}
      posters={[
        { imageSrc: assets.winterBook1, title: 'Бенджамин Стивенсон', duration: '12 ч. 48 мин', textBadgeText: 'эксклюзив', textBadgeVariant: 'hanoi' },
        { imageSrc: assets.winterBook2, title: 'Иван Литвинов', duration: '11 ч. 44 мин' },
        { imageSrc: assets.winterBook3, title: 'Юлия Тархова', duration: '23 ч. 48 мин' },
      ]}
    />

    <RecommendationFeedback
      title="Чужие деньги"
      text="Хочешь больше похожего на"
      imageSrc={assets.otherPeoplesMoney}
    />

    <FeedPostCard
      title="ИП Пирогова"
      imageSrc={assets.pirogova}
      age="18+"
      text="После расставания с мужем домохозяйка Вера открывает свой кондитерский бизнес и обретает счастье"
      metric={{ kind: 'feature', icon: 'balloon', text: '8,5 • простой сюжет' }}
      metadata={['комедийный', '4 сезона']}
    />

    <PosterShelf
      variant="audioCollection"
      header="Подборка аудио для тебя"
      spacingBottom={10}
      posters={[
        { imageSrc: assets.calmCollection, title: 'Аудио про спокойствие и поиск душевной гармонии', subtitle: '7 аудиокниг' },
        { imageSrc: assets.cinemaCollection, title: 'Кинематограф и сериаломания', subtitle: '24 аудиокниги' },
      ]}
    />

    <FeedPostCard
      title="Последний богатырь. Наследие"
      imageSrc={assets.lastWarrior}
      age="18+"
      text="Современный москвич Иван попадает в мир русских сказок, где ему говорят, что он сын Ильи Муромца"
      metric={{ kind: 'editorial', text: 'выбор Иви' }}
      metadata={['сказочный, комедийный', '1 ч 46 мин']}
    />

    <FeedPostCard
      title="Робин Гуд: Начало"
      imageSrc={assets.robinHood}
      age="18+"
      text="Дворянин становится благородным вором, защищающим бедных. Свежий взгляд на легендарную историю"
      metadata={['приключения, исторический, справедливость', '1 ч 44 мин']}
    />

    <Section sidePadding="None" spacingBottom={10} gap="None">
      <PromoCard
        variant="live"
        title="ЦСКА – Спартак"
        text="Мир РПЛ, двенадцатый тур, прямая трансляция"
        imageSrc={assets.football}
        badgeText="СЕГОДНЯ В 20:00 ПО МСК"
      />
    </Section>

    <PlayerAndActions
      variant="feed"
      title="И снова здравствуйте!"
      videoSrc={assets.feedVideo}
      posterSrc={assets.videoPoster}
      logoSrc={assets.videoLogo}
      subtitle="Серия 1 сезон 1 · 2022, Драма, Россия, 6+"
      text="Весь набор грехов и страстей столичной жизни в комедийном сериале с Андреем Мерзликиным"
      viewsText="4.4М просмотров"
      actions={['favorite', 'share']}
      autoPlay={false}
      progress={28}
      spacingBottom={0}
    />

    <Sticky side="bottom" zIndex={10}>
      <TabBarApp
        variant="withPlayer"
        activeIndex={0}
        hrefs={['./home', './search', undefined, './my', './profile_new']}
        player={{
          title: 'Часть 1',
          subtitle: 'Мажор. Умереть, чтобы родиться',
          imageSrc: assets.majorCover,
          progress: 28,
          playing: audioPlaying,
          onPlayingChange: setAudioPlaying,
        }}
      />
    </Sticky>
  </>;
}
```
