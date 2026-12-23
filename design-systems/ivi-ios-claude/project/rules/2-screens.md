# Kinds of screens

Each row is a kind of screen in the production app: the composed root page to start from (its
showcase page under Screens, which carries the source), and the blocks the real screen has, top to bottom. A screen of that kind carries
those blocks, filled with real content (Pages, "How full a screen is"). Rows without a root
page name the closest one; take its chrome and component choices.

The production screenshots behind these rows are the asset group `ivi-screenshots`
(the file is named in each row). They are a reference for people; never place one on a page.

## Content screens

- **Feed** — `HomeScreen` (`01-feed.png`). Category chips, a hero card, promo cards, then shelves: continue
  watching, recommendations, top 10, collections. Tab bar.
- **Search** — `SearchScreen` (`02-search.png`). One search field, shortcuts, a poster grid. Tab bar.
- **Search results** — `SearchScreen` (`05-results.png`). The search field with the query, a poster grid.
- **Catalog** — `CatalogScreen` (`03-catalog.png`). Back, title, tabs, a banner, filter chips, poster shelves.
- **Filtered catalog** — `CatalogScreen` (`33-filter-results.png`). Title, a summary line, a sort row, a
  poster grid.
- **Title (film or series)** — `SeriesScreen` (`06-title.png`, `07-episodes.png`, `28-rating-entry.png`).
  Player with the poster, name, metadata and genres, the Watch button, seasons and episodes, extra
  videos, rating, cast and crew, languages and quality, similar titles.
- **Person** — `ActorScreen`. A person's header and filmography. Only for a person.
- **Subscription** — `SubscriptionScreen` (`08-subscription.png`, `19-subscriptions.png`). Hero art, the
  subscription name, tariff cards, the price button, what is included and what is not, partner
  offers, shelves of titles in the subscription, payment rows.
- **Subscriptions list** — `SubscriptionsScreen`. The subscriptions the account has and can add.
- **Offer or purchase** — `OfferScreen`, `PurchaseScreen`. The offer art, the price, the button, the terms line.
- **My ivi** — `MyScreen` (`14-my-ivi.png`). Continue watching, watchlist, purchases, downloads, history:
  each a shelf of posters. Tab bar.
- **Downloads** — `DownloadsScreen`, `EpisodesScreen` (`15-downloads.png`, `31-download-options.png`). The
  downloaded titles as rows; a download sheet has quality, season and episode rows and one button.
- **Watch history** — `MyScreen` (`16-history.png`). Title and the watched rows.
- **Account** — `ProfileNewScreen` (`17-account.png`, `21-account-services.png`). Avatar and name, the
  switch-account row, promo cards, service rows and the tile grid.
- **Settings** — `SettingsScreen`, `NotificationSettingsScreen` (`18-settings.png`). App-icon strip, PIN rows,
  storage bar, download rows, notification switches.
- **Notifications** — `NotificationsScreen`. The notification list.
- **TV** — `HomeScreen` (`22-tv.png`, `23-tv-channel.png`). Tabs and channel or poster shelves; a channel
  is its logo strip, the current program, the TV guide button and an about text.
- **Books and audio** — `HomeScreen` (`09-books.png`, `10-book-detail.png`, `11-audio-player.png`,
  `13-mini-player.png`). Featured cover, chips and shelves; a book is its cover, title, metadata,
  Listen button and synopsis; the player is cover, title, scrubber and controls.
- **Shorts** — `ShortsFeedScreen`. The full-screen vertical feed.
- **Support, survey, invitation** — `SupportScreen`, `SurveyScreen`, `InvitationScreen`.

## Task screens

These are focused in the real app: the control, its button and one line. The rest of the screen is
empty there too.

- **Sign in** — `AuthScreen`.
- **Promo code** — `SettingsScreen` chrome (`20-promo.png`). One field, one button, one legal line.
- **PIN** — `SettingsScreen` chrome (`34-pin-form.png`). One switch and the Set PIN button.
- **Create a kids account** — `ProfileNewScreen` chrome (`27-kid-create.png`). One name field, one button.
- **Accounts** — `ProfileNewScreen` (`25-profiles.png`). Two tabs, the account rows, one button.
- **Empty kids tab** — (`26-kids-empty.png`). One icon, one sentence, one button.
- **Filter sheet** — `FiltersScreen` (`04-filters.png`, `32-filter-selected.png`). Chips and collapsed rows
  (Year, Country, Quality), one Show results button. Not an open form.
- **Rating sheet** — (`29-recommendation-rating.png`, `30-rating-preferences.png`). Ten stars, four
  checkboxes, one Rate button; after a score, a big numeral above them.
- **Sheets** — chapters (`12-chapters.png`), TV guide (`24-tv-guide.png`): a title and a list, a close
  control, no tab bar.
