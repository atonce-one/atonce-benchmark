import { Player } from '@ds/components/Player';
import { SeriesMetadataAndCta } from '@ds/components/SeriesMetadataAndCta';
import { Section } from '@ds/components/Section';
import { BlockHeader } from '@ds/components/BlockHeader';
import { CandidateSpoilerComment } from './components/CandidateSpoilerComment';

function EpisodeDiscussionScreen() {
    const openAllComments = () => {
        window.location.hash = 'comments_all';
    };

    return (
        <>
            <Player
                variant="series"
                videoSrc=""
                posterSrc="/api/v0/assets/by-global-id/gid_asset_4e9be9d3e7e4476b981925c6ee13a1ca/content"
                progress={62}
                showBadge={false}
                showVolumeButton={false}
                onBack={() => window.history.back()}
            />

            <SeriesMetadataAndCta
                layout="detail"
                overline="Season 1, Episode 5"
                title="Shōgun"
                rating=""
                meta={['2024', '18+', '58 min']}
                genres={[]}
                description="Broken to the Fist. Toranaga buys time as his rivals close in, and Blackthorne learns the price of loyalty."
                ctaTitle="Continue watching"
                ctaSubtitle="Up to episode 5"
            />

            <Section gap="Small" spacingTop={6} spacingBottom={8}>
                <BlockHeader
                    header="Discussion"
                    size="section"
                    composition="chep"
                    subheader="248 comments"
                    arrowMode="insideTitle"
                    onClick={openAllComments}
                />
                <CandidateSpoilerComment
                    authorName="Mika R."
                    avatarLetter="M"
                    episodeTag="Ep. 5"
                    time="2 h ago"
                    text="Toranaga's silence in that last scene said more than any speech."
                    likes={124}
                    dislikes={3}
                    replyCount={2}
                />
                <CandidateSpoilerComment
                    authorName="Dmitry K."
                    avatarLetter="D"
                    avatarColor="#f30745"
                    episodeTag="Ep. 3"
                    time="5 h ago"
                    text="Blackthorne finally starts to understand where he is."
                    likes={86}
                    dislikes={1}
                    replyCount={0}
                />
                <CandidateSpoilerComment
                    authorName="Lera V."
                    avatarLetter="L"
                    avatarColor="#a869f0"
                    episodeTag="Ep. 7"
                    time="1 d ago"
                    text="The ending of this arc changes everything about Toranaga."
                    likes={302}
                    dislikes={4}
                    replyCount={5}
                    isSpoiler
                    spoilerLabel="Spoiler from episode 7"
                    hideLabel="Hide"
                />
            </Section>
        </>
    );
}

export { EpisodeDiscussionScreen };
