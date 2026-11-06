import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { PosterApp } from '@ds/components/PosterApp';
import { PosterShelf } from '@ds/components/PosterShelf';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Lists
 *
 * User-created ranked lists. Navbar with a "New list" action pinned on top, the featured
 * "Best of 2026" list as a numbered three-column poster grid, other lists as poster shelves,
 * and TabBarApp pinned at the bottom.
 */
function ListsScreen() {
  const posters = {
    poorThings: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content',
    oppenheimer: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
    parasite: '/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content',
    everything: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content',
    barbie: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content',
    matrix: '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content',
    wolf: '/api/v0/assets/by-global-id/gid_asset_a69130016f3440afba6bff7797ea8f37/content',
    shogun: '/api/v0/assets/by-global-id/gid_asset_3476be3902a44b3e8987d5480a1bc399/content',
    penguin: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content',
    lastOfUs: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content',
    succession: '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content',
    whiteLotus: '/api/v0/assets/by-global-id/gid_asset_af82ae4a5abd47f4a81d010182a6d66b/content',
    shogunAlt: '/api/v0/assets/by-global-id/gid_asset_0f7d7164df754f12871a8974d2986611/content',
    matrixGreen: '/api/v0/assets/by-global-id/gid_asset_ba47d41a99684c158ca1d4b5ed47118f/content',
    matrixTrio: '/api/v0/assets/by-global-id/gid_asset_b095ec45a0fe4eab8c00db796c5fd08e/content',
    wednesday: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content',
    squidGame: '/api/v0/assets/by-global-id/gid_asset_387df4747c5e40989a9f67323c015109/content',
    breakingBad: '/api/v0/assets/by-global-id/gid_asset_06950f97589c4facae5f68299ddcbc4a/content',
  };
  const openFilm = () => window.location.assign('./film_detail');

  return <>
    <Sticky side="top" zIndex={20}>
      <Navbar
        showStatusBar
        showTitle
        title="Lists"
        showExtraButton
        extraButtonText="New list"
        onExtraClick={() => window.location.assign('./create_list')}
      />
    </Sticky>

    <Section spacingTop={4} spacingBottom={10} gap="Small">
      <BlockHeader
        header="Best of 2026"
        size="section"
        composition="tebhat"
        arrowMode="none"
      />
      <div className="flex flex-col gap-1">
        <p className="text-body text-text-base-primary">Ten films that defined my year, ranked from first to tenth</p>
        <p className="text-footnote text-text-base-secondary">by Anna Petrova · 10 films · 1,248 likes</p>
      </div>
      <div className="grid grid-cols-3 gap-2 *:w-full *:min-w-0">
        <PosterApp imageSrc={posters.poorThings} alt="Poor Things" rank={1} loading="eager" onClick={openFilm} />
        <PosterApp imageSrc={posters.oppenheimer} alt="Oppenheimer" rank={2} loading="eager" onClick={openFilm} />
        <PosterApp imageSrc={posters.parasite} alt="Parasite" rank={3} loading="eager" onClick={openFilm} />
        <PosterApp imageSrc={posters.everything} alt="Everything Everywhere All at Once" rank={4} onClick={openFilm} />
        <PosterApp imageSrc={posters.barbie} alt="Barbie" rank={5} onClick={openFilm} />
        <PosterApp imageSrc={posters.matrix} alt="The Matrix" rank={6} onClick={openFilm} />
        <PosterApp imageSrc={posters.wolf} alt="The Wolf of Wall Street" rank={7} onClick={openFilm} />
        <PosterApp imageSrc={posters.shogun} alt="Shōgun" rank={8} onClick={openFilm} />
        <PosterApp imageSrc={posters.penguin} alt="The Penguin" rank={9} onClick={openFilm} />
        <PosterApp imageSrc={posters.lastOfUs} alt="The Last of Us" rank={10} onClick={openFilm} />
      </div>
    </Section>

    <PosterShelf
      header="Slow Cinema Essentials · 24 films"
      spacingBottom={8}
      onSeeAll={openFilm}
      posters={[
        { imageSrc: posters.shogunAlt, alt: 'Shōgun', onClick: openFilm },
        { imageSrc: posters.whiteLotus, alt: 'The White Lotus', onClick: openFilm },
        { imageSrc: posters.succession, alt: 'Succession', onClick: openFilm },
        { imageSrc: posters.poorThings, alt: 'Poor Things', onClick: openFilm },
        { imageSrc: posters.oppenheimer, alt: 'Oppenheimer', onClick: openFilm },
      ]}
    />

    <PosterShelf
      header="Midnight Movies · 18 films"
      spacingBottom={8}
      onSeeAll={openFilm}
      posters={[
        { imageSrc: posters.matrixGreen, alt: 'The Matrix', onClick: openFilm },
        { imageSrc: posters.wednesday, alt: 'Wednesday', onClick: openFilm },
        { imageSrc: posters.squidGame, alt: 'Squid Game', onClick: openFilm },
        { imageSrc: posters.penguin, alt: 'The Penguin', onClick: openFilm },
        { imageSrc: posters.lastOfUs, alt: 'The Last of Us', onClick: openFilm },
      ]}
    />

    <PosterShelf
      header="Rewatch Forever · 12 films"
      spacingBottom={10}
      onSeeAll={openFilm}
      posters={[
        { imageSrc: posters.breakingBad, alt: 'Breaking Bad', onClick: openFilm },
        { imageSrc: posters.matrixTrio, alt: 'The Matrix', onClick: openFilm },
        { imageSrc: posters.wolf, alt: 'The Wolf of Wall Street', onClick: openFilm },
        { imageSrc: posters.parasite, alt: 'Parasite', onClick: openFilm },
        { imageSrc: posters.everything, alt: 'Everything Everywhere All at Once', onClick: openFilm },
      ]}
    />

    <Sticky side="bottom" zIndex={10}>
      <TabBarApp
        activeIndex={3}
        showGradient
        hrefs={['./home', './search', undefined, './lists', './profile_new']}
      />
    </Sticky>
  </>;
}

export { ListsScreen };
