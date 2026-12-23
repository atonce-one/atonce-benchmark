import { useEffect, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Navbar } from '@ds/components/Navbar';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { SymbolIcon } from '@ds/components/SymbolIcon';

type Offer = 'discount' | 'cheaper_plan' | 'pause';
type PauseMonths = 1 | 2 | 3;

interface AcceptedOffer {
    offer: Offer;
    months: PauseMonths;
}

const FALLBACK: AcceptedOffer = { offer: 'discount', months: 1 };

const HEADINGS: Record<Offer, { header: string; subheader: string }> = {
    discount: {
        header: '50% off is yours',
        subheader: 'Everything in your subscription stays as it is.',
    },
    cheaper_plan: {
        header: 'You’re switching to Ivi Light',
        subheader: 'Your full subscription works until 18\u00a0November.',
    },
    pause: {
        header: 'Your subscription will be paused',
        subheader: 'Keep watching until the pause starts on 18\u00a0November.',
    },
};

const PAUSES: Record<PauseMonths, { length: string; resumes: string }> = {
    1: { length: '1\u00a0month', resumes: '18\u00a0December' },
    2: { length: '2\u00a0months', resumes: '18\u00a0January 2027' },
    3: { length: '3\u00a0months', resumes: '18\u00a0February 2027' },
};

/** Reads the accepted offer. It never writes, so a reload shows the same version. */
function readAcceptedOffer(): AcceptedOffer {
    try {
        const offer = window.sessionStorage.getItem('retention_offer');
        const months = window.sessionStorage.getItem('pause_months');
        return {
            offer: offer === 'cheaper_plan' || offer === 'pause' ? offer : 'discount',
            months: months === '2' ? 2 : months === '3' ? 3 : 1,
        };
    } catch {
        return FALLBACK;
    }
}

/**
 * ## Page: Offer applied
 *
 * Confirms the accepted retention offer: the discount, the cheaper plan or the pause,
 * with the price and dates that follow and a shelf of titles to watch.
 */
