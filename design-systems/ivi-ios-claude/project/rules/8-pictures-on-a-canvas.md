# Pictures on a design canvas

Read this before you show a picture of this system on a design canvas. The icons and marks that the components draw themselves (1365 SVG files) are inside `components/bundle.js`: they need nothing copied and work on every canvas.

Every other picture is an upload kept by id in this system. An upload's `/_blob/<id>` address works only inside the artifact that holds it, so on a canvas the address this system's bundle knows is dead and the picture shows broken. For each such picture a screen shows:

1. Copy the upload from this system to the canvas. The id is in `project/design-system.json`, under `assetGroups.<Group>.files`. The copy gets a new `/_blob/<id>` on the canvas.
2. Tell the bundle the new address. In each artboard, right after the bundle's `<script>` tag:

   ```html
   <script>window.IviAssets = Object.assign(window.IviAssets || {}, { "/asset-manager/…/poster.jpg": "/_blob/<the canvas's id>" });</script>
   ```

   The key is the asset's URL as the component descriptions and examples write it. Where a prop takes a picture's URL, the canvas's own `/_blob/<id>` can be passed directly instead.

Never edit the canvas's copy of `bundle.js`: the next update of the system replaces it.

## Pictures a component draws by default

These 108 are not embedded. A component that shows one needs it copied as above.

