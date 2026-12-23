import { useEffect, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { CandidateOutcomeHero } from './components/CandidateOutcomeHero';
import { CandidateRetentionOfferPicker } from './components/CandidateRetentionOfferPicker';

const DISCOUNT = {
    id: 'discount',
    title: '50% off for 3\u00a0months',
    text: 'Your plan stays the same. From 18\u00a0January 2027, 399\u00a0₽ per month.',
    price: '199\u00a0₽',
    pricePeriod: 'per month',
    oldPrice: '399\u00a0₽',
};

const BASIC = {
    id: 'basic',
    title: 'ivi Basic',
    text: 'No ads, HD, 1\u00a0device, no downloads. Starts 18\u00a0October.',
    price: '249\u00a0₽',
    pricePeriod: 'per month',
    oldPrice: '399\u00a0₽',
};

const PAUSE = {
    id: 'pause',
    title: 'Pause for 1 to 3\u00a0months',
    text: 'No charges during the pause. Starts 18\u00a0October.',
    price: '0\u00a0₽',
    durations: [
        { id: '1', label: '1\u00a0month', resultText: 'Resumes 18\u00a0November' },
        { id: '2', label: '2\u00a0months', resultText: 'Resumes 18\u00a0December' },
        { id: '3', label: '3\u00a0months', resultText: 'Resumes 18\u00a0January 2027' },
    ],
};

const RESUME_DATES: Record<string, string> = {
    '1': '18\u00a0November',
    '2': '18\u00a0December',
    '3': '18\u00a0January 2027',
};

const PAUSE_LABELS: Record<string, string> = {
    '1': 'Pause for 1\u00a0month',
    '2': 'Pause for 2\u00a0months',
    '3': 'Pause for 3\u00a0months',
};

const REASONS = [
    {
        label: 'Too expensive',
        header: "Let's make it cheaper",
        subheader: 'Keep everything in ivi for half the price.',
        offers: [DISCOUNT, BASIC, PAUSE],
    },
    {
        label: 'Nothing to watch',
        header: 'Take a break for now',
        subheader: 'Pause today and come back when there is more to watch.',
        offers: [PAUSE, DISCOUNT, BASIC],
    },
    {
        label: 'Technical issues',
        header: "Don't pay while it isn't working",
        subheader: 'Take a pause and come back when you are ready.',
        offers: [PAUSE, DISCOUNT, BASIC],
    },
    {
        label: 'Watching elsewhere',
        header: 'Keep ivi for less',
        subheader: 'A lighter plan sits easily next to another service.',
        offers: [BASIC, PAUSE, DISCOUNT],
    },
    {
        label: 'Other',
        header: 'Need some time off?',
        subheader: 'Pause ivi, and it will be here when you return.',
        offers: [PAUSE, DISCOUNT, BASIC],
    },
];

/**
 * ## Page: Retention offer
 *
 * Step of the cancellation flow: an offer that answers the stated reason, the other offers next to it,
 * and an in-place confirmation for the pause and the plan change.
 */
function RetentionOfferScreen() {
    const [reasonIndex, setReasonIndex] = useState(0);
    const [offerId, setOfferId] = useState('discount');
    const [durationId, setDurationId] = useState('1');
    const [confirmed, setConfirmed] = useState(false);

    const reason = REASONS[reasonIndex];
    const isPause = offerId === 'pause';
    const resumeDate = RESUME_DATES[durationId];

    const primaryLabel = isPause
        ? PAUSE_LABELS[durationId]
        : offerId === 'basic'
          ? 'Switch to ivi Basic'
          : 'Get 50% off';

    const heroTitle = isPause ? 'Your pause is set' : 'You are switching to ivi Basic';
    const heroHighlight = isPause ? `Resumes ${resumeDate}` : '249\u00a0₽ per month';
    const heroText = isPause
        ? 'Watch as usual until 18\u00a0October.'
        : 'Your current plan works until 18\u00a0October.';

    useEffect(() => {
        if (confirmed) {
            window.scrollTo(0, 0);
        }
    }, [confirmed]);

    const handleReasonClick = (index: number) => {
        setReasonIndex(index);
        setOfferId(REASONS[index].offers[0].id);
        setDurationId('1');
    };

    const handlePrimaryClick = () => {
        if (confirmed) {
            window.location.hash = 'my_subscription';
        } else if (offerId === 'discount') {
            window.location.hash = 'offer_applied';
        } else {
            setConfirmed(true);
        }
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    size="small"
                    showNavigation={!confirmed}
                    showBackButton={!confirmed}
                    backButtonText="Back"
                    onBackClick={() => {
                        window.location.hash = 'cancel_reason';
                    }}
                />
            </Sticky>

            {!confirmed && (
                <Section gap="None" spacingTop={2} spacingBottom={4}>
                    <BlockHeader
                        header={reason.header}
                        subheader={reason.subheader}
                        size="page"
                        composition="subheader"
                        arrowMode="none"
                    />
                </Section>
            )}

            {!confirmed && (
                <CategoryTabs
                    variant="feed"
                    spacingBottom={4}
                    onItemClick={handleReasonClick}
                    items={REASONS.map((item, index) => ({
                        label: item.label,
                        status: index === reasonIndex ? 'selected' : 'idle',
                        showIcon: false,
                    }))}
                />
            )}

            {!confirmed && (
                <CandidateRetentionOfferPicker
                    ariaLabel="Offers"
                    durationsAriaLabel="Pause duration"
                    spacingBottom={6}
                    offers={reason.offers.map((offer, index) => ({
                        ...offer,
                        badgeText: index === 0 ? 'Recommended' : undefined,
                    }))}
                    value={offerId}
                    durationValue={durationId}
                    onChange={(nextOfferId) => setOfferId(nextOfferId)}
                    onDurationChange={(nextDurationId) => setDurationId(nextDurationId)}
                />
            )}

            {/* Stays mounted with an empty title so the confirmation is announced when it appears. */}
            <CandidateOutcomeHero
                tone={isPause ? 'pause' : 'success'}
                title={confirmed ? heroTitle : ''}
                highlight={confirmed ? heroHighlight : ''}
                text={confirmed ? heroText : ''}
            />

            {confirmed && isPause && (
                <CellGroup sidePadding="Default" spacingBottom={6}>
                    <Cell
                        size="regular"
                        style="primary"
                        title="Pause starts"
                        meta={'18\u00a0October'}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        size="regular"
                        style="primary"
                        title="Charges during the pause"
                        meta={'0\u00a0₽'}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        size="regular"
                        style="primary"
                        title="Next charge"
                        subtitle={resumeDate}
                        meta={'399\u00a0₽'}
                        actionType="empty"
                        hasDivider={false}
                    />
                </CellGroup>
            )}

            {confirmed && !isPause && (
                <CellGroup sidePadding="Default" spacingBottom={6}>
                    <Cell
                        size="regular"
                        style="primary"
                        title="New plan starts"
                        meta={'18\u00a0October'}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        size="regular"
                        style="primary"
                        title="Next charge"
                        subtitle={'18\u00a0October'}
                        meta={'249\u00a0₽'}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        size="regular"
                        style="primary"
                        title="You save each month"
                        meta={'150\u00a0₽'}
                        actionType="empty"
                        hasDivider={false}
                    />
                </CellGroup>
            )}

            <Sticky side="bottom" zIndex={30}>
                <Section background="Primary" gap="Small" spacingTop={3} spacingBottom={8}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label={confirmed ? 'Done' : primaryLabel}
                        onClick={handlePrimaryClick}
                    />
                    {!confirmed && (
                        <Button
                            style="secondaryOverlay"
                            size={48}
                            fullWidth
                            label="Cancel anyway"
                            onClick={() => {
                                window.location.hash = 'cancel_confirm';
                            }}
                        />
                    )}
                </Section>
            </Sticky>
        </>
    );
}

export { RetentionOfferScreen };
