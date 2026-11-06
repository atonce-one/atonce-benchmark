import { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { Section } from '@ds/components/Section';
import { UserReview } from '@ds/components/UserReview';
import { Button } from '@ds/components/Button';
import { BlockHeader } from '@ds/components/BlockHeader';
import { TextArea } from '@ds/components/TextArea';
import { GradeIcon } from '@ds/components/GradeIcon';
import { CandidateStarRating } from './components/CandidateStarRating';

/**
 * ## Page: Review detail
 *
 * A full review in an editorial layout: reviewer, film, rating and watched date, the review text,
 * a like action, the comment thread and a pinned field to add a comment.
 */
function ReviewDetailScreen() {
    const [liked, setLiked] = useState(false);
    const [comment, setComment] = useState('');
    const likes = liked ? 343 : 342;

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    size="small"
                    showBackButton
                    showTitle
                    title="Review"
                    onBackClick={() => window.history.back()}
                />
            </Sticky>

            <Section spacingTop={4} spacingBottom={2} gap="Small">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <img
                        src="/api/v0/assets/by-global-id/gid_asset_373c2cf55bb14939b17ef0eb29bcdaf4/content"
                        alt="Mira Sokolova"
                        style={{ width: 44, height: 44, borderRadius: 9999, objectFit: 'cover', flexShrink: 0 }}
                    />
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span className="font-sans font-semibold text-text-base-primary">Mira Sokolova</span>
                        <span className="font-sans text-sm text-text-base-secondary">214 reviews</span>
                    </div>
                </div>
            </Section>

            <Section spacingTop={2} spacingBottom={2} gap="Small">
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <img
                        src="/asset-manager/ivi/ios/files/posters/parasite_2019.jpg"
                        alt="Parasite poster"
                        style={{ width: 68, height: 102, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
                    />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, paddingTop: 2, minWidth: 0 }}>
                        <span className="font-sans text-lg font-semibold text-text-base-primary">Parasite</span>
                        <span className="font-sans text-sm text-text-base-secondary">2019 · Bong Joon-ho</span>
                        <span className="font-sans text-sm text-text-base-secondary">Watched 12 March 2025</span>
                        <div style={{ paddingTop: 4 }}>
                            <CandidateStarRating value={4.5} size={20} showValue liked />
                        </div>
                    </div>
                </div>
            </Section>

            <Section spacingTop={4} spacingBottom={4} gap="Medium">
                <p className="font-sans text-body-relaxed text-text-base-primary">
                    Bong Joon-ho opens on a semi-basement window, half below the street, and never lets us forget where the camera stands. The Kims fold pizza boxes, hunt for Wi-Fi and laugh at their own cleverness. It is a comedy, until it quietly stops being one.
                </p>
                <p className="font-sans text-body-relaxed text-text-base-primary">
                    What stays with me on a third viewing is the architecture. The Park house is all glass and long sightlines, a place designed so that nothing is hidden, and yet it hides everything. Every descent of the staircase is a reminder that comfort upstairs is paid for by someone further down.
                </p>
                <p className="font-sans text-body-relaxed text-text-base-primary">
                    The rainstorm sequence is the film in miniature: one family watches the downpour from a sofa, the other wades home through sewage. Bong never lectures. He simply cuts, and the cut does the arguing.
                </p>
                <p className="font-sans text-body-relaxed text-text-base-secondary">
                    A near-perfect film about smell, status and the lies we tell to get through the door. Half a star off only because the final montage softens a blow I wanted to feel in full.
                </p>
            </Section>

            <Section spacingTop={2} spacingBottom={6}>
                <Button
                    style="tertiary"
                    size={40}
                    rounding="pill"
                    iconMode="withIcon"
                    icon={<GradeIcon name={liked ? 'heart_solid' : 'heart'} size={20} />}
                    label={`${likes} likes`}
                    ariaPressed={liked}
                    ariaLabel={liked ? 'Unlike review' : 'Like review'}
                    onClick={() => setLiked(!liked)}
                />
            </Section>

            <Section spacingTop={4} spacingBottom={12} gap="Medium">
                <BlockHeader header="Comments" subheader="4 comments" size="section" />
                <UserReview
                    type="comment"
                    author="Daniel Park"
                    date="2025-03-13"
                    hasDate
                    description="The staircase point is spot on. I never noticed how often the camera tilts down when the Kims enter a room."
                />
                <UserReview
                    type="comment"
                    author="Lena Voss"
                    date="2025-03-13"
                    hasDate
                    description="Agree about the ending. The letter montage felt like the film blinking first."
                />
                <UserReview
                    type="comment"
                    author="Arthur Ng"
                    date="2025-03-14"
                    hasDate
                    description="The rain cut is one of the best edits of the decade. Great write-up."
                />
                <UserReview
                    type="comment"
                    author="Sofia Marquez"
                    date="2025-03-15"
                    hasDate
                    description="Watching it again this weekend because of this review. The smell motif is going to haunt me now."
                />
            </Section>

            <Sticky side="bottom">
                <Section spacingTop={3} spacingBottom={6} background="Primary">
                    <TextArea
                        value={comment}
                        onChange={setComment}
                        placeholder="Add a comment"
                        ariaLabel="Add a comment"
                        submitAriaLabel="Post comment"
                        onSubmit={() => setComment('')}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { ReviewDetailScreen };
