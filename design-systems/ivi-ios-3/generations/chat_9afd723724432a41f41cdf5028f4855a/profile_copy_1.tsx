import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Avatar } from '@ds/components/Avatar';
import { Button } from '@ds/components/Button';
import { BlockHeader } from '@ds/components/BlockHeader';
import { PosterApp } from '@ds/components/PosterApp';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateActivityCard } from './components/CandidateActivityCard';

/**
 * ## Page: Profile
 *
 * A cinephile's identity: avatar, name and handle, yearly stats, four favourite films
 * and recent diary activity. Top chrome and the tab bar are pinned with Sticky.
 */
function ProfileScreen() {
    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showTitle title="Profile" />
            </Sticky>

            <Section spacingTop={4} spacingBottom={0}>
                <h1 className="text-title-m font-bold uppercase text-center break-words text-text-base-primary font-sans">
                    УПЯЧКА!!!!!!!!!!!!!!
                </h1>
            </Section>

            <Section spacingTop={4} spacingBottom={2} gap="Medium">
                <div className="flex flex-col items-center gap-3 text-center font-sans">
                    <Avatar
                        size="raffle"
                        imageSrc="/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content"
                        alt="Mira Holt"
                        loading="eager"
                    />
                    <div className="flex flex-col gap-1">
                        <span className="text-title-m font-bold text-text-base-primary">Mira Holt</span>
                        <span className="text-callout font-regular text-text-base-secondary">@mira.watches</span>
                    </div>
                    <span className="text-body font-regular text-text-base-tertiary">
                        Slow cinema, Korean thrillers and anything shot on 35mm.
                    </span>
                </div>
            </Section>

            <Section spacingTop={4} spacingBottom={2}>
                <div className="grid grid-cols-3 gap-2 font-sans">
                    <div className="flex flex-col items-center gap-1 rounded-md bg-surface-base-plate py-4">
                        <span className="text-title-s font-bold text-text-base-primary">128</span>
                        <span className="text-footnote font-regular text-text-base-secondary">Films this year</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 rounded-md bg-surface-base-plate py-4">
                        <span className="text-title-s font-bold text-text-base-primary">14</span>
                        <span className="text-footnote font-regular text-text-base-secondary">Lists</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 rounded-md bg-surface-base-plate py-4">
                        <span className="text-title-s font-bold text-text-base-primary">1,204</span>
                        <span className="text-footnote font-regular text-text-base-secondary">Followers</span>
                    </div>
                </div>
            </Section>

            <Section spacingTop={2} spacingBottom={2}>
                <Button label="Edit profile" style="secondaryOverlay" size={48} fullWidth />
            </Section>

            <Section spacingTop={6} spacingBottom={2} gap="Small">
                <BlockHeader header="Favorite films" size="section" />
                <div className="grid grid-cols-4 gap-2">
                    <div className="min-w-0 overflow-hidden rounded-md">
                        <PosterApp imageSrc="/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content" alt="Parasite" className="!w-full !min-w-0" />
                    </div>
                    <div className="min-w-0 overflow-hidden rounded-md">
                        <PosterApp imageSrc="/api/v0/assets/by-global-id/gid_asset_5c8418810d01467fa12a31c45f405373/content" alt="The Matrix" className="!w-full !min-w-0" />
                    </div>
                    <div className="min-w-0 overflow-hidden rounded-md">
                        <PosterApp imageSrc="/api/v0/assets/by-global-id/gid_asset_125df0cc7eba45079944b9306a52d8e5/content" alt="Poor Things" className="!w-full !min-w-0" />
                    </div>
                    <div className="min-w-0 overflow-hidden rounded-md">
                        <PosterApp imageSrc="/api/v0/assets/by-global-id/gid_asset_70a41a05c4764c87a242411b5ec54971/content" alt="Everything Everywhere All at Once" className="!w-full !min-w-0" />
                    </div>
                </div>
            </Section>

            <Section spacingTop={6} spacingBottom={0}>
                <BlockHeader header="Recent activity" size="section" arrowMode="outsideTitle" />
            </Section>

            <CandidateActivityCard
                avatarSrc="/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content"
                userName="Mira"
                action="reviewed"
                filmTitle="Oppenheimer"
                filmYear="2023"
                posterSrc="/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content"
                rating={4.5}
                reviewExcerpt="Three hours that feel like a held breath. The silence after the test is the loudest moment in cinema this decade."
                likes={86}
                timeAgo="3h"
            />
            <CandidateActivityCard
                avatarSrc="/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content"
                userName="Mira"
                action="rated"
                filmTitle="Parasite"
                filmYear="2019"
                posterSrc="/api/v0/assets/by-global-id/gid_asset_2b5bc6237a134e099155833d73e455bf/content"
                rating={5}
                isRewatch
                likes={41}
                timeAgo="1d"
            />
            <CandidateActivityCard
                avatarSrc="/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content"
                userName="Mira"
                action="watched"
                filmTitle="Barbie"
                filmYear="2023"
                posterSrc="/api/v0/assets/by-global-id/gid_asset_062226f640aa4d178604baba88595cad/content"
                rating={3.5}
                likes={12}
                timeAgo="3d"
            />
            <CandidateActivityCard
                avatarSrc="/api/v0/assets/by-global-id/gid_asset_2f85f8002afc46eeb320a39cc8b68bd6/content"
                userName="Mira"
                action="reviewed"
                filmTitle="The Matrix"
                filmYear="1999"
                posterSrc="/api/v0/assets/by-global-id/gid_asset_7f8d882c51b142e98e2e381a79429cb4/content"
                rating={4}
                isRewatch
                reviewExcerpt="Still the blueprint. The lobby scene has aged better than most films made since."
                likes={27}
                timeAgo="5d"
                hasDivider={false}
                spacingBottom={6}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={4} />
            </Sticky>
        </>
    );
}

export { ProfileScreen };
export default ProfileScreen;