| Asset URL | Group | File |
| --- | --- | --- |
| `/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg` | 13klinicheskaya | ep1.jpg |
| `/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg` | 13klinicheskaya | ep2.jpg |
| `/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg` | 13klinicheskaya | ep3.jpg |
| `/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg` | 13klinicheskaya | ep4.jpg |
| `/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg` | 13klinicheskaya | ep5.jpg |
| `/asset-manager/ivi/ios/files/13klinicheskaya/ep6.jpg` | 13klinicheskaya | ep6.jpg |
| `/asset-manager/ivi/ios/files/13klinicheskaya/ep7.jpg` | 13klinicheskaya | ep7.jpg |
| `/asset-manager/ivi/ios/files/13klinicheskaya/ep8.jpg` | 13klinicheskaya | ep8.jpg |
| `/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg` | 13klinicheskaya | poster.jpg |
| `/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg` | 13klinicheskaya | teaser.jpg |
| `/asset-manager/ivi/ios/files/13klinicheskaya/trailer1.jpg` | 13klinicheskaya | trailer1.jpg |
| `/asset-manager/ivi/ios/files/13klinicheskaya/trailer2.jpg` | 13klinicheskaya | trailer2.jpg |
| `/asset-manager/ivi/ios/files/13klinicheskaya/trailer3.jpg` | 13klinicheskaya | trailer3.jpg |
| `/asset-manager/ivi/ios/files/actors/brad_pitt.jpg` | actors | brad_pitt.jpg |
| `/asset-manager/ivi/ios/files/images/avatar-preview.png` | images | avatar-preview.png |
| `/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png` | images | avatarpillar/avatarpillar_ivi-dark.png |
| `/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-gold.png` | images | avatarpillar/avatarpillar_ivi-gold.png |
| `/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-green.png` | images | avatarpillar/avatarpillar_ivi-green.png |
| `/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-mono.png.png` | images | avatarpillar/avatarpillar_ivi-mono.png.png |
| `/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png` | images | avatarpillar/avatarpillar_ivi-new.png |
| `/asset-manager/ivi/ios/files/images/awards/berlin-gold.png` | images | awards/berlin-gold.png |
| `/asset-manager/ivi/ios/files/images/awards/berlin-silver.png` | images | awards/berlin-silver.png |
| `/asset-manager/ivi/ios/files/images/awards/british-afta-gold.png` | images | awards/british-afta-gold.png |
| `/asset-manager/ivi/ios/files/images/awards/british-afta-silver.png` | images | awards/british-afta-silver.png |
| `/asset-manager/ivi/ios/files/images/awards/cannes-gold.png` | images | awards/cannes-gold.png |
| `/asset-manager/ivi/ios/files/images/awards/cannes-silver.png` | images | awards/cannes-silver.png |
| `/asset-manager/ivi/ios/files/images/awards/cesar-gold.png` | images | awards/cesar-gold.png |
| `/asset-manager/ivi/ios/files/images/awards/cesar-silver.png` | images | awards/cesar-silver.png |
| `/asset-manager/ivi/ios/files/images/awards/default-gold.png` | images | awards/default-gold.png |
| `/asset-manager/ivi/ios/files/images/awards/default-silver.png` | images | awards/default-silver.png |
| `/asset-manager/ivi/ios/files/images/awards/emmy-gold.png` | images | awards/emmy-gold.png |
| `/asset-manager/ivi/ios/files/images/awards/emmy-silver.png` | images | awards/emmy-silver.png |
| `/asset-manager/ivi/ios/files/images/awards/golden-globe-gold.png` | images | awards/golden-globe-gold.png |
| `/asset-manager/ivi/ios/files/images/awards/golden-globe-silver.png` | images | awards/golden-globe-silver.png |
| `/asset-manager/ivi/ios/files/images/awards/malina-gold.png` | images | awards/malina-gold.png |
| `/asset-manager/ivi/ios/files/images/awards/malina-silver.png` | images | awards/malina-silver.png |
| `/asset-manager/ivi/ios/files/images/awards/mtv-gold.png` | images | awards/mtv-gold.png |
| `/asset-manager/ivi/ios/files/images/awards/mtv-silver.png` | images | awards/mtv-silver.png |
| `/asset-manager/ivi/ios/files/images/awards/nika-gold.png` | images | awards/nika-gold.png |
| `/asset-manager/ivi/ios/files/images/awards/nika-silver.png` | images | awards/nika-silver.png |
| `/asset-manager/ivi/ios/files/images/awards/oscar-gold.png` | images | awards/oscar-gold.png |
| `/asset-manager/ivi/ios/files/images/awards/oscar-silver.png` | images | awards/oscar-silver.png |
| `/asset-manager/ivi/ios/files/images/awards/saguild-gold.png` | images | awards/saguild-gold.png |
| `/asset-manager/ivi/ios/files/images/awards/saguild-silver.png` | images | awards/saguild-silver.png |
| `/asset-manager/ivi/ios/files/images/awards/saturn-gold.png` | images | awards/saturn-gold.png |
| `/asset-manager/ivi/ios/files/images/awards/saturn-silver.png` | images | awards/saturn-silver.png |
| `/asset-manager/ivi/ios/files/images/awards/venecia-gold.png` | images | awards/venecia-gold.png |
| `/asset-manager/ivi/ios/files/images/awards/venecia-silver.png` | images | awards/venecia-silver.png |
| `/asset-manager/ivi/ios/files/images/football-guys.png` | images | football-guys.png |
| `/asset-manager/ivi/ios/files/images/gift.png` | images | gift.png |
| `/asset-manager/ivi/ios/files/images/home/surgeon-logo.png` | images | home/surgeon-logo.png |
| `/asset-manager/ivi/ios/files/images/icons/other_avatar_picture_20.png` | images | icons/other_avatar_picture_20.png |
| `/asset-manager/ivi/ios/files/images/icons/symbol_throbber_16.png` | images | icons/symbol_throbber_16.png |
| `/asset-manager/ivi/ios/files/images/mini-player-cover.png` | images | mini-player-cover.png |
| `/asset-manager/ivi/ios/files/images/person-photo.webp` | images | person-photo.webp |
| `/asset-manager/ivi/ios/files/images/screens/broadcast_zimorodok.png` | images | screens/broadcast_zimorodok.png |
| `/asset-manager/ivi/ios/files/images/screens/channel_ctc.png` | images | screens/channel_ctc.png |
| `/asset-manager/ivi/ios/files/images/screens/invitation_check.png` | images | screens/invitation_check.png |
| `/asset-manager/ivi/ios/files/images/screens/offer_price.png` | images | screens/offer_price.png |
| `/asset-manager/ivi/ios/files/images/search-background.jpeg` | images | search-background.jpeg |
| `/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-1.png` | images | subscription-hero/subscription-hero-1.png |
| `/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-2.png` | images | subscription-hero/subscription-hero-2.png |
| `/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-3.png` | images | subscription-hero/subscription-hero-3.png |
| `/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-4.png` | images | subscription-hero/subscription-hero-4.png |
| `/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-5.png` | images | subscription-hero/subscription-hero-5.png |
| `/asset-manager/ivi/ios/files/images/subscription-hero/subscription-hero-glow.png` | images | subscription-hero/subscription-hero-glow.png |
| `/asset-manager/ivi/ios/files/posters/alisa.jpg` | posters | alisa.jpg |
| `/asset-manager/ivi/ios/files/posters/avengers_endgame_2019.jpg` | posters | avengers_endgame_2019.jpg |
| `/asset-manager/ivi/ios/files/posters/belorussky-vokzal.jpg` | posters | belorussky-vokzal.jpg |
| `/asset-manager/ivi/ios/files/posters/chernobyl-zona.jpg` | posters | chernobyl-zona.jpg |
| `/asset-manager/ivi/ios/files/posters/clouds_2020.jpg` | posters | clouds_2020.jpg |
| `/asset-manager/ivi/ios/files/posters/domovenok.jpg` | posters | domovenok.jpg |
| `/asset-manager/ivi/ios/files/posters/dva-kapitana.jpg` | posters | dva-kapitana.jpg |
| `/asset-manager/ivi/ios/files/posters/inception_2010.jpg` | posters | inception_2010.jpg |
| `/asset-manager/ivi/ios/files/posters/interstellar_2014.jpg` | posters | interstellar_2014.jpg |
| `/asset-manager/ivi/ios/files/posters/ironiya-sudby.jpg` | posters | ironiya-sudby.jpg |
| `/asset-manager/ivi/ios/files/posters/izumrudny-gorod.jpg` | posters | izumrudny-gorod.jpg |
| `/asset-manager/ivi/ios/files/posters/lysiy-nyan.jpg` | posters | lysiy-nyan.jpg |
| `/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg` | posters | operativnaya-pamyat.jpg |
| `/asset-manager/ivi/ios/files/posters/parasite_2019.jpg` | posters | parasite_2019.jpg |
| `/asset-manager/ivi/ios/files/posters/po-bratski.jpg` | posters | po-bratski.jpg |
| `/asset-manager/ivi/ios/files/posters/ronin.jpg` | posters | ronin.jpg |
| `/asset-manager/ivi/ios/files/posters/sama-vinovata.jpg` | posters | sama-vinovata.jpg |
| `/asset-manager/ivi/ios/files/posters/sklif.jpg` | posters | sklif.jpg |
| `/asset-manager/ivi/ios/files/posters/spirited_away_2001.jpg` | posters | spirited_away_2001.jpg |
| `/asset-manager/ivi/ios/files/posters/t34.jpg` | posters | t34.jpg |
| `/asset-manager/ivi/ios/files/posters/the_dark_knight_2008.jpg` | posters | the_dark_knight_2008.jpg |
| `/asset-manager/ivi/ios/files/posters/the_godfather_1972.jpg` | posters | the_godfather_1972.jpg |
| `/asset-manager/ivi/ios/files/posters/the_green_mile_1999.jpg` | posters | the_green_mile_1999.jpg |
| `/asset-manager/ivi/ios/files/posters/the_lord_of_the_rings_the_fellowship_of_the_ring_2001.jpg` | posters | the_lord_of_the_rings_the_fellowship_of_the_ring_2001.jpg |
| `/asset-manager/ivi/ios/files/posters/the_shawshank_redemption_1994.jpg` | posters | the_shawshank_redemption_1994.jpg |
| `/asset-manager/ivi/ios/files/posters/the_super_mario_galaxy_movie_2026.jpg` | posters | the_super_mario_galaxy_movie_2026.jpg |
| `/asset-manager/ivi/ios/files/posters/uroki-himii.jpg` | posters | uroki-himii.jpg |
| `/asset-manager/ivi/ios/files/posters/vozmezdiye.jpg` | posters | vozmezdiye.jpg |
| `/asset-manager/ivi/ios/files/posters/whiplash_2014.jpg` | posters | whiplash_2014.jpg |
| `/asset-manager/ivi/ios/files/posters/your_name_2016.jpg` | posters | your_name_2016.jpg |
| `/asset-manager/ivi/ios/files/posters/zhelty-glaz-tigra.jpg` | posters | zhelty-glaz-tigra.jpg |
| `/asset-manager/ivi/ios/files/posters/zhenskoe-delo.jpg` | posters | zhenskoe-delo.jpg |
| `/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg` | posters | zolotoe-dno.jpg |
| `/asset-manager/ivi/ios/files/profile_images/640x320` | profile_images | 640x320.png |
| `/asset-manager/ivi/ios/files/profile_images/avatar` | profile_images | avatar.webp |
| `/asset-manager/ivi/ios/files/promo/promo-logo-1.webp` | promo | promo-logo-1.webp |
| `/asset-manager/ivi/ios/files/promo/promo-logo-2.webp` | promo | promo-logo-2.webp |
| `/asset-manager/ivi/ios/files/promo/promo-logo-3.webp` | promo | promo-logo-3.webp |
| `/asset-manager/ivi/ios/files/promo/promo-slide-1.webp` | promo | promo-slide-1.webp |
| `/asset-manager/ivi/ios/files/promo/promo-slide-2.webp` | promo | promo-slide-2.webp |
| `/asset-manager/ivi/ios/files/promo/promo-slide-3.webp` | promo | promo-slide-3.webp |
| `/asset-manager/ivi/ios/files/video/trailer.mp4` | video | trailer.mp4 |
