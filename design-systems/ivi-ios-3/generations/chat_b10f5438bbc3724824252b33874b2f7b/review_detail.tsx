import React, { useState } from 'react';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { BroadPosterBlock } from '@ds/components/BroadPosterBlock';
import { Cell } from '@ds/components/Cell';
import { Avatar } from '@ds/components/Avatar';
import { Button } from '@ds/components/Button';
import { BlockHeader } from '@ds/components/BlockHeader';
import { UserReview } from '@ds/components/UserReview';
import { TextArea } from '@ds/components/TextArea';
import { GradeIcon } from '@ds/components/GradeIcon';
import { CandidateStarRating } from './components/CandidateStarRating';

/**
 * ## Page: Review Detail
 *
 * One full review: the film, the author with a half-star rating, the long-form text,
 * likes, and a comments thread with a reply field pinned at the bottom.
 */
export default function ReviewDetailScreen() {
    const [liked, setLiked] = useState(false);
    const [reply, setReply] = useState('');
    const likes = liked ? 249 : 248;

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    onBackClick={() => window.history.back()}
                    showTitle
                    title="Review"
                />
            </Sticky>

            <Section spacingTop={4} spacingBottom={2} gap="Small">
                <BroadPosterBlock
                    posterImage="/asset-manager/ivi/ios/files/posters/parasite_2019.jpg"
                    title="Parasite"
                    subtitle="2019 · Bong Joon-ho"
                    duration="2 h 12 min"
                    showAgeBadge
                    age="18+"
                />
            </Section>

            <Section spacingTop={2} spacingBottom={2} gap="Tight">
                <Cell
                    title="Margot Lane"
                    subtitle="Watched 12 March 2025"
                    size="medium"
                    leftSideType="avatar"
                    leftSide={
                        <Avatar
                            imageSrc="/api/v0/assets/by-global-id/gid_asset_373c2cf55bb14939b17ef0eb29bcdaf4/content"
                            alt="Margot Lane"
                            size="kira"
                        />
                    }
                    trailingView={<CandidateStarRating value={4.5} size={16} showValue ariaLabel="Margot’s rating" />}
                />
            </Section>

            <Section spacingTop={4} spacingBottom={4} gap="Medium">
                <h1 className="font-sans font-bold text-title-s text-text-base-primary">
                    A house with no basement for the conscience
                </h1>
                <p className="font-sans font-regular text-body-relaxed text-text-base-primary">
                    Bong Joon-ho builds Parasite like an architect who knows exactly where every staircase
                    leads. For its first hour it plays as a nimble heist comedy: the Kim family slips into
                    the Park household one forged résumé at a time, and you laugh because the con is so
                    elegant.
                </p>
                <p className="font-sans font-regular text-body-relaxed text-text-base-primary">
                    Then the rain comes. The flood sequence is the hinge of the film, and it is where the
                    comedy drains out through the gutters. The camera keeps descending — down streets, down
                    steps, down into a half-basement filling with sewage — and the geography of the city
                    becomes the geography of class.
                </p>
                <p className="font-sans font-regular text-body-relaxed text-text-base-primary">
                    What stays with me is the smell. Not a speech, not a twist, just a wrinkled nose in the
                    back seat of a car. Bong understands that contempt rarely announces itself; it lingers,
                    like something you can never quite wash off.
                </p>
                <p className="font-sans font-regular text-body-relaxed text-text-base-primary">
                    Half a star off only because the final montage spells out what the images had already
                    told us. Otherwise, a near-perfect film, and one that gets sharper on every rewatch.
                </p>
            </Section>

            <Section spacingTop={0} spacingBottom={6} gap="Small">
                <Button
                    style={liked ? 'primary' : 'secondaryOverlay'}
                    size={40}
                    iconMode="withIcon"
                    icon={<GradeIcon name={liked ? 'heart_solid' : 'heart'} size={20} />}
                    label={`${likes} likes`}
                    ariaPressed={liked}
                    onClick={() => setLiked(!liked)}
                />
            </Section>

            <Section spacingTop={4} spacingBottom={4} gap="Medium">
                <BlockHeader header="Comments · 5" />
                <UserReview
                    type="comment"
                    authorName="Daniel Cho"
                    avatarUrl="/api/v0/assets/by-global-id/gid_asset_83817964dd6a495ebc839e7524e13091/content"
                    text="The smell detail is exactly it. That one gesture says more than any monologue could."
                    date="2025-03-12"
                    hasDate
                />
                <UserReview
                    type="comment"
                    authorName="Priya Natarajan"
                    avatarUrl="/api/v0/assets/by-global-id/gid_asset_373c2cf55bb14939b17ef0eb29bcdaf4/content"
                    text="Agree on the ending. I still think the montage earns it, though — it’s the son’s fantasy, not the film’s."
                    date="2025-03-13"
                    hasDate
                />
                <UserReview
                    type="comment"
                    authorName="Tomás Rivera"
                    avatarUrl="/api/v0/assets/by-global-id/gid_asset_83817964dd6a495ebc839e7524e13091/content"
                    text="“The geography of the city becomes the geography of class.” Stealing this for my film club."
                    date="2025-03-14"
                    hasDate
                />
                <UserReview
                    type="comment"
                    authorName="Lena Hoffmann"
                    avatarUrl="/api/v0/assets/by-global-id/gid_asset_373c2cf55bb14939b17ef0eb29bcdaf4/content"
                    text="Watched it again after reading this. The staircases are everywhere once you notice them."
                    date="2025-03-16"
                    hasDate
                />
                <UserReview
                    type="comment"
                    authorName="Sam Okafor"
                    avatarUrl="/api/v0/assets/by-global-id/gid_asset_83817964dd6a495ebc839e7524e13091/content"
                    text="Great write-up. Have you seen Mother? Same precision, even darker."
                    date="2025-03-18"
                    hasDate
                />
            </Section>

            <Sticky side="bottom">
                <Section spacingTop={2} spacingBottom={4} background="Primary">
                    <TextArea
                        value={reply}
                        onChange={setReply}
                        placeholder="Add a comment…"
                        ariaLabel="Add a comment"
                        submitAriaLabel="Post comment"
                        onSubmit={() => setReply('')}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { ReviewDetailScreen };
