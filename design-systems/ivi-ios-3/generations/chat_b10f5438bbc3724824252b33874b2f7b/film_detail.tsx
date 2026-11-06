import { useState } from 'react';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { Section } from '@ds/components/Section';
import { PosterApp } from '@ds/components/PosterApp';
import { Button } from '@ds/components/Button';
import { GradeIcon } from '@ds/components/GradeIcon';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { CastAndCrew } from '@ds/components/CastAndCrew';
import { BlockHeader } from '@ds/components/BlockHeader';
import { UserReview } from '@ds/components/UserReview';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';
import { CandidateRatingHistogram } from './components/CandidateRatingHistogram';
import { CandidateStarRating } from './components/CandidateStarRating';

/**
 * ## Page: Film
 *
 * Editorial film page: backdrop hero with back button, poster beside the title facts,
 * personal actions, community rating histogram, cast and top reviews.
 */
function FilmDetailScreen() {
    const [liked, setLiked] = useState(false);
    const [watchlisted, setWatchlisted] = useState(false);
    const still = '/api/v0/assets/by-global-id/gid_asset_b415757a64dd45128c5f0f55ba4444c8/content';
    const avatar = '/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content';
    const fullWidth = 'w-full [&>*]:w-full [&>*]:max-w-none';
    return (
        <>
            <PlayerAndActions
                statusBarLayout="compact"
                posterSrc={still}
                slides={[{ posterSrc: still }]}
                showBackButton
                showVolumeButton={false}
                showBadge={false}
                autoPlay={false}
                actions={['share']}
                onBack={() => window.history.back()}
            />

            <Section spacingTop={4} spacingBottom={6} gap="Medium">
                <div className="flex w-full items-end gap-4">
                    <PosterApp imageSrc={still} alt="Dune: Part Two poster" width={104} loading="eager" />
                    <div className="flex min-w-0 flex-1 flex-col gap-2 font-sans">
                        <span className="text-label font-medium text-text-base-tertiary">FILM · 2024</span>
                        <h1 className="text-title-m font-bold text-text-base-primary">Dune: Part Two</h1>
                        <span className="text-callout font-regular text-text-base-secondary">
                            Directed by <span className="font-medium text-text-base-primary">Denis Villeneuve</span>
                        </span>
                        <span className="text-caption font-regular text-text-base-tertiary">2h 46m · Sci-Fi, Adventure, Drama</span>
                    </div>
                </div>
                <p className="font-sans text-body-relaxed font-regular text-text-base-secondary">
                    Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he must prevent a terrible future only he can foresee.
                </p>
            </Section>

            <Section spacingTop={0} spacingBottom={6}>
                <div className="flex w-full gap-2">
                    <div className="flex-1">
                        <Button label="Log" style="primary" size={48} fullWidth href="log_film" />
                    </div>
                    <div className="flex-1">
                        <Button
                            label="Watchlist"
                            style="secondaryOverlay"
                            size={48}
                            fullWidth
                            iconMode="withIcon"
                            icon={<DefaultIcon name="favorite" size={20} />}
                            ariaPressed={watchlisted}
                            onClick={() => setWatchlisted(!watchlisted)}
                        />
                    </div>
                    <div className="flex-1">
                        <Button
                            label="Like"
                            style="secondaryOverlay"
                            size={48}
                            fullWidth
                            iconMode="withIcon"
                            icon={<GradeIcon name={liked ? 'heart_solid' : 'heart'} size={20} />}
                            ariaPressed={liked}
                            onClick={() => setLiked(!liked)}
                        />
                    </div>
                </div>
            </Section>

            <CandidateRatingHistogram
                header="Ratings"
                average="4.4"
                totalLabel="412K ratings"
                buckets={[1800, 2400, 3100, 5600, 8900, 21400, 46200, 98300, 121500, 103000]}
                spacingBottom={6}
            />

            <CastAndCrew
                layout="detail"
                header="Cast"
                people={[
                    { name: 'Timothée', surname: 'Chalamet', quantity: 'Paul Atreides', photoUrl: avatar },
                    { name: 'Zendaya', surname: '', quantity: 'Chani', photoUrl: avatar },
                    { name: 'Rebecca', surname: 'Ferguson', quantity: 'Lady Jessica', photoUrl: avatar },
                    { name: 'Javier', surname: 'Bardem', quantity: 'Stilgar', photoUrl: avatar },
                    { name: 'Austin', surname: 'Butler', quantity: 'Feyd-Rautha', photoUrl: avatar },
                    { name: 'Florence', surname: 'Pugh', quantity: 'Princess Irulan', photoUrl: avatar },
                    { name: 'Josh', surname: 'Brolin', quantity: 'Gurney Halleck', photoUrl: avatar },
                    { name: 'Stellan', surname: 'Skarsgård', quantity: 'Baron Harkonnen', photoUrl: avatar },
                ]}
            />

            <Section spacingTop={6} spacingBottom={6} gap="Medium">
                <BlockHeader header="Top reviews" size="section" arrowMode="outsideTitle" />
                <a href="review_detail" className="flex w-full flex-col gap-2">
                    <div className="flex items-center justify-between font-sans">
                        <CandidateStarRating value={5} size={12} ariaLabel="Rated by Margot" />
                        <span className="text-caption font-regular text-text-base-tertiary">2.4K likes</span>
                    </div>
                    <div className={fullWidth}>
                        <UserReview
                            type="comment"
                            authorName="Margot Lindqvist"
                            avatarUrl={avatar}
                            date="2024-03-02"
                            text="Villeneuve shoots sand like Lean shot it, and then turns the arena sequence into black-and-white expressionism. Blockbuster filmmaking with the patience of an art film."
                        />
                    </div>
                </a>
                <a href="review_detail" className="flex w-full flex-col gap-2">
                    <div className="flex items-center justify-between font-sans">
                        <CandidateStarRating value={4} size={12} ariaLabel="Rated by Theo" />
                        <span className="text-caption font-regular text-text-base-tertiary">1.1K likes</span>
                    </div>
                    <div className={fullWidth}>
                        <UserReview
                            type="comment"
                            authorName="Theo Marchetti"
                            avatarUrl={avatar}
                            date="2024-03-05"
                            text="The sound design alone deserves a pilgrimage to the biggest screen you can find. Paul's turn is chilling precisely because the film refuses to let you cheer for him."
                        />
                    </div>
                </a>
                <a href="review_detail" className="flex w-full flex-col gap-2">
                    <div className="flex items-center justify-between font-sans">
                        <CandidateStarRating value={3.5} size={12} ariaLabel="Rated by Ines" />
                        <span className="text-caption font-regular text-text-base-tertiary">684 likes</span>
                    </div>
                    <div className={fullWidth}>
                        <UserReview
                            type="comment"
                            authorName="Inès Okafor"
                            avatarUrl={avatar}
                            date="2024-03-11"
                            text="Monumental images, thinner characters. Feyd-Rautha steals every scene, and I wanted far more time with Chani's doubt."
                        />
                    </div>
                </a>
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { FilmDetailScreen };
