import { useState } from 'react';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Navbar } from '@ds/components/Navbar';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateOutcomeHero } from './components/CandidateOutcomeHero';

type AcceptedOffer = 'discount' | 'cheaper_plan' | 'pause';
type PauseMonths = '1' | '2' | '3';

const PAUSE_TERMS: Record<PauseMonths, { length: string; resumeDate: string }> = {
    '1': { length: '1\u00a0month', resumeDate: '14\u00a0July' },
    '2': { length: '2\u00a0months', resumeDate: '14\u00a0August' },
    '3': { length: '3\u00a0months', resumeDate: '14\u00a0September' },
};

function readSession(key: string): string | null {
    try {
        return window.sessionStorage.getItem(key);
    } catch {
        return null;
    }
}

function readAcceptedOffer(): AcceptedOffer {
    const value = readSession('ivi_accepted_offer');
    return value === 'cheaper_plan' || value === 'pause' ? value : 'discount';
}

function readPauseMonths(): PauseMonths {
    const value = readSession('ivi_pause_months');
    return value === '2' || value === '3' ? value : '1';
}

/**
 * ## Page: Offer applied
 *
 * The end of the retained path in the cancellation flow. Confirms the accepted offer
 * (discount, cheaper plan or pause), sums up the new terms and suggests titles to watch.
 */
function OfferAppliedScreen() {
    const [offer] = useState<AcceptedOffer>(readAcceptedOffer);
    const [pauseMonths] = useState<PauseMonths>(readPauseMonths);
    const pause = PAUSE_TERMS[pauseMonths];

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showNavigation={false} surface="opaque" size="small" />
            </Sticky>

            {offer === 'discount' && (
                <CandidateOutcomeHero
                    tone="success"
                    title="50% off is on"
                    text={'You pay 199\u00a0₽ a month for the next 3\u00a0months.'}
                    dateText={'Next charge 14\u00a0June'}
                />
            )}
            {offer === 'cheaper_plan' && (
                <CandidateOutcomeHero
                    tone="success"
                    title={'You are switching to ivi\u00a0Light'}
                    text={'You pay 249\u00a0₽ a month instead of 399\u00a0₽. Your current plan works until then.'}
                    dateText={'Starts 14\u00a0June'}
                />
            )}
            {offer === 'pause' && (
                <CandidateOutcomeHero
                    tone="paused"
                    title="Your pause is set"
                    text={`Everything works until 14\u00a0June, then there are no charges for ${pause.length}.`}
                    dateText={`Resumes ${pause.resumeDate}`}
                />
            )}

            {offer === 'discount' && (
                <CellGroup appearance="plate" sidePadding="Default">
                    <Cell
                        title="Price"
                        subtitle={'Instead of 399\u00a0₽, for 3\u00a0months'}
                        subtitleLines="two"
                        meta={'199\u00a0₽'}
                        iconSize={20}
                        leftSide={<PaymentIcon name="discount" size={20} />}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        title="Next charge"
                        subtitle={'14\u00a0June, Card\u00a0···\u00a04790'}
                        subtitleLines="two"
                        meta={'199\u00a0₽'}
                        iconSize={20}
                        leftSide={<PaymentIcon name="payment" size={20} />}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        title="After the discount"
                        subtitle={'From 14\u00a0September'}
                        subtitleLines="two"
                        meta={'399\u00a0₽'}
                        iconSize={20}
                        leftSide={<PaymentIcon name="payment" size={20} />}
                        actionType="empty"
                    />
                </CellGroup>
            )}
            {offer === 'cheaper_plan' && (
                <CellGroup appearance="plate" sidePadding="Default">
                    <Cell
                        title="New plan"
                        subtitle={'1\u00a0device instead of\u00a05'}
                        subtitleLines="two"
                        meta={'ivi\u00a0Light'}
                        iconSize={20}
                        leftSide={<DefaultIcon name="catalog" size={20} />}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        title="Next charge"
                        subtitle={'14\u00a0June, Card\u00a0···\u00a04790'}
                        subtitleLines="two"
                        meta={'249\u00a0₽'}
                        iconSize={20}
                        leftSide={<PaymentIcon name="payment" size={20} />}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        title="After that"
                        subtitle="Every month, no end date"
                        subtitleLines="two"
                        meta={'249\u00a0₽'}
                        iconSize={20}
                        leftSide={<PaymentIcon name="payment" size={20} />}
                        actionType="empty"
                    />
                </CellGroup>
            )}
            {offer === 'pause' && (
                <CellGroup appearance="plate" sidePadding="Default">
                    <Cell
                        title="Pause"
                        subtitle={`From 14\u00a0June to ${pause.resumeDate}`}
                        subtitleLines="two"
                        meta={pause.length}
                        iconSize={20}
                        leftSide={<DefaultIcon name="clock" size={20} />}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        title="Next charge"
                        subtitle={`${pause.resumeDate}, Card\u00a0···\u00a04790`}
                        subtitleLines="two"
                        meta={'399\u00a0₽'}
                        iconSize={20}
                        leftSide={<PaymentIcon name="payment" size={20} />}
                        actionType="empty"
                        hasDivider
                    />
                    <Cell
                        title="During the pause"
                        subtitle="Watch history and watchlist stay saved"
                        subtitleLines="two"
                        meta=""
                        iconSize={20}
                        leftSide={<DefaultIcon name="favorite" size={20} />}
                        actionType="empty"
                    />
                </CellGroup>
            )}

            <PosterShelf
                variant="default"
                header={offer === 'pause' ? 'Watch before 14\u00a0June' : 'Watch next'}
                showSeeAll={false}
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content',
                        title: 'Everything Everywhere All at Once',
                        alt: 'Poster of Everything Everywhere All at Once',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_206c91afe07c4cd7b4ed239401988476/content',
                        title: 'Spider-Man: Across the Spider-Verse',
                        alt: 'Poster of Spider-Man: Across the Spider-Verse',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content',
                        title: 'Wednesday',
                        alt: 'Poster of Wednesday',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c93a83a506fa4ea69b8efacc0bf5dffb/content',
                        title: 'The Bear',
                        alt: 'Poster of The Bear',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content',
                        title: 'Succession',
                        alt: 'Poster of Succession',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content',
                        title: 'The Matrix',
                        alt: 'Poster of The Matrix',
                    },
                ]}
            />

            <Sticky side="bottom">
                <Section background="Primary" gap="Small" spacingTop={3} spacingBottom={2}>
                    <Button
                        style="primary"
                        size={48}
                        fullWidth
                        label="Back to My subscription"
                        onClick={() => {
                            window.location.hash = 'my_subscription';
                        }}
                    />
                </Section>
                <TabBarApp variant="indicatorOnly" />
            </Sticky>
        </>
    );
}

export { OfferAppliedScreen };
