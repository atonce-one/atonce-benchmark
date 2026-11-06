import React from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { PosterShelf } from '@ds/components/PosterShelf';
import { TabBarApp } from '@ds/components/TabBarApp';

export default function DunningBannerHome() {
  const assets = {
    leyla: '/api/v0/assets/by-global-id/gid_asset_5442b010ffc047c59bcb931368cc3960/content',
    intouchables: '/api/v0/assets/by-global-id/gid_asset_6c16a0650c9248108c9cff9d207f3bdc/content',
    twoHills: '/api/v0/assets/by-global-id/gid_asset_58a674b698ff4911bc8afcffb65f0957/content',
    grandma2: '/api/v0/assets/by-global-id/gid_asset_49762dc189764f7fa4438185185ed78c/content',
    whiteDew: '/api/v0/assets/by-global-id/gid_asset_7ca678ef07334a4e94c38cdff350abd7/content',
    moscow: '/api/v0/assets/by-global-id/gid_asset_c6754b67f9be448da7ed8d7bfba5074e/content',
    artist: '/api/v0/assets/by-global-id/gid_asset_962b39d859e341da9b4156213a078143/content',
    pirogova: '/api/v0/assets/by-global-id/gid_asset_049e8b7cf009417ba5dd761453ce4a79/content',
    lastWarrior: '/api/v0/assets/by-global-id/gid_asset_2d7a8862ccf94c11b18a4ef1f6c78b8e/content',
    robinHood: '/api/v0/assets/by-global-id/gid_asset_82eb0c78e3934f8d914999ee7fa9d151/content',
    otherPeoplesMoney: '/api/v0/assets/by-global-id/gid_asset_3ea4b92c279a494ba8fa51d838a3d9ee/content',
    top10Header: '/api/v0/assets/by-global-id/gid_asset_5649acec19ff4cd7b170cf221051e70c/content',
    top10Prophet: '/api/v0/assets/by-global-id/gid_asset_a999c68a1d6e480cb30b401324ee67cd/content',
    top10SmallThings: '/api/v0/assets/by-global-id/gid_asset_d811d01ab6da4d629ffcebb7ee9f6c58/content',
    top10Rank1: '/api/v0/assets/by-global-id/gid_asset_d1ef5ca1566b48eebcb12c29b46bd039/content',
    top10Rank2: '/api/v0/assets/by-global-id/gid_asset_0b7972052be447cd94d703305364d9c4/content',
  };

  return (
    <>
      <Sticky side="top" zIndex={20}>
        <Navbar
          surface="opaque"
          showStatusBar
          account={{ title: 'Alex', letter: 'A', unread: true }}
        />
      </Sticky>

      <CellGroup appearance="plate" spacingTop={4} spacingBottom={8}>
        <Cell
          title="ivi subscription"
          subtitle="Update your Sber ··· 4790 card by 12 December to keep watching"
          promoText="We couldn't renew"
          promoNote="3 days left"
          promoVariant="hanoi"
          promoIcon={null}
          promoLinePosition="beforeSubtitle"
          leftSide={<PaymentIcon name="money_questions" size={32} />}
          onAction={() => window.location.assign('./dunning_payment_issue')}
        />
      </CellGroup>

      <PosterShelf
        header="Continue watching"
        showSeeAll
        spacingBottom={10}
        posters={[
          { imageSrc: assets.leyla, alt: 'Leyla' },
          { imageSrc: assets.intouchables, alt: 'The Intouchables' },
          { imageSrc: assets.twoHills, alt: 'Two Hills' },
          { imageSrc: assets.whiteDew, alt: 'White Dew' },
        ]}
      />

      <PosterShelf
        variant="top10"
        header="Top 10"
        headerImageSrc={assets.top10Header}
        spacingBottom={10}
        posters={[
          { imageSrc: assets.top10Prophet, alt: 'The Prophet', rankImageSrc: assets.top10Rank1 },
          { imageSrc: assets.top10SmallThings, alt: 'Small Things', rankImageSrc: assets.top10Rank2 },
        ]}
      />

      <PosterShelf
        header="Recommended for you"
        showSeeAll
        spacingBottom={10}
        posters={[
          { imageSrc: assets.moscow, alt: 'Moscow Does Not Believe in Tears' },
          { imageSrc: assets.artist, alt: 'Artist from the High Road' },
          { imageSrc: assets.pirogova, alt: 'Pirogova Inc.' },
          { imageSrc: assets.grandma2, alt: 'Naughty Grandma 2' },
        ]}
      />

      <PosterShelf
        header="Adventure and comedy"
        showSeeAll
        spacingBottom={10}
        posters={[
          { imageSrc: assets.lastWarrior, alt: 'The Last Warrior: Heritage' },
          { imageSrc: assets.robinHood, alt: 'Robin Hood: Origins' },
          { imageSrc: assets.otherPeoplesMoney, alt: "Other People's Money" },
        ]}
      />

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
