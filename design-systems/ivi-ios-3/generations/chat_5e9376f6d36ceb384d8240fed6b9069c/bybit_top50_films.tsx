import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateRankedFilmList } from './components/CandidateRankedFilmList';

function BybitTop50FilmsScreen() {
  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar
          surface="opaque"
          showStatusBar
          showBackButton
          onBackClick={() => window.history.back()}
          showTitle
          title="50 лучших фильмов"
        />
      </Sticky>

      <CandidateRankedFilmList
        header=""
        subheader="по версии Bybit"
        spacingTop={4}
        spacingBottom={10}
        eagerCount={4}
        onItemClick={(index) => console.log('film', index + 1)}
        items={[
          { rank: 1, imageSrc: '/api/v0/assets/by-global-id/gid_asset_911a9bf932084f38b0976a46dc4f0581/content', title: 'Крёстный отец', meta: '1972, криминал', rating: 9.2, ageValue: '18+' },
          { rank: 2, imageSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content', title: 'Зелёная миля', meta: '1999, драма', rating: 9.1, ageValue: '16+' },
          { rank: 3, imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content', title: 'Интерстеллар', meta: '2014, фантастика', rating: 9.0, ageValue: '16+' },
          { rank: 4, imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content', title: 'Тёмный рыцарь', meta: '2008, боевик', rating: 8.9, ageValue: '16+' },
          { rank: 5, imageSrc: '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content', title: 'Матрица', meta: '1999, фантастика', rating: 8.9, ageValue: '16+' },
          { rank: 6, imageSrc: '/api/v0/assets/by-global-id/gid_asset_76084a5936cd436aaf43db96c2210a65/content', title: 'Властелин колец: Братство кольца', meta: '2001, фэнтези', rating: 8.8, ageValue: '12+' },
          { rank: 7, imageSrc: '/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content', title: 'Паразиты', meta: '2019, триллер', rating: 8.7, ageValue: '18+' },
          { rank: 8, imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content', title: 'Оппенгеймер', meta: '2023, драма', rating: 8.6, ageValue: '18+' },
          { rank: 9, imageSrc: '/api/v0/assets/by-global-id/gid_asset_bab881d9b04347c98a3464bf73c75a8a/content', title: 'Дюна: Часть вторая', meta: '2024, фантастика', rating: 8.6, ageValue: '12+' },
          { rank: 10, imageSrc: '/api/v0/assets/by-global-id/gid_asset_c32637e936b542769f81514dae6f2549/content', title: 'Мстители: Финал', meta: '2019, фантастика', rating: 8.5, ageValue: '16+' },
          { rank: 11, imageSrc: '/api/v0/assets/by-global-id/gid_asset_96f34b25c8ce4f6fa9785506e0262242/content', title: 'Т-34', meta: '2018, военный', rating: 8.4, ageValue: '12+' },
          { rank: 12, imageSrc: '/api/v0/assets/by-global-id/gid_asset_680b47003b9b46c1a373a9f6dcd831fe/content', title: 'Твоё имя', meta: '2016, аниме', rating: 8.4, ageValue: '12+' },
          { rank: 13, imageSrc: '/api/v0/assets/by-global-id/gid_asset_e2f5791b9ee84dc2922b8c4d58506dfb/content', title: 'Всё везде и сразу', meta: '2022, фантастика', rating: 8.3, ageValue: '18+' },
          { rank: 14, imageSrc: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content', title: 'Бедные-несчастные', meta: '2023, фэнтези', rating: 8.2, ageValue: '18+' },
          { rank: 15, imageSrc: '/api/v0/assets/by-global-id/gid_asset_fa7dd4d961e5436284097cf3c15dd776/content', title: 'Анора', meta: '2024, драма', rating: 8.1, ageValue: '18+' },
          { rank: 16, imageSrc: '/api/v0/assets/by-global-id/gid_asset_73193e03d52a463b8d0d1e3aa5d26bd7/content', title: 'Субстанция', meta: '2024, ужасы', rating: 8.0, ageValue: '18+' },
          { rank: 17, imageSrc: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content', title: 'Барби', meta: '2023, комедия', rating: 7.9, ageValue: '12+' },
          { rank: 18, imageSrc: '/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content', title: 'Семь самураев', meta: '1954, драма', rating: 8.8, ageValue: '12+' },
          { rank: 19, imageSrc: '/api/v0/assets/by-global-id/gid_asset_ee5cbfb92a7e46eaad5443ac18b8e89e/content', title: 'Ран', meta: '1985, исторический', rating: 8.3, ageValue: '16+' },
          { rank: 20, imageSrc: '/api/v0/assets/by-global-id/gid_asset_031f84fe56074b50a170ee24ac1b0566/content', title: 'Телохранитель', meta: '1961, боевик', rating: 8.2, ageValue: '12+' },
          { rank: 21, imageSrc: '/api/v0/assets/by-global-id/gid_asset_c9b1c0f6167e42fea51c37e119ea2d94/content', title: 'Безумный Макс: Дорога ярости', meta: '2015, боевик', rating: 8.1, ageValue: '18+' },
          { rank: 22, imageSrc: '/api/v0/assets/by-global-id/gid_asset_f1ca236c140e45339165e50a5b9feccc/content', title: 'Сталкер', meta: '1979, фантастика', rating: 8.4, ageValue: '12+' },
          { rank: 23, imageSrc: '/api/v0/assets/by-global-id/gid_asset_02d0058ff07b45f29ff438c25f7b57e7/content', title: 'Бегущий по лезвию', meta: '1982, фантастика', rating: 8.1, ageValue: '16+' },
          { rank: 24, imageSrc: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content', title: 'Славные парни', meta: '1990, криминал', rating: 8.5, ageValue: '18+' },
          { rank: 25, imageSrc: '/api/v0/assets/by-global-id/gid_asset_7a3a5c6a72c64a46a946831b1165b1d7/content', title: 'Лицо со шрамом', meta: '1983, криминал', rating: 8.3, ageValue: '18+' },
          { rank: 26, imageSrc: '/api/v0/assets/by-global-id/gid_asset_c979ba88f0094ddd8441193c7133ae8d/content', title: 'Однажды в Америке', meta: '1984, криминал', rating: 8.6, ageValue: '18+' },
          { rank: 27, imageSrc: '/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content', title: 'Старикам тут не место', meta: '2007, триллер', rating: 8.0, ageValue: '18+' },
          { rank: 28, imageSrc: '/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content', title: 'Вечное сияние чистого разума', meta: '2004, драма', rating: 8.2, ageValue: '16+' },
          { rank: 29, imageSrc: '/api/v0/assets/by-global-id/gid_asset_4b3efec047df45e5bc4b7970011fb3fb/content', title: 'Шоу Трумана', meta: '1998, драма', rating: 8.3, ageValue: '12+' },
          { rank: 30, imageSrc: '/api/v0/assets/by-global-id/gid_asset_c93a83a506fa4ea69b8efacc0bf5dffb/content', title: 'Одержимость', meta: '2014, драма', rating: 8.4, ageValue: '18+' },
          { rank: 31, imageSrc: '/api/v0/assets/by-global-id/gid_asset_c8d07accb8b34a478ad190d0e2c27bb6/content', title: 'Дитя человеческое', meta: '2006, фантастика', rating: 7.9, ageValue: '18+' },
          { rank: 32, imageSrc: '/api/v0/assets/by-global-id/gid_asset_ccefef3906b94daa93439105f78e0c1c/content', title: 'Иди и смотри', meta: '1985, военный', rating: 8.6, ageValue: '18+' },
          { rank: 33, imageSrc: '/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content', title: 'Королевская битва', meta: '2000, триллер', rating: 7.6, ageValue: '18+' },
          { rank: 34, imageSrc: '/api/v0/assets/by-global-id/gid_asset_7f8d882c51b142e98e2e381a79429cb4/content', title: 'Начало', meta: '2010, фантастика', rating: 8.7, ageValue: '12+' },
          { rank: 35, imageSrc: '/api/v0/assets/by-global-id/gid_asset_b095ec45a0fe4eab8c00db796c5fd08e/content', title: 'Бойцовский клуб', meta: '1999, триллер', rating: 8.7, ageValue: '18+' },
          { rank: 36, imageSrc: '/api/v0/assets/by-global-id/gid_asset_ba47d41a99684c158ca1d4b5ed47118f/content', title: 'Терминатор 2: Судный день', meta: '1991, фантастика', rating: 8.5, ageValue: '16+' },
          { rank: 37, imageSrc: '/api/v0/assets/by-global-id/gid_asset_a971b0d26fcb45c69e7091e7213232d0/content', title: 'Список Шиндлера', meta: '1993, военный', rating: 8.8, ageValue: '16+' },
          { rank: 38, imageSrc: '/api/v0/assets/by-global-id/gid_asset_d68ff625d79f4400bdc655fa789d7b40/content', title: 'Спасти рядового Райана', meta: '1998, военный', rating: 8.5, ageValue: '18+' },
          { rank: 39, imageSrc: '/api/v0/assets/by-global-id/gid_asset_43ad7f9953324b9aa140776f967e8edc/content', title: 'Лоуренс Аравийский', meta: '1962, исторический', rating: 8.2, ageValue: '12+' },
          { rank: 40, imageSrc: '/api/v0/assets/by-global-id/gid_asset_7ecf9de223e8417f8ebd53a82acf3435/content', title: 'Гладиатор', meta: '2000, исторический', rating: 8.6, ageValue: '16+' },
          { rank: 41, imageSrc: '/api/v0/assets/by-global-id/gid_asset_81c588dbcdd943f188dd70649688a475/content', title: 'Амели', meta: '2001, комедия', rating: 8.0, ageValue: '16+' },
          { rank: 42, imageSrc: '/api/v0/assets/by-global-id/gid_asset_262b72fd435c44c19e373b9702bbf046/content', title: 'Олдбой', meta: '2003, триллер', rating: 8.1, ageValue: '18+' },
          { rank: 43, imageSrc: '/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content', title: 'Москва слезам не верит', meta: '1979, мелодрама', rating: 8.3, ageValue: '12+' },
          { rank: 44, imageSrc: '/api/v0/assets/by-global-id/gid_asset_5de7d62679394bb29c3775835a214eda/content', title: 'Алёша Попович и Тугарин Змей', meta: '2004, анимация', rating: 7.6, ageValue: '6+' },
          { rank: 45, imageSrc: '/api/v0/assets/by-global-id/gid_asset_8f8f01c890dc4af88792f8ea991c6909/content', title: 'Унесённые призраками', meta: '2001, анимация', rating: 8.6, ageValue: '12+' },
          { rank: 46, imageSrc: '/api/v0/assets/by-global-id/gid_asset_aefe42d1d5e94de99723408779cc4556/content', title: 'Король Лев', meta: '1994, анимация', rating: 8.8, ageValue: '0+' },
          { rank: 47, imageSrc: '/api/v0/assets/by-global-id/gid_asset_7fa2627ea93c49739107139afe1fbb5b/content', title: 'Шрек', meta: '2001, анимация', rating: 8.1, ageValue: '6+' },
          { rank: 48, imageSrc: '/api/v0/assets/by-global-id/gid_asset_863bbe79d3f44fa086d4a89ed5a671ce/content', title: 'ВАЛЛ·И', meta: '2008, анимация', rating: 8.4, ageValue: '0+' },
          { rank: 49, imageSrc: '/api/v0/assets/by-global-id/gid_asset_4a1e6f565f8c45d3bbdcd92605feeacc/content', title: 'Головоломка', meta: '2015, анимация', rating: 8.0, ageValue: '6+' },
          { rank: 50, imageSrc: '/api/v0/assets/by-global-id/gid_asset_82a543477852488ba693e591dc657ca3/content', title: 'Тайна Коко', meta: '2017, анимация', rating: 8.7, ageValue: '6+' },
        ]}
      />

      <Sticky side="bottom" zIndex={10}>
        <TabBarApp
          activeIndex={1}
          hrefs={['./home', './search', undefined, './my', './profile_new']}
        />
      </Sticky>
    </>
  );
}

export default BybitTop50FilmsScreen;
export { BybitTop50FilmsScreen };
