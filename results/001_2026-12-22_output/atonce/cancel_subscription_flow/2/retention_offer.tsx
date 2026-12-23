import { useEffect, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Navbar } from '@ds/components/Navbar';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Section } from '@ds/components/Section';
import { SegmentControl } from '@ds/components/SegmentControl';
import { Sticky } from '@ds/components/Sticky';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { CandidateRetentionOfferCard } from './components/CandidateRetentionOfferCard';

type Reason = 'too_expensive' | 'nothing_to_watch' | 'technical_issues' | 'watching_elsewhere' | 'other';
type Offer = 'discount' | 'cheaper_plan' | 'pause';
type PauseMonths = 1 | 2 | 3;

type OfferState = {
    ready: boolean;
    reason: Reason;
    offer: Offer;
    months: PauseMonths;
};

const REASON_COPY: Record<Reason, { header: string; subheader: string; order: Offer[] }> = {
    too_expensive: {
        header: 'Let’s make it cheaper',
        subheader: 'Keep everything you have now for half the price.',
        order: ['discount', 'cheaper_plan', 'pause'],
    },
    nothing_to_watch: {
        header: 'Take a break for now',
        subheader: 'Five premieres come out this month and will wait for you.',
        order: ['pause', 'discount', 'cheaper_plan'],
    },
    technical_issues: {
        header: 'Sorry about the trouble',
        subheader: 'Take half off the price for the next 3\u00A0months.',
        order: ['discount', 'cheaper_plan', 'pause'],
    },
    watching_elsewhere: {
        header: 'Keep Ivi for less',
        subheader: 'A lighter plan is easy to keep alongside another service.',
        order: ['cheaper_plan', 'discount', 'pause'],
    },
    other: {
        header: 'Stay a little longer for less',
        subheader: 'Pick what suits you best.',
        order: ['discount', 'cheaper_plan', 'pause'],
    },
};

const RESUME_DATE: Record<PauseMonths, string> = {
    1: '18\u00A0December',
    2: '18\u00A0January\u00A02027',
    3: '18\u00A0February\u00A02027',
};

const PAUSE_LABEL: Record<PauseMonths, string> = {
    1: 'Pause for 1\u00A0month',
    2: 'Pause for 2\u00A0months',
    3: 'Pause for 3\u00A0months',
};

const readStored = (key: string): string | null => {
    try {
        return window.sessionStorage.getItem(key);
    } catch {
        return null;
    }
};

const writeStored = (key: string, value: string) => {
    try {
        window.sessionStorage.setItem(key, value);
    } catch {
        // Storage is unavailable: the choice stays in memory.
    }
};

const toReason = (value: string | null): Reason =>
    value === 'nothing_to_watch' ||
    value === 'technical_issues' ||
    value === 'watching_elsewhere' ||
    value === 'other'
        ? value
        : 'too_expensive';

const toOffer = (value: string | null, fallback: Offer): Offer =>
    value === 'discount' || value === 'cheaper_plan' || value === 'pause' ? value : fallback;

const toMonths = (value: string | null): PauseMonths => (value === '3' ? 3 : value === '2' ? 2 : 1);

/**
 * ## Page: Retention offer
 *
 * The personal offer step of the cancellation flow: a heading that answers the saved reason,
 * three offers as a single choice, and the accept and cancel actions pinned to the bottom.
 */
