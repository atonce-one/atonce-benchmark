import React, { useState } from 'react';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { Section } from '@ds/components/Section';
import { PosterApp } from '@ds/components/PosterApp';
import { Button } from '@ds/components/Button';
import { CastAndCrew } from '@ds/components/CastAndCrew';
import { BlockHeader } from '@ds/components/BlockHeader';
import { UserReview } from '@ds/components/UserReview';
import { GradeIcon } from '@ds/components/GradeIcon';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateRatingHistogram } from './components/CandidateRatingHistogram';
import { CandidateStarRating } from './components/CandidateStarRating';

/**
 * ## Page: Film detail
 *
 * Editorial film page for the film diary: backdrop hero, poster with title, year and director,
 * personal actions, community rating distribution, cast and top reviews.
 */
export default function FilmDetailScreen() {
    const [watchlisted, setWatchlisted] = useState(false);
    const [liked, setLiked] = useState(false);

    return (
        <>
            <PlayerAndActions
                statusBarLayout="compact"
                variant="series"
                actions={['share']}
                onBack={() => window.history.back()}
                posterSrc="/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content"
                slides={[
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content' },
                ]}
            />

            <Section spacingTop={4} spacingBottom={4} gap="Medium">
                <div className="flex items-end gap-4">
                    <PosterApp
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content"
                        alt="Cinema Paradiso poster"
                        width={104}
                        loading="eager"
                    />
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <span className="text-footnote font-medium text-text-base-tertiary">Film · 1988</span>
                        <h1 className="text-title-m font-bold text-text-base-primary">Cinema Paradiso</h1>
                        <span className="text-callout text-text-base-secondary">
                            Directed by <span className="font-medium text-text-base-primary">Giuseppe Tornatore</span>
                        </span>
                        <span className="text-footnote text-text-base-tertiary">Drama · Romance · 2 h 35 min</span>
                    </div>
                </div>
                <p className="text-body-relaxed text-text-base-secondary">
                    A famous film director returns to his Sicilian village for the funeral of Alfredo, the projectionist who taught him to love cinema — and finds his whole childhood waiting in the dark of the old picture house.
                </p>
                <div className="flex gap-2">
                    <div className="flex-1">
                        <Button label="Log" style="primary" size={48} fullWidth />
                    </div>
                    <div className="flex-1">
                        <Button
                            label={watchlisted ? 'On watchlist' : 'Watchlist'}
                            style="secondaryOverlay"
                            size={48}
                            fullWidth
                            ariaPressed={watchlisted}
                            onClick={() => setWatchlisted(!watchlisted)}
                        />
                    </div>
                    <div className="flex-1">
                        <Button
                            label={liked ? 'Liked' : 'Like'}
                            style="secondaryOverlay"
                            size={48}
                            fullWidth
                            ariaPressed={liked}
                            onClick={() => setLiked(!liked)}
                        />
                    </div>
                </div>
            </Section>

            <CandidateRatingHistogram
                title="Ratings"
                average={4.3}
                totalRatings="212K ratings"
                buckets={[0.01, 0.01, 0.02, 0.03, 0.06, 0.12, 0.28, 0.62, 0.84, 1]}
                spacingTop={4}
            />

            <CastAndCrew
                layout="detail"
                header="Cast"
                people={[
                    { name: 'Philippe', surname: 'Noiret', quantity: 'Alfredo', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Salvatore', surname: 'Cascio', quantity: 'Young Totò', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Marco', surname: 'Leonardi', quantity: 'Teen Totò', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Jacques', surname: 'Perrin', quantity: 'Salvatore', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Agnese', surname: 'Nano', quantity: 'Elena', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Antonella', surname: 'Attili', quantity: 'Maria', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Pupella', surname: 'Maggio', quantity: 'Old Maria', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                    { name: 'Leopoldo', surname: 'Trieste', quantity: 'Father Adelfio', photoUrl: '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content' },
                ]}
            />

            <Section spacingTop={4} spacingBottom={4} gap="Small">
                <BlockHeader header="Top reviews" subheader="Most liked this month" arrowMode="outsideTitle" />
            </Section>

            <Section spacingTop={0} spacingBottom={4} gap="Tight">
                <div className="flex items-center justify-between">
                    <CandidateStarRating value={5} size={12} showValue ariaLabel="Mira's rating" />
                    <span className="flex items-center gap-1 text-footnote text-text-base-tertiary">
                        <GradeIcon name="heart_solid" size={16} />
                        2,184 likes
                    </span>
                </div>
                <UserReview
                    type="comment"
                    authorName="Mira Kowalski"
                    avatarUrl="/api/v0/assets/by-global-id/gid_asset_83817964dd6a495ebc839e7524e13091/content"
                    text="The kissing-reel finale is a love letter to every projectionist who ever cut a film. I cried in the same place for the fourth time."
                    date="2024-11-02"
                    hasDate
                />
            </Section>

            <Section spacingTop={0} spacingBottom={4} gap="Tight">
                <div className="flex items-center justify-between">
                    <CandidateStarRating value={4.5} size={12} showValue ariaLabel="Daniel's rating" />
                    <span className="flex items-center gap-1 text-footnote text-text-base-tertiary">
                        <GradeIcon name="heart_solid" size={16} />
                        1,407 likes
                    </span>
                </div>
                <UserReview
                    type="comment"
                    authorName="Daniel Ortega"
                    avatarUrl="/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content"
                    text="Tornatore films nostalgia as a place you can visit but never live in. Morricone does the rest — and the rest is everything."
                    date="2024-10-18"
                    hasDate
                />
            </Section>

            <Section spacingTop={0} spacingBottom={6} gap="Tight">
                <div className="flex items-center justify-between">
                    <CandidateStarRating value={4} size={12} showValue ariaLabel="Ines's rating" />
                    <span className="flex items-center gap-1 text-footnote text-text-base-tertiary">
                        <GradeIcon name="heart_solid" size={16} />
                        938 likes
                    </span>
                </div>
                <UserReview
                    type="comment"
                    authorName="Ines Laurent"
                    avatarUrl="/api/v0/assets/by-global-id/gid_asset_83817964dd6a495ebc839e7524e13091/content"
                    text="Watch the director's cut once, then go back to the theatrical version. The shorter film knows what to leave in the dark."
                    date="2024-09-27"
                    hasDate
                />
            </Section>

            <div className="h-24" aria-hidden="true" />

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { FilmDetailScreen };
