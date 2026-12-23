import { useState } from 'react';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Navbar } from '@ds/components/Navbar';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { CandidateOutcomeHero } from './components/CandidateOutcomeHero';

type Offer = 'discount' | 'plan' | 'pause';
type PauseMonths = '1' | '2' | '3';

type Outcome = {
    tone: 'success' | 'paused';
    icon: 'success' | 'pause';
    title: string;
    text: string;
    fact: string;
    priceTitle: string;
    priceValue: string;
    nextPayment: string;
    afterTitle: string;
    afterValue: string;
};

const PAUSES: Record<PauseMonths, { length: string; resumeDate: string }> = {
    '1': { length: '1\u00a0month', resumeDate: '18\u00a0November' },
    '2': { length: '2\u00a0months', resumeDate: '18\u00a0December' },
    '3': { length: '3\u00a0months', resumeDate: '18\u00a0January\u00a02027' },
};

function readSaved(key: string): string | null {
    try {
        return window.sessionStorage.getItem(key);
    } catch {
        return null;
    }
}

function readOffer(): Offer {
    const saved = readSaved('ivi_cancel_offer');
    return saved === 'plan' || saved === 'pause' ? saved : 'discount';
}

function readPauseMonths(): PauseMonths {
    const saved = readSaved('ivi_pause_months');
    return saved === '2' || saved === '3' ? saved : '1';
}

function getOutcome(offer: Offer, months: PauseMonths): Outcome {
    if (offer === 'pause') {
        const { length, resumeDate } = PAUSES[months];
        return {
            tone: 'paused',
            icon: 'pause',
            title: 'Your pause is set',
            text: `Keep watching until 18\u00a0October. Then there are no charges for ${length}.`,
            fact: `Resumes on ${resumeDate}`,
            priceTitle: 'During the pause',
            priceValue: 'No charges',
            nextPayment: `${resumeDate}, 399\u00a0₽`,
            afterTitle: 'After the pause',
            afterValue: 'Resumes automatically at 399\u00a0₽ per month',
        };
    }

    if (offer === 'plan') {
        return {
            tone: 'success',
            icon: 'success',
            title: "You're switching to ivi\u00a0Light",
            text: 'Your current plan works until 18\u00a0October, then ivi\u00a0Light begins.',
            fact: '249\u00a0₽ per month',
            priceTitle: 'New price',
            priceValue: '249\u00a0₽ per month instead of 399\u00a0₽',
            nextPayment: '18\u00a0October, 249\u00a0₽',
            afterTitle: 'After that',
            afterValue: '249\u00a0₽ every month',
        };
    }

    return {
        tone: 'success',
        icon: 'success',
        title: 'Your discount is applied',
        text: 'You keep everything in ivi and pay half price for 3\u00a0months.',
        fact: '199\u00a0₽ per month',
        priceTitle: 'New price',
        priceValue: '199\u00a0₽ per month instead of 399\u00a0₽',
        nextPayment: '18\u00a0October, 199\u00a0₽',
        afterTitle: 'After the offer',
        afterValue: '399\u00a0₽ per month from 18\u00a0January\u00a02027',
    };
}

/**
 * ## Page: Offer applied
 *
 * Result of an accepted retention offer: what was applied, what will be charged and when.
 * Reads the saved offer and pause length once on mount and never changes them.
 */
function OfferAppliedScreen() {
    const [outcome] = useState<Outcome>(() => getOutcome(readOffer(), readPauseMonths()));

    const openSubscription = () => {
        window.location.hash = 'my_subscription';
    };
    const openOffers = () => {
        window.location.hash = 'retention_offer';
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    size="large"
                    style="title"
                    showTitle
                    title={'\u00a0'}
                    showBackButton={false}
                    showExtraButton={false}
                    showCloseButton
                    closeButtonPosition="right"
                    onCloseClick={openSubscription}
                />
            </Sticky>

            <CandidateOutcomeHero
                tone={outcome.tone}
                icon={outcome.icon}
                title={outcome.title}
                text={outcome.text}
                factValue={outcome.fact}
                spacingTop={4}
                spacingBottom={8}
            />

            <CellGroup title="Terms" sidePadding="Default" spacingTop={0} spacingBottom={6}>
                <Cell
                    title={outcome.priceTitle}
                    subtitle={outcome.priceValue}
                    subtitleLines="two"
                    iconSize={20}
                    leftSide={<PaymentIcon name="discount" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title="Next payment"
                    subtitle={outcome.nextPayment}
                    subtitleLines="two"
                    iconSize={20}
                    leftSide={<PaymentIcon name="history" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title={outcome.afterTitle}
                    subtitle={outcome.afterValue}
                    subtitleLines="two"
                    iconSize={20}
                    leftSide={<PaymentIcon name="payment" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    title="Payment method"
                    subtitle={'Visa\u00a0···\u00a04790'}
                    subtitleLines="two"
                    iconSize={20}
                    leftSide={<PaymentIcon name="card" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <Sticky side="bottom">
                <Section background="Primary" gap="Small" spacingTop={3} spacingBottom={6}>
                    <Button style="primary" size={48} fullWidth label="Done" onClick={openSubscription} />
                    <Button
                        style="secondaryOverlay"
                        size={48}
                        fullWidth
                        label="Change offer"
                        onClick={openOffers}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { OfferAppliedScreen };
