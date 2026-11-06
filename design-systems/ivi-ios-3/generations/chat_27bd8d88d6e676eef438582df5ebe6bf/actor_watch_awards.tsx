import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { ActorHeader } from '@ds/components/ActorHeader';
import { PosterShelf } from '@ds/components/PosterShelf';
import { Sticky } from '@ds/components/Sticky';
import { CandidatePersonAwards } from './components/CandidatePersonAwards';

/**
 * ## Page: Actor — watch now and awards
 *
 * Screen 3 of 4 of the actor flow. A compact person header for context, a shelf of titles
 * that can be watched right now, and the actor's awards row.
 */
function ActorWatchAwardsScreen() {
    const handleSeeAllTitles = () => {};
    const handleSeeAllAwards = () => {};

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton onBackClick={() => {}} />
            </Sticky>

            <ActorHeader
                name="Rami Malek"
                role="Actor"
                imageSrc="/api/v0/assets/by-global-id/gid_asset_c985f3d0bef34f51aa348e0ff71f14de/content"
            />

            <PosterShelf
                header="Available to watch now"
                showSeeAll
                onSeeAll={handleSeeAllTitles}
                posters={[
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content', title: 'Oppenheimer', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_c9b1c0f6167e42fea51c37e119ea2d94/content', title: 'Fallout', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content', title: 'Poor Things', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_8b2f5a978c6a478a8b5aec2aef5c98a5/content', title: 'The Last of Us', ageValue: '18+' },
                    { imageSrc: '/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content', title: 'Barbie', ageValue: '12+' },
                ]}
            />

            <CandidatePersonAwards
                header="Awards"
                summary="3 wins · 8 nominations"
                showSeeAll
                onSeeAll={handleSeeAllAwards}
                awards={[
                    { type: 'oscar', variant: 'gold', nomination: 'Best Actor', year: '2019' },
                    { type: 'golden-globe', variant: 'gold', nomination: 'Best Actor · Drama', year: '2019' },
                    { type: 'british-afta', variant: 'gold', nomination: 'Best Leading Actor', year: '2019' },
                    { type: 'emmy', variant: 'silver', nomination: 'Outstanding Lead Actor', year: '2016' },
                    { type: 'saguild', variant: 'silver', nomination: 'Outstanding Cast', year: '2024' },
                    { type: 'saturn', variant: 'silver', nomination: 'Best Actor', year: '2017' },
                ]}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={1} showGradient />
            </Sticky>
        </>
    );
}

export { ActorWatchAwardsScreen };
export default ActorWatchAwardsScreen;