function OfferAppliedScreen() {
    const [accepted, setAccepted] = useState<AcceptedOffer>(FALLBACK);

    useEffect(() => {
        setAccepted(readAcceptedOffer());
    }, []);

    const { offer, months } = accepted;
    const heading = HEADINGS[offer];
    const pause = PAUSES[months];

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar surface="opaque" showNavigation={false} />
            </Sticky>

            <Section gap="Medium" spacingTop={6} spacingBottom={6}>
                <span className="flex shrink-0 text-text-base-primary" aria-hidden="true">
                    <SymbolIcon name={offer === 'pause' ? 'pause' : 'success'} size={56} />
                </span>
                <BlockHeader
                    header={heading.header}
                    subheader={heading.subheader}
                    size="page"
                    composition="subheader"
                    arrowMode="none"
                />
            </Section>

            {offer === 'discount' && (
                <CellGroup title="What happens next" appearance="plate" sidePadding="Default">
                    <Cell
                        size="regular"
                        title="New price"
                        subtitle={'199\u00a0₽ per month for 3\u00a0months'}
                        subtitleLines="two"
                        iconSize={20}
                        leftSide={<PaymentIcon name="discount" size={20} />}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        size="regular"
                        title="Next charge"
                        subtitle={'199\u00a0₽ on 18\u00a0November'}
                        subtitleLines="two"
                        iconSize={20}
                        leftSide={<PaymentIcon name="card" size={20} />}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        size="regular"
                        title="After the discount"
                        subtitle={'399\u00a0₽ per month from 18\u00a0February 2027'}
                        subtitleLines="two"
                        iconSize={20}
                        leftSide={<DefaultIcon name="clock" size={20} />}
                        actionType="empty"
                    />
                </CellGroup>
            )}

            {offer === 'cheaper_plan' && (
                <CellGroup title="What happens next" appearance="plate" sidePadding="Default">
                    <Cell
                        size="regular"
                        title="New price"
                        subtitle={'149\u00a0₽ per month'}
                        subtitleLines="two"
                        iconSize={20}
                        leftSide={<PaymentIcon name="payment" size={20} />}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        size="regular"
                        title="Next charge"
                        subtitle={'149\u00a0₽ on 18\u00a0November'}
                        subtitleLines="two"
                        iconSize={20}
                        leftSide={<PaymentIcon name="card" size={20} />}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        size="regular"
                        title={'From 18\u00a0November'}
                        subtitle="HD on one device, no downloads"
                        subtitleLines="two"
                        iconSize={20}
                        leftSide={<DefaultIcon name="about" size={20} />}
                        actionType="empty"
                    />
                </CellGroup>
            )}

            {offer === 'pause' && (
                <CellGroup title="What happens next" appearance="plate" sidePadding="Default">
                    <Cell
                        size="regular"
                        title="Pause length"
                        subtitle={`${pause.length} from 18\u00a0November`}
                        subtitleLines="two"
                        iconSize={20}
                        leftSide={<DefaultIcon name="clock" size={20} />}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        size="regular"
                        title="Resumes"
                        subtitle={pause.resumes}
                        subtitleLines="two"
                        iconSize={20}
                        leftSide={<DefaultIcon name="refresh" size={20} />}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        size="regular"
                        title="First charge after the pause"
                        subtitle={`399\u00a0₽ on ${pause.resumes}`}
                        subtitleLines="two"
                        iconSize={20}
                        leftSide={<PaymentIcon name="card" size={20} />}
                        actionType="empty"
                    />
                </CellGroup>
            )}

            {offer === 'pause' ? (
                <PosterShelf
                    key="premieres"
                    variant="default"
                    header="Waiting for you after the break"
                    showSeeAll={false}
                    posters={[
                        {
                            imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                            alt: 'Project Hail Mary',
                            textBadgeText: '19\u00a0November',
                            textBadgeVariant: 'dark',
                        },
                        {
                            imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
                            alt: 'The Super Mario Galaxy Movie',
                            textBadgeText: '21\u00a0November',
                            textBadgeVariant: 'dark',
                        },
                        {
                            imageSrc: '/api/v0/assets/by-global-id/gid_asset_f98957f789cf4e90bc83c2e53f6bc00c/content',
                            alt: 'Swapped',
                            textBadgeText: '24\u00a0November',
                            textBadgeVariant: 'dark',
                        },
                        {
                            imageSrc: '/api/v0/assets/by-global-id/gid_asset_07f69baa87614d038c648594c04c3431/content',
                            alt: 'Remarkably Bright Creatures',
                            textBadgeText: '26\u00a0November',
                            textBadgeVariant: 'dark',
                        },
                        {
                            imageSrc: '/api/v0/assets/by-global-id/gid_asset_3447abff801042e9906aa2a9fada643a/content',
                            alt: 'The Punisher: One Last Kill',
                            textBadgeText: '28\u00a0November',
                            textBadgeVariant: 'dark',
                        },
                    ]}
                />
            ) : (
                <PosterShelf
                    key="watch-next"
                    variant="default"
                    header="Watch next"
                    showSeeAll={false}
                    posters={[
                        {
                            imageSrc: '/api/v0/assets/by-global-id/gid_asset_b3eea434635a427d8e3de922424016ae/content',
                            alt: 'Inception',
                        },
                        {
                            imageSrc: '/api/v0/assets/by-global-id/gid_asset_bf67a249c2244930b454266537f49253/content',
                            alt: 'Parasite',
                        },
                        {
                            imageSrc: '/api/v0/assets/by-global-id/gid_asset_c310f7f9fa364a27add3cc02e39fd6d2/content',
                            alt: 'Whiplash',
                        },
                        {
                            imageSrc: '/api/v0/assets/by-global-id/gid_asset_206c91afe07c4cd7b4ed239401988476/content',
                            alt: 'Spider-Man: Across the Spider-Verse',
                        },
                        {
                            imageSrc: '/api/v0/assets/by-global-id/gid_asset_4665efa29f68472999d36829c81e606b/content',
                            alt: 'Forrest Gump',
                        },
                        {
                            imageSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content',
                            alt: 'The Green Mile',
                        },
                    ]}
                />
            )}

            <Sticky side="bottom">
                <Section background="Primary" gap="Tight" spacingTop={4} spacingBottom={4}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Back to my subscription"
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
