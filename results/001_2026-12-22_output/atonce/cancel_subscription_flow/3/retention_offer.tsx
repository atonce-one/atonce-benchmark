import { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Navbar } from '@ds/components/Navbar';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { CandidateRetentionOffer } from './components/CandidateRetentionOffer';

type Reason = 'too_expensive' | 'nothing_to_watch' | 'technical_issues' | 'watching_elsewhere' | 'other';
type Offer = 'discount' | 'plan' | 'pause';

type ReasonCopy = {
    header: string;
    subheader: string;
    label: string;
    offer: Offer;
};

const REASONS: Record<Reason, ReasonCopy> = {
    too_expensive: {
        header: "Let's bring the price down",
        subheader: 'Keep everything you have now and pay less.',
        label: "If it's too expensive",
        offer: 'discount',
    },
    nothing_to_watch: {
        header: 'Take a break from ivi',
        subheader: 'Come back when there is more you want to watch.',
        label: "If there's nothing to watch",
        offer: 'pause',
    },
    technical_issues: {
        header: 'Sorry about the technical issues',
        subheader: "You don't have to pay while you take a break.",
        label: 'If you have technical issues',
        offer: 'pause',
    },
    watching_elsewhere: {
        header: 'Keep ivi for less',
        subheader: 'A lighter plan fits well next to another service.',
        label: "If you're watching elsewhere",
        offer: 'plan',
    },
    other: {
        header: 'Before you go',
        subheader: 'Here is something that may help you stay.',
        label: 'Our offer for you',
        offer: 'discount',
    },
};

function readReason(): Reason {
    try {
        const saved = window.sessionStorage.getItem('ivi_cancel_reason');
        if (saved !== null && Object.keys(REASONS).includes(saved)) {
            return saved as Reason;
        }
    } catch {
        // Storage is unavailable: the fallback below applies.
    }
    return 'too_expensive';
}

function saveOffer(offer: Offer, months?: string) {
    try {
        window.sessionStorage.setItem('ivi_cancel_offer', offer);
        if (months !== undefined) {
            window.sessionStorage.setItem('ivi_pause_months', months);
        }
    } catch {
        // Storage is unavailable: the next screen uses its own fallback.
    }
}

/**
 * ## Page: Personal offer
 *
 * Step 4 of the cancellation flow: one offer that answers the saved reason, the other two as rows,
 * and a quiet pinned way to continue cancelling.
 */
function RetentionOfferScreen() {
    const [reason] = useState<Reason>(readReason);
    const [lead, setLead] = useState<Offer>(REASONS[reason].offer);

    const copy = REASONS[reason];
    const reasonLabel = lead === copy.offer ? copy.label : 'Another way to stay';

    const bringForward = (offer: Offer) => {
        setLead(offer);
        window.scrollTo(0, 0);
        document.body.scrollTop = 0;
    };

    const accept = (offer: Offer, months?: string) => {
        saveOffer(offer, months);
        window.location.hash = 'offer_applied';
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    showBackButton
                    backButtonText="Back"
                    onBackClick={() => {
                        window.location.hash = 'reason_picker';
                    }}
                />
            </Sticky>

            <Section spacingTop={2} spacingBottom={5}>
                <BlockHeader size="page" composition="subheader" header={copy.header} subheader={copy.subheader} />
            </Section>

            {lead === 'discount' && (
                <CandidateRetentionOffer
                    key="discount"
                    reasonLabel={reasonLabel}
                    title={'50% off for 3\u00a0months'}
                    text="Everything in your subscription stays the same."
                    price={'199\u00a0₽'}
                    period="per month"
                    oldPrice={'399\u00a0₽'}
                    buttonLabel={'Get 50%\u00a0off'}
                    terms={'From 18\u00a0October. Then 399\u00a0₽ per month from 18\u00a0January\u00a02027.'}
                    onAccept={() => accept('discount')}
                />
            )}
            {lead === 'plan' && (
                <CandidateRetentionOffer
                    key="plan"
                    reasonLabel={reasonLabel}
                    title="Switch to ivi Light"
                    text={'The same films and series without ads, on 1\u00a0device in Full\u00a0HD.'}
                    price={'249\u00a0₽'}
                    period="per month"
                    oldPrice={'399\u00a0₽'}
                    buttonLabel="Switch to ivi Light"
                    terms={'From 18\u00a0October. Renews every month.'}
                    onAccept={() => accept('plan')}
                />
            )}
            {lead === 'pause' && (
                <CandidateRetentionOffer
                    key="pause"
                    reasonLabel={reasonLabel}
                    title="Pause your subscription"
                    text={
                        'Watch until 18\u00a0October, then take a break. Your history and recommendations stay saved.'
                    }
                    price={'0\u00a0₽'}
                    period={'for 1\u00a0month'}
                    oldPrice=""
                    buttonLabel={'Pause for 1\u00a0month'}
                    terms={'Resumes on 18\u00a0November at 399\u00a0₽ per month.'}
                    choicesAriaLabel="Pause length"
                    defaultValue="1"
                    choices={[
                        {
                            id: '1',
                            label: '1\u00a0month',
                            period: 'for 1\u00a0month',
                            buttonLabel: 'Pause for 1\u00a0month',
                            terms: 'Resumes on 18\u00a0November at 399\u00a0₽ per month.',
                        },
                        {
                            id: '2',
                            label: '2\u00a0months',
                            period: 'for 2\u00a0months',
                            buttonLabel: 'Pause for 2\u00a0months',
                            terms: 'Resumes on 18\u00a0December at 399\u00a0₽ per month.',
                        },
                        {
                            id: '3',
                            label: '3\u00a0months',
                            period: 'for 3\u00a0months',
                            buttonLabel: 'Pause for 3\u00a0months',
                            terms: 'Resumes on 18\u00a0January\u00a02027 at 399\u00a0₽ per month.',
                        },
                    ]}
                    onAccept={(months) => accept('pause', months ?? '1')}
                />
            )}

            <CellGroup title="Other options" sidePadding="Default">
                {lead !== 'discount' && (
                    <Cell
                        key="discount"
                        title={'50% off for 3\u00a0months'}
                        subtitle={'199\u00a0₽ per month instead of 399\u00a0₽'}
                        iconSize={20}
                        leftSide={<PaymentIcon name="discount" size={20} />}
                        actionType="shevron"
                        hasDivider
                        onAction={() => bringForward('discount')}
                    />
                )}
                {lead !== 'plan' && (
                    <Cell
                        key="plan"
                        title="Switch to ivi Light"
                        subtitle={'249\u00a0₽ per month, 1\u00a0device'}
                        iconSize={20}
                        leftSide={<PaymentIcon name="payment" size={20} />}
                        actionType="shevron"
                        hasDivider={lead === 'discount'}
                        onAction={() => bringForward('plan')}
                    />
                )}
                {lead !== 'pause' && (
                    <Cell
                        key="pause"
                        title={'Pause for 1\u00a0to\u00a03\u00a0months'}
                        subtitle="No charges during the pause"
                        iconSize={20}
                        leftSide={<SymbolIcon name="pause" size={20} />}
                        actionType="shevron"
                        onAction={() => bringForward('pause')}
                    />
                )}
            </CellGroup>

            <Sticky side="bottom">
                <Section background="Primary" gap="Small" spacingTop={3} spacingBottom={6}>
                    <Button
                        style="secondaryOverlay"
                        size={48}
                        fullWidth
                        label="Continue cancelling"
                        onClick={() => {
                            window.location.hash = 'cancel_final';
                        }}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { RetentionOfferScreen };
