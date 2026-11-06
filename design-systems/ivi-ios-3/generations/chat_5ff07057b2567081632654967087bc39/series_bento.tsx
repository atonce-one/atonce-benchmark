import { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { MatchRating } from '@ds/components/MatchRating';
import { Button } from '@ds/components/Button';
import { SimpleTile } from '@ds/components/SimpleTile';
import { Series } from '@ds/components/Series';
import { RatingPlate } from '@ds/components/RatingPlate';
import { AgeBadge } from '@ds/components/AgeBadge';
import { PlayerIcon } from '@ds/components/PlayerIcon';
import { Avatar } from '@ds/components/Avatar';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { PosterApp } from '@ds/components/PosterApp';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Series — Bento detail
 *
 * Breaking Bad as a two-column bento grid: one hero tile with the only primary Watch button,
 * then seasons, synopsis, ratings, trailer, cast, facts, actions and similar series tiles.
 */
function SeriesBentoScreen() {
    const [season, setSeason] = useState(0);
    const [started, setStarted] = useState(false);

    const castPhoto = '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content';

    const cast = [
        { name: 'Bryan Cranston', role: 'Walter' },
        { name: 'Aaron Paul', role: 'Jesse' },
        { name: 'Anna Gunn', role: 'Skyler' },
        { name: 'Vince Gilligan', role: 'Creator' },
    ];

    const facts = [
        { label: 'Genre', value: 'Drama, Crime' },
        { label: 'Years', value: '2008–2013' },
        { label: 'Country', value: 'USA' },
        { label: 'Seasons', value: '5' },
    ];

    return (
        <>
            <Sticky side="top" disableBodyPadding>
                <Navbar
                    showStatusBar
                    showBackButton
                    surface="transparent"
                    onBackClick={() => window.history.back()}
                />
            </Sticky>

            <Section sidePadding="Default" gap="Small">
                <div className="flex flex-col gap-2">
                    <div className="flex flex-col overflow-hidden rounded-lg bg-surface-base-plate">
                        <img
                            src="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                            alt="Breaking Bad key art"
                            className="aspect-392/320 w-full object-cover"
                        />
                        <div className="flex flex-col gap-3 p-4">
                            <div className="flex flex-col gap-1">
                                <span className="text-caption text-text-base-tertiary">Series</span>
                                <h1 className="text-title-m font-bold text-text-base-primary">Breaking Bad</h1>
                            </div>
                            <div className="flex items-center gap-2">
                                <RatingPlate source="ivi" rating={9.2} />
                                <MatchRating percent={84} />
                                <span className="text-callout text-text-base-secondary">{'2008 · 18+ · 5\u00a0seasons'}</span>
                            </div>
                            <Button
                                style="primary"
                                size={56}
                                fullWidth
                                label={started ? 'Continue watching' : 'Watch'}
                                secondaryText={started ? 'S1 E3 · 21\u00a0min left' : 'S1 E1'}
                                iconMode="withIcon"
                                icon={<PlayerIcon name="play" size={20} />}
                                onClick={() => setStarted(true)}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 rounded-lg bg-surface-base-plate p-4">
                        <div className="flex items-baseline justify-between gap-2">
                            <h2 className="text-subtitle font-bold text-text-base-primary">Seasons & episodes</h2>
                            <span className="text-footnote text-text-base-tertiary">{'62\u00a0episodes'}</span>
                        </div>
                        <div className="flex gap-2 overflow-x-auto scrollbar-none">
                            {[0, 1, 2, 3, 4].map((i) => (
                                <SimpleTile
                                    key={i}
                                    label={`Season ${i + 1}`}
                                    showIcon={false}
                                    status={season === i ? 'selected' : 'idle'}
                                    onClick={() => setSeason(i)}
                                />
                            ))}
                        </div>
                        <div className="flex flex-col gap-2">
                            <span className="text-caption text-text-base-tertiary">Next episode</span>
                            <Series
                                type="horizontalPoster"
                                posterUrl="/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg"
                                title="Episode 2. Cat's in the Bag"
                                duration={'48\u00a0min'}
                                seasonInfo="Season 1, episode 2"
                                progress={35}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-2 rounded-lg bg-surface-base-plate p-4">
                        <h2 className="text-subtitle font-bold text-text-base-primary">About the series</h2>
                        <p className="line-clamp-3 text-body-relaxed text-text-base-secondary">
                            Walter White, a high-school chemistry teacher in Albuquerque, gets a terminal diagnosis and starts cooking methamphetamine to provide for his family. A careful family man turns, step by step, into a cold-blooded drug lord.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        <div className="flex aspect-square flex-col justify-between rounded-lg bg-surface-base-plate p-4">
                            <span className="text-caption text-text-base-tertiary">Ratings</span>
                            <div className="flex flex-col gap-3">
                                <div className="flex items-center gap-2">
                                    <RatingPlate source="ivi" rating={9.2} />
                                    <span className="text-footnote text-text-base-secondary">ivi</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <RatingPlate source="imdb" rating={9.5} />
                                    <span className="text-footnote text-text-base-secondary">IMDb</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <AgeBadge age="18+" />
                                <span className="text-footnote text-text-base-tertiary">Age rating</span>
                            </div>
                        </div>
                        <div className="relative aspect-square overflow-hidden rounded-lg bg-surface-base-plate">
                            <img
                                src="/asset-manager/ivi/ios/files/13klinicheskaya/trailer1.jpg"
                                alt="Breaking Bad trailer still"
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-surface-overlay-black24" />
                            <div className="relative flex h-full flex-col justify-between p-4">
                                <span className="text-caption text-text-base-primary">Trailer</span>
                                <div className="flex justify-center">
                                    <PlayerIcon name="play" size={40} />
                                </div>
                                <span className="text-footnote text-text-base-primary">{'2\u00a0min'}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 rounded-lg bg-surface-base-plate p-4">
                        <h2 className="text-subtitle font-bold text-text-base-primary">Cast & Crew</h2>
                        <div className="grid grid-cols-4 gap-2">
                            {cast.map((person) => (
                                <div key={person.name} className="flex min-w-0 flex-col items-center gap-2">
                                    <Avatar size="flare" imageSrc={castPhoto} alt={person.name} />
                                    <div className="flex w-full flex-col items-center">
                                        <span className="w-full truncate text-center text-caption text-text-base-primary">{person.name}</span>
                                        <span className="w-full truncate text-center text-caption text-text-base-tertiary">{person.role}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 rounded-lg bg-surface-base-plate p-4">
                        <h2 className="text-subtitle font-bold text-text-base-primary">Details</h2>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-3">
                            {facts.map((fact) => (
                                <div key={fact.label} className="flex min-w-0 flex-col gap-1">
                                    <span className="text-caption text-text-base-tertiary">{fact.label}</span>
                                    <span className="truncate text-callout text-text-base-primary">{fact.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                        <button type="button" className="flex flex-col items-center gap-2 rounded-lg bg-surface-base-plate p-4">
                            <DefaultIcon name="favorite" size={20} />
                            <span className="text-caption text-text-base-primary">Add to list</span>
                        </button>
                        <button type="button" className="flex flex-col items-center gap-2 rounded-lg bg-surface-base-plate p-4">
                            <DefaultIcon name="download" size={20} />
                            <span className="text-caption text-text-base-primary">Download</span>
                        </button>
                        <button type="button" className="flex flex-col items-center gap-2 rounded-lg bg-surface-base-plate p-4">
                            <DefaultIcon name="share" size={20} />
                            <span className="text-caption text-text-base-primary">Share</span>
                        </button>
                    </div>

                    <div className="flex flex-col gap-4 rounded-lg bg-surface-base-plate p-4">
                        <h2 className="text-subtitle font-bold text-text-base-primary">Similar series</h2>
                        <div className="grid grid-cols-3 gap-2">
                            <PosterApp
                                className="w-full min-w-0"
                                imageSrc="/asset-manager/ivi/ios/files/posters/se7en_1995.jpg"
                                alt="Se7en"
                                showTextBadge
                                textBadgeText="Original"
                                textBadgeVariant="hanoi"
                            />
                            <PosterApp
                                className="w-full min-w-0"
                                imageSrc="/asset-manager/ivi/ios/files/posters/parasite_2019.jpg"
                                alt="Parasite"
                                showAgeBadge
                                ageBadgeValue="18+"
                            />
                            <PosterApp
                                className="w-full min-w-0"
                                imageSrc="/asset-manager/ivi/ios/files/posters/city_of_god_2002.jpg"
                                alt="City of God"
                                showAgeBadge
                                ageBadgeValue="18+"
                            />
                        </div>
                    </div>
                </div>
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { SeriesBentoScreen };
