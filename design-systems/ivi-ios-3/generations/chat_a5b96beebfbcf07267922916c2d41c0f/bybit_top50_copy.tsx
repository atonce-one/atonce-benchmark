import { SubscriptionHero } from '@ds/components/SubscriptionHero';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateRankedFilmList } from './components/CandidateRankedFilmList';

/**
 * ## Page: 50 лучших фильмов по версии Bybit
 *
 * Editorial top-50 chart inside ivi. The top is a poster-fan hero built from the top-5 films;
 * the chart is an array of CandidateRankedFilmList sub-sections — one per film — mapped from
 * the films array; the first one carries the source and description. The tab bar is pinned with Sticky.
 * Places 18–50 use the generic sample poster because no matching asset exists.
 */
function BybitTop50Screen() {
  const generic = '/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content';
  const openTitle = () => window.location.assign('./title');

  const films = [
    { rank: 1, posterSrc: '/api/v0/assets/by-global-id/gid_asset_911a9bf932084f38b0976a46dc4f0581/content', title: 'Крёстный отец', meta: '1972 · США · Криминал', rating: 9.1 },
    { rank: 2, posterSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content', title: 'Тёмный рыцарь', meta: '2008 · США · Боевик', rating: 8.9 },
    { rank: 3, posterSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content', title: 'Интерстеллар', meta: '2014 · США · Фантастика', rating: 8.9 },
    { rank: 4, posterSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content', title: 'Зелёная миля', meta: '1999 · США · Драма', rating: 8.8 },
    { rank: 5, posterSrc: '/api/v0/assets/by-global-id/gid_asset_76084a5936cd436aaf43db96c2210a65/content', title: 'Властелин колец: Братство кольца', meta: '2001 · Новая Зеландия · Фэнтези', rating: 8.7 },
    { rank: 6, posterSrc: '/api/v0/assets/by-global-id/gid_asset_262b72fd435c44c19e373b9702bbf046/content', title: 'Паразиты', meta: '2019 · Южная Корея · Триллер', rating: 8.6 },
    { rank: 7, posterSrc: '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content', title: 'Матрица', meta: '1999 · США · Фантастика', rating: 8.6 },
    { rank: 8, posterSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content', title: 'Оппенгеймер', meta: '2023 · США · Драма', rating: 8.5 },
    { rank: 9, posterSrc: '/api/v0/assets/by-global-id/gid_asset_a69130016f3440afba6bff7797ea8f37/content', title: 'Волк с Уолл-стрит', meta: '2013 · США · Криминал', rating: 8.4 },
    { rank: 10, posterSrc: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content', title: 'Дюна: Часть вторая', meta: '2024 · США · Фантастика', rating: 8.4 },
    { rank: 11, posterSrc: '/api/v0/assets/by-global-id/gid_asset_680b47003b9b46c1a373a9f6dcd831fe/content', title: 'Твоё имя', meta: '2016 · Япония · Аниме', rating: 8.4 },
    { rank: 12, posterSrc: '/api/v0/assets/by-global-id/gid_asset_6c16a0650c9248108c9cff9d207f3bdc/content', title: '1+1', meta: '2011 · Франция · Комедия', rating: 8.8 },
    { rank: 13, posterSrc: '/api/v0/assets/by-global-id/gid_asset_e2f5791b9ee84dc2922b8c4d58506dfb/content', title: 'Всё везде и сразу', meta: '2022 · США · Фантастика', rating: 7.9 },
    { rank: 14, posterSrc: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content', title: 'Бедные-несчастные', meta: '2023 · Великобритания · Фэнтези', rating: 7.8 },
    { rank: 15, posterSrc: '/api/v0/assets/by-global-id/gid_asset_c32637e936b542769f81514dae6f2549/content', title: 'Мстители: Финал', meta: '2019 · США · Фантастика', rating: 8.1 },
    { rank: 16, posterSrc: '/api/v0/assets/by-global-id/gid_asset_96f34b25c8ce4f6fa9785506e0262242/content', title: 'Т-34', meta: '2018 · Россия · Военный', rating: 7.4 },
    { rank: 17, posterSrc: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content', title: 'Барби', meta: '2023 · США · Комедия', rating: 7.1 },
    { rank: 18, posterSrc: generic, title: 'Побег из Шоушенка', meta: '1994 · США · Драма', rating: 9.1 },
    { rank: 19, posterSrc: generic, title: 'Форрест Гамп', meta: '1994 · США · Драма', rating: 8.9 },
    { rank: 20, posterSrc: generic, title: 'Список Шиндлера', meta: '1993 · США · Драма', rating: 8.8 },
    { rank: 21, posterSrc: generic, title: 'Бойцовский клуб', meta: '1999 · США · Триллер', rating: 8.7 },
    { rank: 22, posterSrc: generic, title: 'Криминальное чтиво', meta: '1994 · США · Криминал', rating: 8.6 },
    { rank: 23, posterSrc: generic, title: 'Начало', meta: '2010 · США · Фантастика', rating: 8.7 },
    { rank: 24, posterSrc: generic, title: 'Леон', meta: '1994 · Франция · Боевик', rating: 8.7 },
    { rank: 25, posterSrc: generic, title: 'Король Лев', meta: '1994 · США · Мультфильм', rating: 8.8 },
    { rank: 26, posterSrc: generic, title: 'Иван Васильевич меняет профессию', meta: '1973 · СССР · Комедия', rating: 8.8 },
    { rank: 27, posterSrc: generic, title: 'Брат', meta: '1997 · Россия · Криминал', rating: 8.3 },
    { rank: 28, posterSrc: generic, title: 'Гладиатор', meta: '2000 · США · Исторический', rating: 8.6 },
    { rank: 29, posterSrc: generic, title: 'Назад в будущее', meta: '1985 · США · Приключения', rating: 8.6 },
    { rank: 30, posterSrc: generic, title: 'Унесённые призраками', meta: '2001 · Япония · Аниме', rating: 8.6 },
    { rank: 31, posterSrc: generic, title: 'Престиж', meta: '2006 · США · Триллер', rating: 8.5 },
    { rank: 32, posterSrc: generic, title: 'Отступники', meta: '2006 · США · Криминал', rating: 8.5 },
    { rank: 33, posterSrc: generic, title: 'Джентльмены', meta: '2019 · Великобритания · Криминал', rating: 8.5 },
    { rank: 34, posterSrc: generic, title: 'Достать ножи', meta: '2019 · США · Детектив', rating: 7.9 },
    { rank: 35, posterSrc: generic, title: 'Однажды в Голливуде', meta: '2019 · США · Драма', rating: 7.6 },
    { rank: 36, posterSrc: generic, title: 'Ла-Ла Ленд', meta: '2016 · США · Мюзикл', rating: 8.1 },
    { rank: 37, posterSrc: generic, title: 'Одержимость', meta: '2014 · США · Драма', rating: 8.4 },
    { rank: 38, posterSrc: generic, title: 'Остров проклятых', meta: '2010 · США · Триллер', rating: 8.5 },
    { rank: 39, posterSrc: generic, title: 'Хатико: Самый верный друг', meta: '2009 · США · Драма', rating: 8.3 },
    { rank: 40, posterSrc: generic, title: 'Пианист', meta: '2002 · Франция · Драма', rating: 8.5 },
    { rank: 41, posterSrc: generic, title: 'Жизнь прекрасна', meta: '1997 · Италия · Драма', rating: 8.6 },
    { rank: 42, posterSrc: generic, title: 'Москва слезам не верит', meta: '1979 · СССР · Мелодрама', rating: 8.3 },
    { rank: 43, posterSrc: generic, title: 'Бриллиантовая рука', meta: '1968 · СССР · Комедия', rating: 8.5 },
    { rank: 44, posterSrc: generic, title: 'Операция «Ы» и другие приключения Шурика', meta: '1965 · СССР · Комедия', rating: 8.6 },
    { rank: 45, posterSrc: generic, title: 'Спасти рядового Райана', meta: '1998 · США · Военный', rating: 8.4 },
    { rank: 46, posterSrc: generic, title: 'Молчание ягнят', meta: '1991 · США · Триллер', rating: 8.3 },
    { rank: 47, posterSrc: generic, title: 'Семь', meta: '1995 · США · Детектив', rating: 8.3 },
    { rank: 48, posterSrc: generic, title: 'Джанго освобождённый', meta: '2012 · США · Вестерн', rating: 8.2 },
    { rank: 49, posterSrc: generic, title: 'Терминатор 2: Судный день', meta: '1991 · США · Фантастика', rating: 8.4 },
    { rank: 50, posterSrc: generic, title: 'Чужой', meta: '1979 · Великобритания · Ужасы', rating: 8.1 },
  ].map((film) => ({ ...film, onClick: openTitle }));

  // Fan order: outer-left, inner-left, centre (№1), inner-right, outer-right
  const heroPosters = [films[3], films[1], films[0], films[2], films[4]].map((film) => ({
    imageSrc: film.posterSrc,
    alt: film.title,
  }));

  const lastIndex = films.length - 1;

  return (
    <>
      <SubscriptionHero
        layout="fan"
        posters={heroPosters}
        showLogo={false}
        showNavigation
        onBackClick={() => window.history.back()}
        title="50 лучших фильмов"
      />

      {films.map((film, index) =>
        index === 0 ? (
          <CandidateRankedFilmList
            key={film.rank}
            className="text-center"
            source="По версии Bybit"
            description="Классика и современные хиты, которые стоит посмотреть хотя бы раз."
            highlightTop={1}
            eagerCount={1}
            spacingTop={4}
            spacingBottom={2}
            items={[film]}
          />
        ) : (
          <CandidateRankedFilmList
            key={film.rank}
            source=""
            description=""
            highlightTop={film.rank <= 3 ? 1 : 0}
            eagerCount={film.rank <= 3 ? 1 : 0}
            spacingTop={0}
            spacingBottom={index === lastIndex ? 8 : 2}
            items={[film]}
          />
        ),
      )}

      <Sticky side="bottom" zIndex={10}>
        <TabBarApp
          variant="default"
          activeIndex={0}
          hrefs={['./home', './search', undefined, './my', './profile_new']}
        />
      </Sticky>
    </>
  );
}

export { BybitTop50Screen };
