import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { PosterShelf } from '@ds/components/PosterShelf';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Section } from '@ds/components/Section';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateActivityItem } from './components/CandidateActivityItem';

/**
 * ## Page: Home — Friends' Activity
 *
 * Social film-diary home: large-title navbar, "Popular this week" shelf, then a feed of
 * friends' watches, ratings and reviews. Chrome pinned with Sticky.
 */
function HomeFeedScreen() {
  const posters = {
    poorThings: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content',
    oppenheimer: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
    parasite: '/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content',
    barbie: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content',
    matrix: '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content',
    eeaao: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content',
    wolf: '/api/v0/assets/by-global-id/gid_asset_a69130016f3440afba6bff7797ea8f37/content',
  };
  const avatars = {
    anna: '/api/v0/assets/by-global-id/gid_asset_373c2cf55bb14939b17ef0eb29bcdaf4/content',
    mark: '/api/v0/assets/by-global-id/gid_asset_83817964dd6a495ebc839e7524e13091/content',
  };

  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar showStatusBar size="large" showTitle title="Activity" titleSize="pageLarge" />
      </Sticky>

      <PosterShelf
        header="Popular this week"
        spacingTop={2}
        spacingBottom={10}
        onSeeAll={() => window.location.assign('./lists')}
        posters={[
          { imageSrc: posters.oppenheimer, alt: 'Oppenheimer' },
          { imageSrc: posters.poorThings, alt: 'Poor Things' },
          { imageSrc: posters.parasite, alt: 'Parasite' },
          { imageSrc: posters.barbie, alt: 'Barbie' },
          { imageSrc: posters.eeaao, alt: 'Everything Everywhere All at Once' },
          { imageSrc: posters.matrix, alt: 'The Matrix' },
          { imageSrc: posters.wolf, alt: 'The Wolf of Wall Street' },
        ]}
      />

      <Section spacingTop={0} spacingBottom={0} gap="None">
        <BlockHeader
          header="From friends"
          subheader="What your circle watched, rated and wrote this week"
          size="elsys"
          composition="tebhat"
          arrowMode="none"
          fullWidth
        />
      </Section>

      <CandidateActivityItem
        type="reviewed"
        userName="Anna Petrova"
        avatarSrc={avatars.anna}
        timeAgo="2h"
        filmTitle="Poor Things"
        filmYear="2023"
        posterSrc={posters.poorThings}
        rating={4.5}
        liked
        excerpt="A gothic coming-of-age told through fish-eye lenses and wild colour. Emma Stone plays Bella with total fearlessness, and Lanthimos never once asks us to look away. Strange, funny and oddly tender."
        likesCount={48}
      />

      <CandidateActivityItem
        type="rated"
        userName="Mark Lee"
        avatarSrc={avatars.mark}
        timeAgo="4h"
        filmTitle="Oppenheimer"
        filmYear="2023"
        posterSrc={posters.oppenheimer}
        rating={4}
        liked={false}
        likesCount={12}
      />

      <CandidateActivityItem
        type="watched"
        userName="Sofia Kim"
        timeAgo="7h"
        filmTitle="The Matrix"
        filmYear="1999"
        posterSrc={posters.matrix}
        rating={3.5}
        liked
        rewatch
        likesCount={9}
      />

      <CandidateActivityItem
        type="reviewed"
        userName="Ivan Orlov"
        timeAgo="1d"
        filmTitle="Parasite"
        filmYear="2019"
        posterSrc={posters.parasite}
        rating={5}
        liked
        excerpt="Third viewing and the staircase still does all the talking. Bong Joon-ho builds the house like a thesis on class, then floods it. Not a wasted frame in two hours."
        likesCount={131}
        likedByMe
      />

      <CandidateActivityItem
        type="rated"
        userName="Lena Fischer"
        timeAgo="1d"
        filmTitle="Barbie"
        filmYear="2023"
        posterSrc={posters.barbie}
        rating={2.5}
        liked={false}
        likesCount={4}
      />

      <CandidateActivityItem
        type="watched"
        userName="Tom Hayes"
        timeAgo="2d"
        filmTitle="Everything Everywhere All at Once"
        filmYear="2022"
        posterSrc={posters.eeaao}
        rating={4.5}
        liked
        likesCount={21}
        divider={false}
        spacingBottom={8}
      />

      <Sticky side="bottom" zIndex={10}>
        <TabBarApp
          activeIndex={0}
          hrefs={['./home_feed', './diary', './log_film', './lists', './profile']}
        />
      </Sticky>
    </>
  );
}

export { HomeFeedScreen };