function RetentionOfferScreen() {
    const [state, setState] = useState<OfferState>({
        ready: false,
        reason: 'too_expensive',
        offer: 'discount',
        months: 1,
    });
    const { ready, reason, offer, months } = state;

    useEffect(() => {
        const savedReason = toReason(readStored('cancel_reason'));
        setState({
            ready: true,
            reason: savedReason,
            offer: toOffer(readStored('retention_offer'), REASON_COPY[savedReason].order[0]),
            months: toMonths(readStored('pause_months')),
        });
    }, []);

    useEffect(() => {
        if (!ready) return;
        writeStored('retention_offer', offer);
        writeStored('pause_months', String(months));
    }, [ready, offer, months]);

    const copy = REASON_COPY[reason];
    const bestOffer = copy.order[0];
    const primaryLabel =
        offer === 'discount' ? 'Get 50% off' : offer === 'cheaper_plan' ? 'Switch to Ivi Light' : PAUSE_LABEL[months];

    const selectOffer = (value: string) => setState((prev) => ({ ...prev, offer: toOffer(value, prev.offer) }));
    const selectMonths = (index: number) =>
        setState((prev) => ({ ...prev, months: index === 2 ? 3 : index === 1 ? 2 : 1 }));

    const renderOffer = (id: Offer) => {
        const variant = id === bestOffer ? 'featured' : 'regular';
        const badge = id === bestOffer ? 'Best match' : undefined;

        if (id === 'discount') {
            return (
                <CandidateRetentionOfferCard
                    key="discount"
                    name="retention-offer"
                    value="discount"
                    variant={variant}
                    badge={badge}
                    title={'50% off for 3\u00A0months'}
                    price={'199\u00A0₽'}
                    period="per month"
                    oldPrice={'399\u00A0₽'}
                    terms={'Then 399\u00A0₽ per month from 18\u00A0February\u00A02027.'}
                    leadingView={<PaymentIcon name="discount" size={20} color="currentColor" />}
                    selected={offer === 'discount'}
                    onChange={selectOffer}
                />
            );
        }

        if (id === 'cheaper_plan') {
            return (
                <CandidateRetentionOfferCard
                    key="cheaper_plan"
                    name="retention-offer"
                    value="cheaper_plan"
                    variant={variant}
                    badge={badge}
                    title="Ivi Light"
                    price={'149\u00A0₽'}
                    period="per month"
                    oldPrice={'399\u00A0₽'}
                    terms={'HD on one device, no downloads. Starts on 18\u00A0November.'}
                    leadingView={<DefaultIcon name="serials" size={20} color="currentColor" />}
                    selected={offer === 'cheaper_plan'}
                    onChange={selectOffer}
                />
            );
        }

        return (
            <CandidateRetentionOfferCard
                key="pause"
                name="retention-offer"
                value="pause"
                variant={variant}
                badge={badge}
                title={'Pause for 1 to 3\u00A0months'}
                terms={`No charges from 18\u00A0November. Resumes on ${RESUME_DATE[months]}.`}
                leadingView={<SymbolIcon name="pause" size={20} color="currentColor" />}
                selected={offer === 'pause'}
                onChange={selectOffer}
                expandedView={
                    <SegmentControl
                        ariaLabel="Pause length"
                        items={[
                            { label: '1\u00A0month' },
                            { label: '2\u00A0months' },
                            { label: '3\u00A0months' },
                        ]}
                        value={months - 1}
                        onChange={selectMonths}
                    />
                }
            />
        );
    };

    return (
        <>
            <Sticky side="top" zIndex={30}>
                <Navbar
                    showStatusBar
                    surface="opaque"
                    showBackButton
                    backButtonStyle="default"
                    backButtonText="Back"
                    showTitle={false}
                    showExtraButton={false}
                    onBackClick={() => {
                        window.location.hash = 'cancel_reason';
                    }}
                />
            </Sticky>

            <Section spacingTop={2} spacingBottom={5} gap="None">
                <BlockHeader
                    size="page"
                    composition="subheader"
                    arrowMode="none"
                    header={copy.header}
                    subheader={copy.subheader}
                />
            </Section>

            <Section spacingBottom={6} gap="Small">
                {copy.order.map(renderOffer)}
            </Section>

            <Sticky side="bottom" zIndex={30}>
                <Section background="Primary" spacingTop={2} spacingBottom={4} gap="Tight">
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label={primaryLabel}
                        onClick={() => {
                            window.location.hash = 'offer_applied';
                        }}
                    />
                    <Button
                        style="secondaryOverlay"
                        size={48}
                        fullWidth
                        label="Cancel anyway"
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
