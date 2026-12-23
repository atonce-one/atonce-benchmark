import { useEffect, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Navbar } from '@ds/components/Navbar';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { CandidateAccessCountdown } from './components/CandidateAccessCountdown';

/**
 * ## Page: Cancel anyway
 *
 * The last step of the cancellation flow. The same page shows the final question and, once
 * confirmed, the cancelled state with the access end date and a way to resume.
 */
function CancelFinalScreen() {
    const [cancelled, setCancelled] = useState(false);

    useEffect(() => {
        if (!cancelled) return;
        window.scrollTo(0, 0);
        document.body.scrollTop = 0;
    }, [cancelled]);

    const openMySubscription = () => {
        window.location.hash = 'my_subscription';
    };

    return (
        <>
            <Sticky side="top">
                {cancelled ? (
                    <Navbar showStatusBar surface="opaque" showNavigation={false} />
                ) : (
                    <Navbar
                        showStatusBar
                        surface="opaque"
                        showBackButton
                        backButtonStyle="default"
                        backButtonText="Back"
                        onBackClick={() => {
                            window.location.hash = 'retention_offer';
                        }}
                    />
                )}
            </Sticky>

            <Section spacingTop={2} spacingBottom={5}>
                <BlockHeader
                    header={cancelled ? 'Your subscription is cancelled' : 'Cancel your subscription?'}
                    size="page"
                    composition="subheader"
                    subheader={'You can watch until 18\u00A0November. Come back anytime.'}
                    arrowMode="none"
                />
            </Section>

            <Section spacingBottom={6}>
                <CandidateAccessCountdown
                    daysLeft={9}
                    unit="days left"
                    text={'Access until 18\u00A0November'}
                    periodDays={31}
                    startLabel={'18\u00A0October'}
                    endLabel={'18\u00A0November'}
                    endingSoonDays={3}
                />
            </Section>

            <CellGroup
                appearance="plate"
                sidePadding="Default"
                title={cancelled ? 'What happens next' : 'After you cancel'}
                spacingBottom={6}
            >
                <Cell
                    size="regular"
                    title={'Watch until 18\u00A0November'}
                    subtitle={'Films, series and your 12\u00A0downloads'}
                    iconSize={20}
                    leftSide={<DefaultIcon name="clock" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    title="No more charges"
                    subtitle={'399\u00A0₽ won’t be charged on 18\u00A0November'}
                    iconSize={20}
                    leftSide={<PaymentIcon name="card" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    title="Watch history and My list are kept"
                    subtitle="Pick up where you left off if you return"
                    iconSize={20}
                    leftSide={<DefaultIcon name="favorite" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <Sticky side="bottom">
                <Section background="Primary" gap="Tight" spacingTop={2} spacingBottom={4}>
                    {cancelled ? (
                        <Button
                            key="resume"
                            style="primary"
                            size={48}
                            fullWidth
                            label="Resume subscription"
                            onClick={openMySubscription}
                        />
                    ) : (
                        <>
                            <Button
                                key="keep"
                                style="primary"
                                size={48}
                                fullWidth
                                label="Keep my subscription"
                                onClick={openMySubscription}
                            />
                            <Button
                                key="cancel"
                                style="secondaryOverlay"
                                size={48}
                                fullWidth
                                label="Cancel anyway"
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
