import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { PosterShelf } from '@ds/components/PosterShelf';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Section } from '@ds/components/Section';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateActivityCard } from './components/CandidateActivityCard';

/**
 * ## Page: Feed Home
 *
 * Лента друзей социального кинодневника: закреплённая шапка «Лента», карусель
 * «Популярное на неделе», раздел «Друзья недавно» из карточек активности
 * (просмотр, оценка, рецензия) и закреплённый таб-бар.
 */
function FeedHomeScreen() {
  const posters = {
    poorThings: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content',
    oppenheimer: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
    parasite: '/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content',
    barbie: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content',
    matrix: '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content',
    eeaao: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content',
    wolf: '/api/v0/assets/by-global-id/gid_asset_a69130016f3440afba6bff7797ea8f37/content',
  };

  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar showStatusBar showTitle title="Лента" showBackButton={false} />
      </Sticky>

      <PosterShelf
        header="Популярное на неделе"
        
        showSeeAll
        spacingTop={4}
        spacingBottom={10}
        posters={[
          { imageSrc: posters.oppenheimer, alt: 'Оппенгеймер' },
          { imageSrc: posters.poorThings, alt: 'Бедные-несчастные' },
          { imageSrc: posters.parasite, alt: 'Паразиты' },
          { imageSrc: posters.eeaao, alt: 'Всё везде и сразу' },
          { imageSrc: posters.barbie, alt: 'Барби' },
          { imageSrc: posters.matrix, alt: 'Матрица' },
          { imageSrc: posters.wolf, alt: 'Волк с Уолл-стрит' },
        ]}
      />

      <Section spacingBottom={4}>
        <BlockHeader header="Друзья недавно" subheader="Что смотрели и оценивали на этой неделе" />
      </Section>

      <CandidateActivityCard
        action="reviewed"
        actionText="написала рецензию"
        authorName="Анна Соколова"
        timeAgo="2 ч назад"
        filmTitle="Бедные-несчастные"
        filmYear="2023"
        posterSrc={posters.poorThings}
        rating={4.5}
        liked
        reviewExcerpt="Лантимос собирает викторианскую сказку из кошмаров и восторга. Эмма Стоун играет так, будто героиня рождается заново в каждой сцене, — и это лучшая её роль."
        likesCount={128}
      />

      <CandidateActivityCard
        action="watched"
        authorName="Максим Орлов"
        timeAgo="4 ч назад"
        filmTitle="Оппенгеймер"
        filmYear="2023"
        posterSrc={posters.oppenheimer}
        rating={4}
        liked={false}
        reviewExcerpt=""
        likesCount={0}
      />

      <CandidateActivityCard
        action="rated"
        actionText="оценила"
        authorName="Ирина Белова"
        timeAgo="вчера"
        filmTitle="Паразиты"
        filmYear="2019"
        posterSrc={posters.parasite}
        rating={5}
        liked
        reviewExcerpt=""
        likesCount={0}
      />

      <CandidateActivityCard
        action="reviewed"
        authorName="Дмитрий Ким"
        timeAgo="вчера"
        filmTitle="Всё везде и сразу"
        filmYear="2022"
        posterSrc={posters.eeaao}
        rating={3.5}
        liked
        reviewExcerpt="Хаотичный, громкий и неожиданно нежный фильм о матери и дочери. Где-то на середине мультивселенная начинает утомлять, но финал всё искупает."
        likesCount={1240}
      />

      <CandidateActivityCard
        action="watched"
        actionText="пересмотрела"
        authorName="Ольга Миронова"
        timeAgo="2 дня назад"
        filmTitle="Матрица"
        filmYear="1999"
        posterSrc={posters.matrix}
        rating={5}
        liked
        rewatch
        reviewExcerpt=""
        likesCount={0}
      />

      <CandidateActivityCard
        action="rated"
        authorName="Сергей Лебедев"
        timeAgo="3 дня назад"
        filmTitle="Волк с Уолл-стрит"
        filmYear="2013"
        posterSrc={posters.wolf}
        rating={3}
        liked={false}
        reviewExcerpt=""
        likesCount={0}
        spacingBottom={10}
      />

      <Sticky side="bottom" zIndex={10}>
        <TabBarApp activeIndex={0} showGradient />
      </Sticky>
    </>
  );
}

export { FeedHomeScreen };
