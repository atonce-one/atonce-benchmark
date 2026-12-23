import { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { SegmentControl } from '@ds/components/SegmentControl';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Widget } from '@ds/components/Widget';

type Offer = 'discount' | 'cheaper_plan' | 'pause';

type Reason = {
    value: string;
    label: string;
    headline: string;
    line: string;
    lead: Offer;
};

type PauseLength = {
    months: string;
    label: string;
    resumeDate: string;
};

const REASONS: Reason[] = [
    {
        value: 'too_expensive',
        label: 'Too expensive',
        headline: 'Stay for half the price',
        line: 'Keep everything you have and pay less for a while.',
        lead: 'discount',
    },
    {
        value: 'nothing_to_watch',
        label: 'Nothing to watch',
        headline: 'Take a break, come back to new titles',
        line: 'Pause now and return when there is more to watch.',
        lead: 'pause',
    },
    {
        value: 'technical_issues',
        label: 'Technical issues',
        headline: 'Sorry about the glitches',
        line: 'Half price for 3\u00A0months to make up for the trouble.',
        lead: 'discount',
    },
    {
        value: 'watching_elsewhere',
        label: 'Watching elsewhere',
        headline: 'Keep ivi for less',
        line: 'A lighter plan works well as a second service.',
        lead: 'cheaper_plan',
    },
    {
        value: 'other',
        label: 'Other',
        headline: 'Maybe you just need a pause',
        line: 'Stop the charges for a while and keep your history.',
        lead: 'pause',
    },
];

const PAUSE_LENGTHS: PauseLength[] = [
    { months: '1', label: '1\u00A0month', resumeDate: '14\u00A0July' },
    { months: '2', label: '2\u00A0months', resumeDate: '14\u00A0August' },
    { months: '3', label: '3\u00A0months', resumeDate: '14\u00A0September' },
];

function readSavedReasonIndex() {
    if (typeof window === 'undefined') return 0;
    try {
        const saved = window.sessionStorage.getItem('ivi_cancel_reason');
        return Math.max(0, REASONS.findIndex((reason) => reason.value === saved));
    } catch {
        return 0;
    }
}

function saveAcceptedOffer(offer: Offer, months?: string) {
    try {
        window.sessionStorage.setItem('ivi_accepted_offer', offer);
        if (months) window.sessionStorage.setItem('ivi_pause_months', months);
    } catch {
        // Storage can be unavailable; the next screen then uses its fallback.
    }
}

/**
 * ## Page: Personal offer
 *
 * Retention offer of the cancellation flow: the offer that answers the reason first,
 * the other ways to stay below it, and the way on to cancelling pinned to the bottom.
 */
function RetentionOfferScreen() {
    const [reasonIndex, setReasonIndex] = useState(readSavedReasonIndex);
    const [pauseIndex, setPauseIndex] = useState(0);

    const reason = REASONS[reasonIndex];
    const pause = PAUSE_LENGTHS[pauseIndex];

    const acceptDiscount = () => {
        saveAcceptedOffer('discount');
        window.location.hash = 'offer_applied';
    };
    const acceptCheaperPlan = () => {
        saveAcceptedOffer('cheaper_plan');
        window.location.hash = 'offer_applied';
    };
    const acceptPause = () => {
        saveAcceptedOffer('pause', pause.months);
        window.location.hash = 'offer_applied';
    };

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

            <Section spacingTop={2} spacingBottom={4}>
                <BlockHeader
                    size="page"
                    composition="subheader"
                    header={reason.headline}
                    subheader={reason.line}
                />
            </Section>

            <CategoryTabs
                spacingBottom={6}
                onItemClick={setReasonIndex}
                items={REASONS.map((item, index) => ({
                    label: item.label,
                    status: index === reasonIndex ? 'selected' : 'idle',
                    showIcon: false,
                }))}
            />

            {reason.lead === 'discount' && (
                <Section spacingBottom={8}>
                    <Widget
                        title={'50% off for 3\u00A0months'}
                        subtitle={
                            '199\u00A0₽ a month instead of 399\u00A0₽. Back to 399\u00A0₽ from 14\u00A0September.'
                        }
                        buttonLabel="Get 50% off"
                        buttonVariant="Primary"
                        onAction={acceptDiscount}
                    />
                </Section>
            )}

            {reason.lead === 'cheaper_plan' && (
                <Section spacingBottom={8}>
                    <Widget
                        title="Switch to ivi Light"
                        subtitle={
                            '249\u00A0₽ a month instead of 399\u00A0₽. Same films and series, 1\u00A0device instead of\u00A05.'
                        }
                        buttonLabel="Switch to ivi Light"
                        buttonVariant="Primary"
                        onAction={acceptCheaperPlan}
                    />
                </Section>
            )}

            <Section gap="Medium" spacingBottom={8}>
                <BlockHeader size="section" header="Pause your subscription" />
                <SegmentControl
                    ariaLabel="Pause length"
                    value={pauseIndex}
                    onChange={setPauseIndex}
                    items={PAUSE_LENGTHS.map((item) => ({ label: item.label }))}
                />
                <Cell
                    title="Resumes"
                    subtitle={'Next charge 399\u00A0₽'}
                    meta={pause.resumeDate}
                    actionType="empty"
                />
                <Button
                    style={reason.lead === 'pause' ? 'primary' : 'secondaryOverlay'}
                    size={48}
                    fullWidth
                    label={`Pause for ${pause.label}`}
                    onClick={acceptPause}
                />
            </Section>

            <CellGroup
                title="Other ways to stay"
                appearance="plate"
                sidePadding="Default"
                spacingBottom={6}
            >
                {reason.lead !== 'discount' && (
                    <Cell
                        title={'50% off for 3\u00A0months'}
                        subtitle={'199\u00A0₽ a month instead of 399\u00A0₽'}
                        actionType="buttonRight"
                        buttonText="Get"
                        buttonStyle="secondaryOverlay"
                        onAction={acceptDiscount}
                        hasDivider={reason.lead === 'pause'}
                    />
                )}
                {reason.lead !== 'cheaper_plan' && (
                    <Cell
                        title="ivi Light"
                        subtitle={'249\u00A0₽ a month, 1\u00A0device instead of\u00A05'}
                        actionType="buttonRight"
                        buttonText="Switch"
                        buttonStyle="secondaryOverlay"
                        onAction={acceptCheaperPlan}
                    />
                )}
            </CellGroup>

            <Sticky side="bottom">
                <Section background="Primary" gap="Small" spacingTop={2} spacingBottom={2}>
                    <Button
                        style="secondaryOverlay"
                        size={48}
                        fullWidth
                        label="No thanks, continue cancelling"
                        onClick={() => {
                            window.location.hash = 'cancel_final';
                        }}
                    />
                </Section>
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export { RetentionOfferScreen };
