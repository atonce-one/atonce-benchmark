import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { Navbar } from '@ds/components/Navbar';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { CandidateOutcomeHero } from './components/CandidateOutcomeHero';
import { CandidateTitledPosterShelf } from './components/CandidateTitledPosterShelf';

/**
 * ## Page: Offer applied
 *
 * Success state of the cancellation flow: the 50% discount is active, its terms, and this month's premieres.
 */
function OfferAppliedScreen() {
    return (
        <>
            <Sticky side="top" zIndex={30}>
                <Navbar
                    showStatusBar
                    showNavigation={false}
                    surface="opaque"
                    size="small"
                    showBackButton={false}
                />
            </Sticky>

            <CandidateOutcomeHero
                tone="success"
                title="Your discount is applied"
                highlight={'199\u00A0₽ per month'}
                text={'For 3\u00A0months, with everything in ivi as before.'}
            />

            <CellGroup title="Your new terms" sidePadding="Default">
                <Cell
                    size="regular"
                    style="primary"
                    title="Discounted price"
                    subtitle={'3\u00A0monthly payments'}
                    meta={'199\u00A0₽'}
                    iconSize={20}
                    leftSide={<PaymentIcon name="discount" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Next charge"
                    subtitle={'Mir card ···\u00A04790'}
                    meta={'18\u00A0October'}
                    iconSize={20}
                    leftSide={<PaymentIcon name="card" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Regular price returns"
                    subtitle={'399\u00A0₽ per month'}
                    meta={'18\u00A0January\u00A02027'}
                    iconSize={20}
                    leftSide={<PaymentIcon name="history" size={20} />}
                    actionType="empty"
                />
            </CellGroup>

            <CandidateTitledPosterShelf
                title="Premieres this month"
                subtitle="All included in your subscription"
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                        alt: 'Project Hail Mary poster',
                        title: 'Project Hail Mary',
                        subtitle: '20\u00A0October',
                        ageValue: '12+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
                        alt: 'The Super Mario Galaxy Movie poster',
                        title: 'The Super Mario Galaxy Movie',
                        subtitle: '22\u00A0October',
                        ageValue: '6+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_3447abff801042e9906aa2a9fada643a/content',
                        alt: 'The Punisher: One Last Kill poster',
                        title: 'The Punisher: One Last Kill',
                        subtitle: '24\u00A0October',
                        ageValue: '18+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4cae6747828f40bbbfa5b477edabe8df/content',
                        alt: 'Wednesday poster',
                        title: 'Wednesday: Season\u00A03',
                        subtitle: '27\u00A0October',
                        ageValue: '16+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c93a83a506fa4ea69b8efacc0bf5dffb/content',
                        alt: 'The Bear poster',
                        title: 'The Bear: Season\u00A05',
                        subtitle: '30\u00A0October',
                        ageValue: '18+',
                    },
                ]}
            />

            <Sticky side="bottom" zIndex={30}>
                <Section background="Primary" gap="Small" spacingTop={3} spacingBottom={8}>
                    <Button
                        label="Done"
                        style="primary"
                        size={48}
                        fullWidth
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
