import { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { Widget } from '@ds/components/Widget';
import { CandidatePauseOffer } from './components/CandidatePauseOffer';

type Offer = 'discount' | 'basic_plan' | 'pause';
type Reason = 'too_expensive' | 'nothing_to_watch' | 'technical_issues' | 'watching_elsewhere' | 'other';

const REASONS: Record<Reason, { label: string; header: string; subheader: string; lead: Offer }> = {
    too_expensive: {
        label: 'Too expensive',
        header: 'Stay for half the price',
        subheader: 'The next 3\u00a0months cost 199\u00a0₽ each.',
        lead: 'discount',
    },
    nothing_to_watch: {
        label: 'Nothing to watch',
        header: 'Take a break, not a goodbye',
        subheader: 'Nothing is charged during the pause.',
        lead: 'pause',
    },
    technical_issues: {
        label: 'Technical issues',
        header: 'Sorry for the trouble',
        subheader: 'The next 3\u00a0months are half price.',
        lead: 'discount',
    },
    watching_elsewhere: {
        label: 'Watching elsewhere',
        header: 'Keep ivi for less',
        subheader: 'The Basic plan costs 249\u00a0₽ a month.',
        lead: 'basic_plan',
    },
    other: {
        label: 'Other',
        header: 'One offer before you go',
        subheader: 'The next 3\u00a0months are half price.',
        lead: 'discount',
    },
};

function readReason(): Reason {
    try {
        const saved = window.sessionStorage.getItem('ivi_cancel_reason');
        if (saved !== null && Object.keys(REASONS).includes(saved)) {
            return saved as Reason;
        }
    } catch {
        // Storage is unavailable: use the default reason.
    }
    return 'too_expensive';
}

function acceptOffer(offer: Offer, pauseMonths?: number) {
    try {
        window.sessionStorage.setItem('ivi_cancel_outcome', offer);
        if (pauseMonths !== undefined) {
            window.sessionStorage.setItem('ivi_pause_months', String(pauseMonths));
        }
    } catch {
        // Storage is unavailable: the next screen still opens.
    }
    window.location.hash = 'offer_applied';
}

/**
 * ## Page: Personal offer
 *
 * Retention offer of the cancellation flow: the offer that answers the chosen reason comes first,
 * the other two follow, and the exit stays pinned at the bottom.
 */
function RetentionOfferScreen() {
    const [reason] = useState<Reason>(readReason);
    const { label, header, subheader, lead } = REASONS[reason];

    const discountOffer = (
        <Widget
            title={'50% off for 3\u00a0months'}
            subtitle={'199\u00a0₽ a month instead of 399\u00a0₽. From 12\u00a0September, 399\u00a0₽ a month.'}
            buttonLabel="Get 50% off"
            buttonVariant={lead === 'discount' ? 'Primary' : 'Secondary'}
            onAction={() => acceptOffer('discount')}
        />
    );

    const basicPlanOffer = (
        <Widget
            title="Switch to ivi Basic"
            subtitle={'249\u00a0₽ a month from 12\u00a0June. No ads, Full HD, 1\u00a0device, no downloads.'}
            buttonLabel={'Switch for 249\u00a0₽ a month'}
            buttonVariant={lead === 'basic_plan' ? 'Primary' : 'Secondary'}
            onAction={() => acceptOffer('basic_plan')}
        />
    );

    const pauseOffer = (
        <CandidatePauseOffer
            sidePadding="None"
            spacingTop={4}
            spacingBottom={0}
            emphasis={lead === 'pause' ? 'leading' : 'secondary'}
            title="Pause your subscription"
            subtitle="Nothing is charged, and your watch history and recommendations are kept."
            ariaLabel="Pause length"
            defaultValue={1}
            options={[
                {
                    months: 1,
                    label: '1\u00a0month',
                    resumeText: 'Resumes on 12\u00a0July. Next charge 399\u00a0₽ that day.',
                    buttonLabel: 'Pause for 1\u00a0month',
                },
                {
                    months: 2,
                    label: '2\u00a0months',
                    resumeText: 'Resumes on 12\u00a0August. Next charge 399\u00a0₽ that day.',
                    buttonLabel: 'Pause for 2\u00a0months',
                },
                {
                    months: 3,
                    label: '3\u00a0months',
                    resumeText: 'Resumes on 12\u00a0September. Next charge 399\u00a0₽ that day.',
                    buttonLabel: 'Pause for 3\u00a0months',
                },
            ]}
            onButtonClick={(months) => acceptOffer('pause', months)}
        />
    );

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    size="small"
                    showBackButton
                    backButtonText="Back"
                    showTitle={false}
                    onBackClick={() => {
                        window.location.hash = 'reason_picker';
                    }}
                />
            </Sticky>

            <Section gap="None" spacingTop={2} spacingBottom={4}>
                <BlockHeader
                    header={header}
                    subheader={subheader}
                    size="page"
                    composition="subheader"
                    arrowMode="none"
                />
            </Section>

            <CellGroup appearance="plate" sidePadding="Default" spacingTop={0} spacingBottom={0}>
                <Cell
                    size="regular"
                    title={label}
                    subtitle="Your reason"
                    actionType="buttonRight"
                    buttonText="Change"
                    onAction={() => {
                        window.location.hash = 'reason_picker';
                    }}
                />
            </CellGroup>

            <Section gap="None" spacingTop={0} spacingBottom={6}>
                {lead === 'discount' && discountOffer}
                {lead === 'basic_plan' && basicPlanOffer}
                {lead === 'pause' && pauseOffer}
            </Section>

            <Section gap="None" spacingTop={0} spacingBottom={6}>
                <BlockHeader header="Other options" size="section" composition="plain" arrowMode="none" />
                {lead !== 'discount' && discountOffer}
                {lead !== 'basic_plan' && basicPlanOffer}
                {lead !== 'pause' && pauseOffer}
            </Section>

            <Sticky side="bottom" zIndex={30}>
                <Section background="Primary" gap="Small" spacingTop={2} spacingBottom={4}>
                    <Button
                        label="Cancel anyway"
                        style="tertiary"
                        size={48}
                        fullWidth
                        onClick={() => {
                            window.location.hash = 'cancel_confirm';
                        }}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { RetentionOfferScreen };
