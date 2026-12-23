import { useState } from 'react';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { CandidateAccessCountdown } from './components/CandidateAccessCountdown';
import { CandidateOutcomeHero } from './components/CandidateOutcomeHero';

/**
 * ## Page: Cancel anyway
 *
 * The last step of the cancellation flow. It asks the final question and, once confirmed,
 * turns into the cancellation confirmation in place.
 */
function CancelConfirmScreen() {
    const [cancelled, setCancelled] = useState(false);

    const openRetentionOffer = () => {
        window.location.hash = 'retention_offer';
    };

    const openMySubscription = () => {
        window.location.hash = 'my_subscription';
    };

    const confirmCancellation = () => {
        try {
            window.sessionStorage.setItem('ivi_cancel_outcome', 'cancelled');
        } catch {
            // Storage can be unavailable; the screen still confirms the cancellation.
        }
        setCancelled(true);
        // The confirmation is at the top of the page, so bring it into view.
        window.scrollTo({ top: 0 });
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    size="small"
                    showTitle={false}
                    showBackButton={!cancelled}
                    backButtonText="Back"
                    onBackClick={openRetentionOffer}
                    showExtraButton={false}
                    showCloseButton={false}
                />
            </Sticky>

            <CandidateOutcomeHero
                tone="farewell"
                icon="exit"
                title={cancelled ? 'Your subscription is cancelled' : 'Cancel ivi Premium?'}
                text={
                    cancelled
                        ? "You can still watch until 12\u00a0June. Come back anytime, we'll keep your place."
                        : 'You can keep watching until 12\u00a0June. Come back anytime.'
                }
                spacingTop={4}
                spacingBottom={6}
            />

            <CandidateAccessCountdown
                daysLeft={8}
                totalDays={31}
                caption="days left"
                endText={'Access ends on 12\u00a0June'}
                startLabel={'12\u00a0May'}
                endLabel={'12\u00a0June'}
                ariaLabel="Paid period from 12 May to 12 June: 23 of 31 days used, 8 days left"
            />

            <CellGroup title="When you come back" appearance="plate" sidePadding="Default">
                <Cell
                    size="regular"
                    title="Watch history and ratings"
                    subtitle="Your recommendations will pick up from here"
                    subtitleLines="two"
                    iconSize={20}
                    leftSide={<DefaultIcon name="clock" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    title="My list"
                    subtitle={'36\u00a0titles stay saved'}
                    subtitleLines="two"
                    iconSize={20}
                    leftSide={<DefaultIcon name="favorite" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    title="No further charges"
                    subtitle={"Card ···\u00a04790 won't be charged unless you resume"}
                    subtitleLines="two"
                    iconSize={20}
                    leftSide={<DefaultIcon name="lock" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <Sticky side="bottom">
                <Section background="Primary" gap="Small" spacingTop={2} spacingBottom={4}>
                    {cancelled ? (
                        <Button
                            key="back-to-subscription"
                            style="primary"
                            size={48}
                            fullWidth
                            label="Back to my subscription"
                            onClick={openMySubscription}
                        />
                    ) : (
                        <>
                            <Button
                                style="primary"
                                size={48}
                                fullWidth
                                label="Keep my subscription"
                                onClick={openMySubscription}
                            />
                            <Button
                                style="secondaryOverlay"
                                size={48}
                                fullWidth
                                label="Cancel anyway"
                                onClick={confirmCancellation}
                            />
                        </>
                    )}
                </Section>
            </Sticky>
        </>
    );
}

export { CancelConfirmScreen };
