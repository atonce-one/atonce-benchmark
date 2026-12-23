import { useState } from 'react';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Navbar } from '@ds/components/Navbar';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateOutcomeHero } from './components/CandidateOutcomeHero';

/**
 * ## Page: Cancel anyway
 *
 * Last step of the cancellation flow. The farewell hero and the bottom actions change in place
 * once the cancellation is confirmed; the access date and the list of what happens next stay.
 */
function CancelFinalScreen() {
    const [isCancelled, setIsCancelled] = useState(false);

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
                    size="small"
                    showNavigation={!isCancelled}
                    showBackButton={!isCancelled}
                    backButtonText="Back"
                    onBackClick={openRetentionOffer}
                    showTitle={false}
                    showExtraButton={false}
                    showCloseButton={false}
                />
            </Sticky>

            <CandidateOutcomeHero
                tone="farewell"
                title={isCancelled ? 'Subscription cancelled' : 'Cancel anyway?'}
                text={
                    isCancelled
                        ? 'Thank you for watching with us. Come back anytime.'
                        : 'You can keep watching until your paid period ends. Come back anytime.'
                }
                dateText={'Access until 14\u00A0June'}
            />

            <CellGroup appearance="plate" sidePadding="Default">
                <Cell
                    title={'Access until 14\u00A0June'}
                    subtitle="Films, series and downloads work as before"
                    subtitleLines="two"
                    meta={'9\u00A0days'}
                    iconSize={20}
                    leftSide={<DefaultIcon name="clock" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title="No further charges"
                    subtitle={'399\u00A0₽ will not be charged on 14\u00A0June'}
                    subtitleLines="two"
                    iconSize={20}
                    leftSide={<PaymentIcon name="payment" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title="Watch history and watchlist"
                    subtitle="Saved for when you return"
                    subtitleLines="two"
                    iconSize={20}
                    leftSide={<DefaultIcon name="favorite" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <Sticky side="bottom">
                <Section background="Primary" gap="Small" spacingTop={3} spacingBottom={2}>
                    {isCancelled ? (
                        <Button
                            key="restore"
                            style="primary"
                            size={48}
                            fullWidth
                            label="Restore subscription"
                            onClick={openMySubscription}
                        />
                    ) : (
                        <>
                            <Button
                                key="keep"
                                style="primary"
                                size={48}
                                fullWidth
                                label="Keep subscription"
                                onClick={openMySubscription}
                            />
                            <Button
                                key="cancel"
                                style="secondaryOverlay"
                                size={48}
                                fullWidth
                                label="Cancel anyway"
                                onClick={() => setIsCancelled(true)}
                            />
                        </>
                    )}
                </Section>
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export { CancelFinalScreen };
