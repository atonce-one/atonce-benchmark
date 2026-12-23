import { useEffect, useState } from 'react';
import { AdvantageIcon } from '@ds/components/AdvantageIcon';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { MySubscriptions } from '@ds/components/MySubscriptions';
import { Navbar } from '@ds/components/Navbar';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';

type Outcome = 'active' | 'discount' | 'basic_plan' | 'pause' | 'cancelled';
type PauseMonths = 1 | 2 | 3;

type PlanView = {
    statusText: string;
    nextCharge: string;
    price: string;
    priceNote?: string;
    canResume: boolean;
};

const OUTCOME_KEY = 'ivi_cancel_outcome';
const PAUSE_MONTHS_KEY = 'ivi_pause_months';

const RESUME_DATES: Record<PauseMonths, string> = {
    1: '12\u00A0July',
    2: '12\u00A0August',
    3: '12\u00A0September',
};

function readOutcome(): Outcome {
    try {
        const value = window.sessionStorage.getItem(OUTCOME_KEY);
        if (value === 'discount' || value === 'basic_plan' || value === 'pause' || value === 'cancelled') {
            return value;
        }
    } catch {
        // Storage is unavailable: show the active plan.
    }
    return 'active';
}

function readPauseMonths(): PauseMonths {
    try {
        const value = window.sessionStorage.getItem(PAUSE_MONTHS_KEY);
        if (value === '2') return 2;
        if (value === '3') return 3;
    } catch {
        // Storage is unavailable: use the shortest pause.
    }
    return 1;
}

function getPlanView(outcome: Outcome, pauseMonths: PauseMonths): PlanView {
    switch (outcome) {
        case 'discount':
            return {
                statusText: 'active · 50% off until 12\u00A0September',
                nextCharge: '12\u00A0June',
                price: '199\u00A0₽ a month',
                priceNote: 'Then 399\u00A0₽ a month from 12\u00A0September',
                canResume: false,
            };
        case 'basic_plan':
            return {
                statusText: 'active · switches to ivi Basic on 12\u00A0June',
                nextCharge: '12\u00A0June',
                price: '249\u00A0₽ a month',
                priceNote: 'ivi Basic from 12\u00A0June',
                canResume: false,
            };
        case 'pause':
            return {
                statusText: `pauses on 12\u00A0June · resumes on ${RESUME_DATES[pauseMonths]}`,
                nextCharge: RESUME_DATES[pauseMonths],
                price: '399\u00A0₽ a month',
                priceNote: 'Nothing is charged during the pause',
                canResume: true,
            };
        case 'cancelled':
            return {
                statusText: 'cancelled · access until 12\u00A0June',
                nextCharge: 'None',
                price: '399\u00A0₽ a month',
                priceNote: 'If you resume',
                canResume: true,
            };
        default:
            return {
                statusText: 'active · renews on 12\u00A0June',
                nextCharge: '12\u00A0June',
                price: '399\u00A0₽ a month',
                canResume: false,
            };
    }
}

/**
 * ## Page: My subscription
 *
 * The current ivi Premium plan, what it includes and how it is billed. A quiet cancel link closes the
 * page; after a pause or a cancellation the resume button takes its place.
 */
function MySubscriptionScreen() {
    const [outcome, setOutcome] = useState<Outcome>('active');
    const [pauseMonths, setPauseMonths] = useState<PauseMonths>(1);

    useEffect(() => {
        setOutcome(readOutcome());
        setPauseMonths(readPauseMonths());
    }, []);

    const plan = getPlanView(outcome, pauseMonths);

    const openCancellation = () => {
        window.location.hash = 'are_you_sure';
    };

    const resumeSubscription = () => {
        try {
            window.sessionStorage.setItem(OUTCOME_KEY, 'active');
        } catch {
            // The screen still returns to the active plan when saving fails.
        }
        setOutcome('active');
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="opaque"
                    size="small"
                    showBackButton={false}
                    showTitle
                    title="My subscription"
                />
            </Sticky>

            <MySubscriptions
                header="Current plan"
                spacingTop={4}
                cards={[
                    {
                        title: 'ivi Premium',
                        description:
                            'Films, series and cartoons without ads on 5\u00A0devices. Downloads for watching offline.',
                        status: 'active',
                        statusText: plan.statusText,
                        subscriptionBadges: [{ brand: 'ivi', style: 'brand' }],
                        textBadges: ['Films', 'Series', 'Kids'],
                        showButton: false,
                        showPosterBlock: true,
                        posters: [
                            {
                                imageSrc:
                                    '/api/v0/assets/by-global-id/gid_asset_b3eea434635a427d8e3de922424016ae/content',
                                alt: 'Inception',
                            },
                            {
                                imageSrc:
                                    '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content',
                                alt: 'The Dark Knight',
                            },
                            {
                                imageSrc:
                                    '/api/v0/assets/by-global-id/gid_asset_bf67a249c2244930b454266537f49253/content',
                                alt: 'Parasite',
                            },
                            {
                                imageSrc:
                                    '/api/v0/assets/by-global-id/gid_asset_206c91afe07c4cd7b4ed239401988476/content',
                                alt: 'Spider-Man: Across the Spider-Verse',
                            },
                            {
                                imageSrc:
                                    '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content',
                                alt: 'Succession',
                            },
                        ],
                    },
                ]}
            />

            <CellGroup title="What's included" appearance="plate" sidePadding="Default">
                <Cell
                    size="regular"
                    title="Films and series"
                    subtitle="New premieres every month"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="movies" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    title="No ads"
                    subtitle="Before or during viewing"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="no_ads" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    title="Up to 4K"
                    subtitle="On screens that support it"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="quality" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    title="Kids profile"
                    subtitle="Cartoons and shows for children only"
                    iconSize={20}
                    leftSide={<AdvantageIcon name="kids_avatar" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <CellGroup title="Billing" appearance="plate" sidePadding="Default">
                <Cell
                    size="regular"
                    title="Next charge"
                    meta={plan.nextCharge}
                    iconSize={20}
                    leftSide={<PaymentIcon name="history" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    title="Price"
                    subtitle={plan.priceNote}
                    subtitleLines="two"
                    meta={plan.price}
                    iconSize={20}
                    leftSide={<PaymentIcon name="payment" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    title="Payment method"
                    meta={'Card ···\u00A04790'}
                    iconSize={20}
                    leftSide={<PaymentIcon name="card" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <Section>
                {plan.canResume ? (
                    <Button
                        key="resume"
                        label="Resume subscription"
                        style="primary"
                        size={48}
                        fullWidth
                        onClick={resumeSubscription}
                    />
                ) : (
                    <Button
                        key="cancel"
                        label="Cancel subscription"
                        style="tertiary"
                        size={48}
                        fullWidth
                        onClick={openCancellation}
                    />
                )}
            </Section>

            <Sticky side="bottom">
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export { MySubscriptionScreen };
