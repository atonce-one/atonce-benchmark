import { useState } from 'react';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Navbar } from '@ds/components/Navbar';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { CandidateOutcomeHero } from './components/CandidateOutcomeHero';

type Outcome = 'discount' | 'basic_plan' | 'pause';
type PauseMonths = 1 | 2 | 3;

const readOutcome = (): Outcome => {
    try {
        const stored = window.sessionStorage.getItem('ivi_cancel_outcome');
        return stored === 'basic_plan' || stored === 'pause' ? stored : 'discount';
    } catch {
        return 'discount';
    }
};

const readPauseMonths = (): PauseMonths => {
    try {
        const stored = window.sessionStorage.getItem('ivi_pause_months');
        if (stored === '2') return 2;
        if (stored === '3') return 3;
        return 1;
    } catch {
        return 1;
    }
};

const PAUSE_LENGTH: Record<PauseMonths, string> = {
    1: '1\u00a0month',
    2: '2\u00a0months',
    3: '3\u00a0months',
};

const RESUME_DATE: Record<PauseMonths, string> = {
    1: '12\u00a0July',
    2: '12\u00a0August',
    3: '12\u00a0September',
};

const CARD = 'Card\u00a0···\u00a04790';

/**
 * ## Page: Offer applied
 *
 * The success state of the cancellation flow: the subscription is kept. States what changed for the
 * applied discount, the cheaper plan or the pause.
 */
function OfferAppliedScreen() {
    const [outcome] = useState(readOutcome);
    const [pauseMonths] = useState(readPauseMonths);
    const resumeDate = RESUME_DATE[pauseMonths];

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showNavigation={false}
                    surface="opaque"
                    size="small"
                    showBackButton={false}
                    showTitle={false}
                    showExtraButton={false}
                    showCloseButton={false}
                />
            </Sticky>

            {outcome === 'discount' && (
                <CandidateOutcomeHero
                    tone="success"
                    title="50% off is on"
                    text={
                        'You pay 199\u00a0₽ a month for the next 3\u00a0months. Everything in ivi\u00a0Premium stays.'
                    }
                />
            )}
            {outcome === 'basic_plan' && (
                <CandidateOutcomeHero
                    tone="success"
                    title={"You're moving to ivi\u00a0Basic"}
                    text={"ivi\u00a0Premium works until 12\u00a0June. After that it's 249\u00a0₽ a month."}
                />
            )}
            {outcome === 'pause' && (
                <CandidateOutcomeHero
                    tone="pause"
                    title="Your pause is set"
                    text={`You can watch until 12\u00a0June. The subscription resumes on ${resumeDate}.`}
                />
            )}

            {outcome === 'pause' ? (
                <CellGroup title="New terms" appearance="plate" sidePadding="Default">
                    <Cell
                        size="regular"
                        title="Pause length"
                        meta={PAUSE_LENGTH[pauseMonths]}
                        iconSize={20}
                        leftSide={<PaymentIcon name="rent" size={20} />}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        size="regular"
                        title="Resumes on"
                        meta={resumeDate}
                        iconSize={20}
                        leftSide={<PaymentIcon name="show_all" size={20} />}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        size="regular"
                        title="Next charge"
                        subtitle={`399\u00a0₽ from ${CARD}`}
                        subtitleLines="two"
                        meta={resumeDate}
                        iconSize={20}
                        leftSide={<PaymentIcon name="history" size={20} />}
                        actionType="empty"
                    />
                </CellGroup>
            ) : (
                <CellGroup title="New terms" appearance="plate" sidePadding="Default">
                    <Cell
                        size="regular"
                        title="Price"
                        subtitle={
                            outcome === 'basic_plan'
                                ? 'ivi\u00a0Basic from 12\u00a0June'
                                : 'Then 399\u00a0₽ a month from 12\u00a0September'
                        }
                        subtitleLines="two"
                        meta={outcome === 'basic_plan' ? '249\u00a0₽ a\u00a0month' : '199\u00a0₽ a\u00a0month'}
                        iconSize={20}
                        leftSide={<PaymentIcon name="payment" size={20} />}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        size="regular"
                        title="Next charge"
                        meta={'12\u00a0June'}
                        iconSize={20}
                        leftSide={<PaymentIcon name="history" size={20} />}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        size="regular"
                        title="Payment method"
                        meta={CARD}
                        iconSize={20}
                        leftSide={<PaymentIcon name="card" size={20} />}
                        actionType="empty"
                    />
                </CellGroup>
            )}

            <Sticky side="bottom">
                <Section background="Primary" gap="Small" spacingTop={2} spacingBottom={4}>
                    <Button
                        label="Done"
                        style="primary"
                        size={48}
                        fullWidth
                        iconMode="noIcon"
                        onClick={() => {
                            window.location.hash = 'my_subscription';
                        }}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { OfferAppliedScreen };
