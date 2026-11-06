import { useState } from 'react';
import { PlayerAndActions } from '@ds/components/PlayerAndActions';
import { Section } from '@ds/components/Section';
import { MatchRating } from '@ds/components/MatchRating';
import { TextBadge } from '@ds/components/TextBadge';
import { Button } from '@ds/components/Button';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Title — Rent or Buy
 *
 * A single film's title hero with two transactional entry points: Rent (primary) and Buy (secondary),
 * both leading to the option sheet. Step 1 of the rent/buy flow.
 */
function TitleRentBuyScreen() {
    const [favorite, setFavorite] = useState(false);
    return (
        <>
            <PlayerAndActions
                statusBarLayout="compact"
                variant="series"
                actions={['favorite', 'share']}
                isFavorite={favorite}
                onFavoriteClick={() => setFavorite(!favorite)}
                onBack={() => window.history.back()}
                posterSrc="/api/v0/assets/by-global-id/gid_asset_180493f50f984f0da971b8f2cf0267ef/content"
                slides={[
                    { posterSrc: '/api/v0/assets/by-global-id/gid_asset_180493f50f984f0da971b8f2cf0267ef/content' },
                ]}
                progress={0}
            />

            <Section spacingTop={5} spacingBottom={6} gap="Wide">
                <div className="flex flex-col items-center gap-4 font-sans">
                    <h1 className="text-center text-title-m font-bold wrap-anywhere text-text-base-primary">Dune: Part Two</h1>
                    <span className="text-caption tracking-series-metadata-overline text-text-base-tertiary">Movie</span>
                    <div className="flex w-full flex-col gap-2">
                        <div className="flex flex-wrap items-center justify-center gap-2 text-body text-text-base-secondary">
                            <MatchRating percent={91} />
                            <span className="whitespace-nowrap font-bold text-badge-beirut">8,5</span>
                            <span className="whitespace-nowrap font-regular">2024</span>
                            <span className="whitespace-nowrap font-regular">12+</span>
                            <span className="whitespace-nowrap font-regular">{'2\u00a0h 46\u00a0min'}</span>
                        </div>
                        <div className="flex flex-wrap justify-center gap-2">
                            <TextBadge variant="rolin" size="medium" paddingX="narrow" rounding="square">Sci-fi</TextBadge>
                            <TextBadge variant="rolin" size="medium" paddingX="narrow" rounding="square">Adventure</TextBadge>
                            <TextBadge variant="rolin" size="medium" paddingX="narrow" rounding="square">Drama</TextBadge>
                        </div>
                    </div>
                    <p className="text-center text-body font-regular text-text-base-primary">
                        Paul Atreides unites with Chani and the Fremen to take revenge on the conspirators who destroyed his family.
                    </p>
                </div>
            </Section>

            <Section spacingTop={0} spacingBottom={6} gap="Small">
                <Button
                    style="primary"
                    size={48}
                    textAlign="center"
                    fullWidth
                    label="Rent"
                    secondaryText={'from\u00a0199\u00a0₽'}
                />
                <Button
                    style="secondaryOverlay"
                    size={48}
                    textAlign="center"
                    fullWidth
                    label="Buy"
                    secondaryText={'599\u00a0₽'}
                />
            </Section>

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { TitleRentBuyScreen };
