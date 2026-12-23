import { useEffect, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { CandidateDaysLeftMeter } from './components/CandidateDaysLeftMeter';
import { CandidateOutcomeHero } from './components/CandidateOutcomeHero';

/**
 * ## Page: Cancel anyway
 *
 * The last step of the cancellation flow: the final confirmation, then the calm cancelled result.
 * Both states live in page state, so every visit opens before cancelling.
 */
function CancelFinalScreen() {
    const [cancelled, setCancelled] = useState(false);

    useEffect(() => {
        if (!cancelled) return;
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
    }, [cancelled]);

    const openMySubscription = () => {
        window.location.hash = 'my_subscription';
    };
    const openRetentionOffer = () => {
        window.location.hash = 'retention_offer';
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    showBackButton={!cancelled}
                    backButtonText="Back"
                    onBackClick={openRetentionOffer}
                />
            </Sticky>

            {cancelled ? (
                <CandidateOutcomeHero
                    tone="neutral"
                    icon="check"
                    title="Subscription cancelled"
                    text="Thank you for watching with us. Come back anytime."
                    factLabel=""
                    factValue=""
                />
            ) : (
                <Section spacingTop={2} spacingBottom={5} gap="None">
                    <BlockHeader
                        header="Cancel your subscription?"
                        subheader={'You can watch until 18\u00A0October. Come back anytime.'}
                        size="page"
                        composition="subheader"
                        arrowMode="none"
                    />
                </Section>
            )}

            <CandidateDaysLeftMeter
                label="Left in your paid period"
                daysLeft={12}
                totalDays={30}
                unit="days"
                unitSingular="day"
                dateLabel="Access until"
                endDate={'18\u00A0October'}
            />

            <CellGroup title="What happens next" sidePadding="Default" spacingBottom={6}>
                <Cell
                    title="No further charges"
                    subtitle={"The 399\u00A0₽ payment on 18\u00A0October won't be taken"}
                    subtitleLines="two"
                    iconSize={20}
                    leftSide={<DefaultIcon name="clock" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title="Downloads stop playing"
                    subtitle={'3\u00A0titles, after 18\u00A0October'}
                    subtitleLines="two"
                    iconSize={20}
                    leftSide={<DefaultIcon name="download" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title="Your history stays saved"
                    subtitle="Recommendations will be here if you return"
                    subtitleLines="two"
                    iconSize={20}
                    leftSide={<DefaultIcon name="favorite" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <Sticky side="bottom">
                <Section background="Primary" gap="Small" spacingTop={3} spacingBottom={6}>
                    {cancelled ? (
                        <Button
                            key="resume"
                            label="Resume subscription"
                            style="primary"
                            size={48}
                            fullWidth
                            onClick={openMySubscription}
                        />
                    ) : (
                        <>
                            <Button
                                key="keep"
                                label="Keep subscription"
                                style="primary"
                                size={48}
                                fullWidth
                                onClick={openMySubscription}
                            />
                            <Button
                                key="cancel"
                                label="Cancel anyway"
                                style="secondaryOverlay"
                                size={48}
                                fullWidth
                                onClick={() => setCancelled(true)}
                            />
                        </>
                    )}
                </Section>
            </Sticky>
        </>
    );
}

export { CancelFinalScreen };
