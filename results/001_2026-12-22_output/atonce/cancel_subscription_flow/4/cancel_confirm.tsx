import { useEffect, useState } from 'react';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateOutcomeHero } from './components/CandidateOutcomeHero';

/**
 * ## Page: Cancel anyway
 *
 * Last step of the cancellation flow. States the access end date, then completes the
 * cancellation in place: the message changes, Back goes away and the tab bar returns.
 */
function CancelConfirmScreen() {
    const [cancelled, setCancelled] = useState(false);

    useEffect(() => {
        if (!cancelled) return;
        window.scrollTo(0, 0);
        document.body.scrollTop = 0;
    }, [cancelled]);

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    size="small"
                    showBackButton={!cancelled}
                    backButtonText="Back"
                    onBackClick={() => {
                        window.location.hash = 'retention_offer';
                    }}
                />
            </Sticky>

            <CandidateOutcomeHero
                tone="neutral"
                title={cancelled ? 'Subscription cancelled' : 'Your access ends on 18\u00a0October'}
                highlight={cancelled ? 'Access until 18\u00a0October' : '12\u00a0days left to watch'}
                text={
                    cancelled
                        ? 'Come back anytime, your watchlist will be waiting.'
                        : 'Come back anytime, we will be glad to see you.'
                }
            />

            <CellGroup title="What happens next" sidePadding="Default">
                <Cell
                    size="regular"
                    style="primary"
                    title="Access to ivi"
                    subtitle="Everything works until this date"
                    meta={'18\u00a0October'}
                    iconSize={20}
                    leftSide={<DefaultIcon name="clock" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Further charges"
                    subtitle="Your card will not be charged again"
                    meta="None"
                    iconSize={20}
                    leftSide={<DefaultIcon name="certificate" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="History and watchlist"
                    subtitle="Waiting for you if you return"
                    meta="Kept"
                    iconSize={20}
                    leftSide={<DefaultIcon name="favorite" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            {cancelled && (
                <Section>
                    <Button
                        style="secondaryOverlay"
                        size={48}
                        fullWidth
                        label="Resume subscription"
                        onClick={() => {
                            window.location.hash = 'my_subscription';
                        }}
                    />
                </Section>
            )}

            {cancelled ? (
                <Sticky key="tabs" side="bottom">
                    <TabBarApp activeIndex={3} animateOnScroll={false} parentBottomPadding={0} />
                </Sticky>
            ) : (
                <Sticky key="actions" side="bottom">
                    <Section background="Primary" gap="Small" spacingTop={3} spacingBottom={8}>
                        <Button
                            style="primary"
                            size={48}
                            fullWidth
                            label="Keep subscription"
                            onClick={() => {
                                window.location.hash = 'my_subscription';
                            }}
                        />
                        <Button
                            style="secondaryOverlay"
                            size={48}
                            fullWidth
                            label="Cancel anyway"
                            onClick={() => setCancelled(true)}
                        />
                    </Section>
                </Sticky>
            )}
        </>
    );
}

export { CancelConfirmScreen };
