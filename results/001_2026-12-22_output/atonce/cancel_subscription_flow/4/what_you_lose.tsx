import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { CandidateTitledPosterShelf } from './components/CandidateTitledPosterShelf';

/**
 * ## Page: Are you sure
 *
 * Step 2 of the cancellation flow: what ends with the access, this month's premieres and personal
 * picks, with staying as the main action and cancelling right below it.
 */
function WhatYouLoseScreen() {
    const openMySubscription = () => {
        window.location.hash = 'my_subscription';
    };
    const openCancelReason = () => {
        window.location.hash = 'cancel_reason';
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
                    showExtraButton={false}
                    showCloseButton={false}
                    onBackClick={openMySubscription}
                />
            </Sticky>

            <Section spacingTop={2} spacingBottom={6} gap="None">
                <BlockHeader
                    header="Are you sure you want to leave?"
                    size="page"
                    composition="subheader"
                    subheader={'If you cancel, your access ends on 18\u00A0October.'}
                    arrowMode="none"
                />
            </Section>

            <CellGroup sidePadding="Default" spacingBottom={8}>
                <Cell
                    size="regular"
                    style="primary"
                    title="Left in your paid period"
                    subtitle={'Until 18\u00A0October'}
                    meta={'12\u00A0days'}
                    iconSize={20}
                    leftSide={<DefaultIcon name="clock" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Downloads"
                    subtitle="Will stop playing after that date"
                    meta={'14\u00A0titles'}
                    iconSize={20}
                    leftSide={<DefaultIcon name="download" size={20} />}
                    actionType="empty"
                    hasDivider
                />
                <Cell
                    size="regular"
                    style="primary"
                    title="Personal recommendations"
                    subtitle="Your picks close with your access"
                    meta={'48\u00A0titles'}
                    iconSize={20}
                    leftSide={<DefaultIcon name="favorite" size={20} />}
                    actionType="empty"
                    hasDivider={false}
                />
            </CellGroup>

            <CandidateTitledPosterShelf
                title="Premieres this month"
                subtitle="All five arrive after your access ends"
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

            <CandidateTitledPosterShelf
                title="Picked for you"
                subtitle=""
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content',
                        alt: 'Severance poster',
                        title: 'Severance',
                        subtitle: '98%\u00A0match',
                        ageValue: '18+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_49b434bf98cd4e80910871fac0648adb/content',
                        alt: 'Succession poster',
                        title: 'Succession',
                        subtitle: '96%\u00A0match',
                        ageValue: '18+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b3eea434635a427d8e3de922424016ae/content',
                        alt: 'Inception poster',
                        title: 'Inception',
                        subtitle: '95%\u00A0match',
                        ageValue: '12+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content',
                        alt: 'The Dark Knight poster',
                        title: 'The Dark Knight',
                        subtitle: '93%\u00A0match',
                        ageValue: '16+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content',
                        alt: 'Everything Everywhere All at Once poster',
                        title: 'Everything Everywhere All at Once',
                        subtitle: '91%\u00A0match',
                        ageValue: '18+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content',
                        alt: 'The Matrix poster',
                        title: 'The Matrix',
                        subtitle: '90%\u00A0match',
                        ageValue: '16+',
                    },
                ]}
            />

            <Sticky side="bottom">
                <Section background="Primary" gap="Small" spacingTop={3} spacingBottom={8}>
                    <Button
                        label="Keep subscription"
                        style="primary"
                        size={48}
                        fullWidth
                        onClick={openMySubscription}
                    />
                    <Button
                        label="Continue cancelling"
                        style="secondaryOverlay"
                        size={48}
                        fullWidth
                        onClick={openCancelReason}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { WhatYouLoseScreen };
