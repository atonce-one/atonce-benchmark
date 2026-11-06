import { Navbar } from '@ds/components/Navbar';
import { TabBarApp } from '@ds/components/TabBarApp';
import { ActorHeader } from '@ds/components/ActorHeader';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { BlockHeader } from '@ds/components/BlockHeader';
import { PosterApp } from '@ds/components/PosterApp';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';
import { CandidateRatingHistogram } from './components/CandidateRatingHistogram';
import { CandidateActivityItem } from './components/CandidateActivityItem';

/**
 * ## Page: Profile
 *
 * Cinephile profile: avatar with name and bio line, diary stats, four favourite films,
 * the user's ratings spread from 0.5 to 5 and recent activity. Navbar pinned at the top,
 * TabBarApp at the bottom with the Profile tab active.
 */
function ProfileScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showTitle title="Profile" />
            </Sticky>

            <Section spacingBottom={4} gap="None">
                <BlockHeader header="УПЯЧКА!!!!!!!!!!!!!!" size="section" />
            </Section>

            <ActorHeader
                name="Maya Linden"
                role="@mayawatches · Slow cinema, Korean thrillers, rewatching Wong Kar-wai"
                imageSrc="/asset-manager/ivi/ios/files/actors/brad_pitt.jpg"
                spacingBottom={6}
            />

            <CellGroup appearance="plate" spacingBottom={8}>
                <Cell title="Films this year" meta="142" actionType="shevron" hasDivider />
                <Cell title="Lists" meta="12" actionType="shevron" hasDivider />
                <Cell title="Followers" meta="1.2K" actionType="shevron" />
            </CellGroup>

            <Section spacingBottom={8} gap="Small">
                <BlockHeader header="Favorite films" size="section" />
                <div className="grid grid-cols-4 gap-2">
                    <div className="min-w-0 overflow-hidden rounded-lg">
                        <PosterApp imageSrc="/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content" alt="Parasite" className="!w-full !min-w-0 !max-w-full" />
                    </div>
                    <div className="min-w-0 overflow-hidden rounded-lg">
                        <PosterApp imageSrc="/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content" alt="The Matrix" className="!w-full !min-w-0 !max-w-full" />
                    </div>
                    <div className="min-w-0 overflow-hidden rounded-lg">
                        <PosterApp imageSrc="/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content" alt="Poor Things" className="!w-full !min-w-0 !max-w-full" />
                    </div>
                    <div className="min-w-0 overflow-hidden rounded-lg">
                        <PosterApp imageSrc="/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content" alt="Oppenheimer" className="!w-full !min-w-0 !max-w-full" />
                    </div>
                </div>
            </Section>

            <CandidateRatingHistogram
                header="My ratings"
                average="3.7"
                totalLabel="412 films"
                buckets={[3, 7, 11, 24, 39, 68, 91, 87, 52, 30]}
                spacingBottom={8}
            />

            <Section spacingBottom={0} gap="None">
                <BlockHeader header="Recent activity" size="section" arrowMode="outsideTitle" />
            </Section>

            <CandidateActivityItem
                type="reviewed"
                userName="Maya Linden"
                timeAgo="3h"
                filmTitle="Poor Things"
                filmYear="2023"
                posterSrc="/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content"
                rating={4.5}
                liked
                excerpt="A gothic coming-of-age told with the confidence of a fairy tale. Emma Stone is fearless, and every frame looks like a painting that got loose."
                likesCount={38}
            />
            <CandidateActivityItem
                type="rated"
                userName="Maya Linden"
                timeAgo="1d"
                filmTitle="Oppenheimer"
                filmYear="2023"
                posterSrc="/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content"
                rating={4}
                liked={false}
                likesCount={12}
            />
            <CandidateActivityItem
                type="watched"
                userName="Maya Linden"
                timeAgo="3d"
                filmTitle="The Matrix"
                filmYear="1999"
                posterSrc="/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content"
                rating={5}
                liked
                rewatch
                likesCount={21}
                divider={false}
                spacingBottom={8}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={4} showGradient />
            </Sticky>
        </>
    );
}

export { ProfileScreen };
