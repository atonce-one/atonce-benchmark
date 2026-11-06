import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateActivityCard } from './components/CandidateActivityCard';

/**
 * ## Page: Home feed
 *
 * Friends' activity: a Popular this week shelf, then watched / rated / reviewed items.
 */
function HomeFeedScreen() {
    const avatar = '/api/v0/assets/by-global-id/gid_asset_83817964dd6a495ebc839e7524e13091/content';
    const posters = {
        poorThings: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content',
        oppenheimer: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
        parasite: '/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content',
        barbie: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content',
        matrix: '/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content',
        eeaao: '/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content',
        wolf: '/api/v0/assets/by-global-id/gid_asset_a69130016f3440afba6bff7797ea8f37/content',
        matrixAnniversary: '/api/v0/assets/by-global-id/gid_asset_7f8d882c51b142e98e2e381a79429cb4/content',
        sample: '/api/v0/assets/by-global-id/gid_asset_1133a26040004b299cc7985ce30b9b8d/content',
    };

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <Navbar showStatusBar size="large" showTitle title="Activity" titleSize="pageLarge" />
            </Sticky>

            <PosterShelf
                header="Popular this week"
                spacingTop={2}
                spacingBottom={8}
                onSeeAll={() => undefined}
                posters={[
                    { imageSrc: posters.poorThings, alt: 'Poor Things' },
                    { imageSrc: posters.oppenheimer, alt: 'Oppenheimer' },
                    { imageSrc: posters.parasite, alt: 'Parasite' },
                    { imageSrc: posters.eeaao, alt: 'Everything Everywhere All at Once' },
                    { imageSrc: posters.barbie, alt: 'Barbie' },
                    { imageSrc: posters.matrix, alt: 'The Matrix' },
                    { imageSrc: posters.wolf, alt: 'The Wolf of Wall Street' },
                    { imageSrc: posters.matrixAnniversary, alt: 'The Matrix, anniversary edition' },
                    { imageSrc: posters.sample, alt: 'Featured film' },
                ]}
            />

            <Section spacingTop={0} spacingBottom={0} gap="None">
                <BlockHeader
                    header="From friends"
                    subheader="What your people watched, rated and wrote this week"
                    size="elsys"
                    composition="tebhat"
                    fullWidth
                />
            </Section>

            <CandidateActivityCard
                avatarSrc={avatar}
                userName="Anna Kovacs"
                action="reviewed"
                filmTitle="Poor Things"
                filmYear="2023"
                posterSrc={posters.poorThings}
                rating={4.5}
                reviewExcerpt="Lanthimos builds a whole world out of fish-eye lenses and pastel skies, and Emma Stone walks through it like she's inventing every gesture on the spot. Strange, funny and oddly tender."
                likes={42}
                timeAgo="2h"
            />
            <CandidateActivityCard
                avatarSrc={avatar}
                userName="Mark Ellis"
                action="rated"
                filmTitle="Oppenheimer"
                filmYear="2023"
                posterSrc={posters.oppenheimer}
                rating={3.5}
                likes={8}
                timeAgo="4h"
            />
            <CandidateActivityCard
                avatarSrc={avatar}
                userName="Sofia Reyes"
                action="watched"
                filmTitle="Parasite"
                filmYear="2019"
                posterSrc={posters.parasite}
                rating={5}
                isRewatch
                likes={15}
                timeAgo="6h"
            />
            <CandidateActivityCard
                avatarSrc={avatar}
                userName="Leo Park"
                action="reviewed"
                filmTitle="Everything Everywhere All at Once"
                filmYear="2022"
                posterSrc={posters.eeaao}
                rating={4}
                reviewExcerpt="A multiverse epic that is really about doing taxes with your mum. The googly-eye scene got me again, third time in a row."
                likes={27}
                timeAgo="9h"
            />
            <CandidateActivityCard
                avatarSrc={avatar}
                userName="Nina Hart"
                action="rated"
                filmTitle="Barbie"
                filmYear="2023"
                posterSrc={posters.barbie}
                rating={2.5}
                likes={3}
                timeAgo="1d"
            />
            <CandidateActivityCard
                avatarSrc={avatar}
                userName="Tom Bauer"
                action="watched"
                filmTitle="The Matrix"
                filmYear="1999"
                posterSrc={posters.matrix}
                rating={4.5}
                isRewatch
                likes={11}
                timeAgo="1d"
            />
            <CandidateActivityCard
                avatarSrc={avatar}
                userName="Anna Kovacs"
                action="reviewed"
                filmTitle="The Wolf of Wall Street"
                filmYear="2013"
                posterSrc={posters.wolf}
                rating={3.5}
                reviewExcerpt="Three hours of excess that never lets you look away. Scorsese knows exactly how seductive this is, and that is the point."
                likes={19}
                timeAgo="2d"
                hasDivider={false}
                spacingBottom={8}
            />

            <Sticky side="bottom" zIndex={10}>
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
}

export { HomeFeedScreen };
